import fs from 'node:fs';
import path from 'node:path';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { loadConfig, type AppConfig } from './config.js';
import { createDbClient, type DbClient } from './db/client.js';
import { runMigrations } from './db/migrate.js';
import { seedHistoricalCorpus, type CorpusSeed } from './db/seed.js';
import { ensureAdminUser } from './db/seedAdmin.js';
import { createAuthRouter } from './routes/auth.js';
import { createAdminRouter } from './routes/admin.js';
import { createDevOutboxRouter } from './routes/dev.js';
import { createKnowledgeRouter } from './routes/knowledge.js';
import { createNotesRouter } from './routes/notes.js';
import { createReadingRouter } from './routes/reading.js';
import { createSourcesRouter } from './routes/sources.js';
import { createUsersRouter } from './routes/users.js';
import { createAuthMiddleware, createCsrfMiddleware } from './security/middleware.js';
import { createEmailService } from './services/emailService.js';

export interface AppInstance {
  app: Express;
  db: DbClient;
  config: AppConfig;
  corpus: CorpusSeed;
  close: () => Promise<void>;
}

export async function createApp(overrides: Partial<AppConfig> = {}): Promise<AppInstance> {
  const config = loadConfig(overrides);
  const db = createDbClient({
    databaseUrl: config.databaseUrl,
    sqlitePath: config.sqlitePath,
  });

  await runMigrations(db);
  const corpus = await seedHistoricalCorpus(db);
  await ensureAdminUser(db, config);

  const avatarsDir = path.join(config.uploadsDir, 'avatars');
  fs.mkdirSync(avatarsDir, { recursive: true });

  const emailService = createEmailService(db, config);
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'same-site' },
      // Heritage imagery/videos are loaded from Wikimedia Commons subdomains in
      // production. Helmet's default CSP (img-src 'self' data:) would block them;
      // local dev (Vite) applies no CSP, so this only matters once Express serves the SPA.
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'img-src': ["'self'", 'data:', 'https://upload.wikimedia.org', 'https://thumb.wikimedia.org'],
          'media-src': ["'self'", 'https://upload.wikimedia.org', 'https://thumb.wikimedia.org'],
        },
      },
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        // Allow server-to-server / curl / same-origin without Origin header
        if (!origin || config.corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error('Origin not allowed by CORS'));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'X-CSRF-Token'],
    })
  );

  app.use(cookieParser());
  app.use(express.json({ limit: '100kb' }));

  const globalApiLimiter = rateLimit({
    windowMs: config.rateLimits.apiWindowMs,
    max: config.rateLimits.apiMax,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: {
        code: 'RATE_LIMITED',
        message: 'Quá nhiều yêu cầu đến máy chủ. Vui lòng thử lại sau.',
      },
    },
  });

  // Safe static avatar serving with strict security headers
  app.use(
    '/uploads/avatars',
    express.static(avatarsDir, {
      dotfiles: 'deny',
      index: false,
      maxAge: '1d',
      setHeaders(res) {
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Content-Security-Policy', "default-src 'none'");
        res.setHeader('Cross-Origin-Resource-Policy', 'same-site');
      },
    })
  );

  app.use('/api', globalApiLimiter);
  app.use('/api', createAuthMiddleware(db, config));
  app.use('/api', createCsrfMiddleware(config));

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      database: db.dialect,
      environment: config.nodeEnv,
      timestamp: new Date().toISOString(),
    });
  });

  // Core API routers
  app.use('/api/auth', createAuthRouter(db, config, emailService));
  app.use('/api/users', createUsersRouter(db, config));
  app.use('/api/admin', createAdminRouter(db, config));
  app.use('/api/knowledge', createKnowledgeRouter(db, corpus));
  app.use('/api/reading', createReadingRouter(db, corpus));
  app.use('/api/notes', createNotesRouter(db));
  app.use('/api', createSourcesRouter(db, corpus));

  // Local dev / test email outbox inspector (NEVER mounted in production)
  if (!config.isProd) {
    app.use('/api/dev', createDevOutboxRouter(db));
  }

  // 404 handler for unknown API routes
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({
      error: {
        code: 'NOT_FOUND',
        message: 'Không tìm thấy tài nguyên API được yêu cầu.',
      },
    });
  });

  // Single-container production deploy: serve the built Vite SPA and fall back to
  // index.html for client-side routes. Guarded by isProd so local `npm run dev`
  // (Vite dev server proxying /api) is completely unaffected.
  if (config.isProd && fs.existsSync(config.staticDir)) {
    app.use(express.static(config.staticDir, { index: 'index.html' }));
    app.get('*', (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
        return next();
      }
      res.sendFile(path.join(config.staticDir, 'index.html'));
    });
  }

  // Centralized error handler — zero stack traces or internal SQL errors leaked
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    void _next;
    const e = err as { type?: string; status?: number; message?: string };

    if (e?.type === 'entity.too.large' || e?.status === 413) {
      res.status(413).json({
        error: {
          code: 'PAYLOAD_TOO_LARGE',
          message: 'Kích thước dữ liệu gửi lên vượt quá giới hạn cho phép.',
        },
      });
      return;
    }

    if (e?.type === 'entity.parse.failed') {
      res.status(400).json({
        error: {
          code: 'INVALID_JSON',
          message: 'Định dạng JSON không hợp lệ.',
        },
      });
      return;
    }

    if (e?.message === 'Origin not allowed by CORS') {
      res.status(403).json({
        error: {
          code: 'CORS_FORBIDDEN',
          message: 'Nguồn truy cập không được phép.',
        },
      });
      return;
    }

    if (!config.isTest) {
      // Log concise error class/code only — never dump request bodies or credentials
      console.error('[server error]', err instanceof Error ? err.name : 'UnknownError');
    }

    res.status(500).json({
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Đã xảy ra lỗi hệ thống nội bộ. Vui lòng thử lại sau.',
      },
    });
  });

  return {
    app,
    db,
    config,
    corpus,
    close: async () => {
      await db.close();
    },
  };
}
