import type { NextFunction, Request, Response } from 'express';
import type { AppConfig } from '../config.js';
import type { DbClient } from '../db/client.js';
import { generateOpaqueToken, safeEqual, sha256Hex } from './crypto.js';

export interface AuthContext {
  userId: string;
  sessionId: string;
  username: string;
  email: string;
  emailVerified: boolean;
  role: 'member' | 'admin';
}

declare module 'express-serve-static-core' {
  interface Request {
    auth?: AuthContext;
  }
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim().slice(0, 64);
  }
  return (req.ip ?? req.socket.remoteAddress ?? 'unknown').slice(0, 64);
}

export function getUserAgent(req: Request): string {
  const ua = req.headers['user-agent'];
  return typeof ua === 'string' ? ua.slice(0, 300) : 'Unknown client';
}

export function setSessionCookie(res: Response, config: AppConfig, rawSessionToken: string): void {
  res.cookie(config.sessionCookieName, rawSessionToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd,
    path: '/',
    maxAge: config.sessionTtlDays * 24 * 60 * 60 * 1000,
  });
}

export function clearSessionCookie(res: Response, config: AppConfig): void {
  res.clearCookie(config.sessionCookieName, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd,
    path: '/',
  });
}

export function ensureCsrfCookie(req: Request, res: Response, config: AppConfig): string {
  const existing = req.cookies?.[config.csrfCookieName];
  if (typeof existing === 'string' && /^[a-f0-9]{64}$/.test(existing)) {
    return existing;
  }
  const token = generateOpaqueToken(32);
  res.cookie(config.csrfCookieName, token, {
    httpOnly: false,
    sameSite: 'lax',
    secure: config.isProd,
    path: '/',
    maxAge: config.sessionTtlDays * 24 * 60 * 60 * 1000,
  });
  return token;
}

export function createAuthMiddleware(db: DbClient, config: AppConfig) {
  return async function attachAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
    try {
      const rawToken = req.cookies?.[config.sessionCookieName];
      if (typeof rawToken !== 'string' || rawToken.length < 32) {
        next();
        return;
      }

      const tokenHash = sha256Hex(rawToken);
      const nowIso = new Date().toISOString();

      const row = await db.queryOne<{
        session_id: string;
        last_seen_at: string;
        user_id: string;
        username: string;
        email: string;
        email_verified: number;
        role: string;
      }>(
        `SELECT s.id AS session_id, s.last_seen_at, u.id AS user_id, u.username, u.email, u.email_verified, u.role
         FROM sessions s
         INNER JOIN users u ON u.id = s.user_id
         WHERE s.session_token_hash = $1
           AND s.revoked_at IS NULL
           AND s.expires_at > $2`,
        [tokenHash, nowIso]
      );

      if (!row || Number(row.email_verified) !== 1) {
        next();
        return;
      }

      req.auth = {
        userId: row.user_id,
        sessionId: row.session_id,
        username: row.username,
        email: row.email,
        emailVerified: true,
        role: row.role === 'admin' ? 'admin' : 'member',
      };

      // Throttle last_seen_at writes to at most once every 60s per session to avoid write amplification on read requests
      const lastSeenMs = Date.parse(row.last_seen_at);
      if (!Number.isFinite(lastSeenMs) || Date.now() - lastSeenMs >= 60_000) {
        await db.execute('UPDATE sessions SET last_seen_at = $1 WHERE id = $2', [
          nowIso,
          row.session_id,
        ]);
      }

      next();
    } catch (err) {
      next(err);
    }
  };
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.auth) {
    res.status(401).json({
      error: {
        code: 'UNAUTHORIZED',
        message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại.',
      },
    });
    return;
  }
  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!req.auth) {
    res.status(401).json({
      error: {
        code: 'UNAUTHORIZED',
        message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại.',
      },
    });
    return;
  }
  if (req.auth.role !== 'admin') {
    res.status(403).json({
      error: {
        code: 'ADMIN_ONLY',
        message: 'Chức năng này chỉ dành cho quản trị viên.',
      },
    });
    return;
  }
  next();
}

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

// Pre-auth endpoints that intentionally run without a session (public registration,
// activation, and credential entry). They carry no cookie-authenticated state to
// abuse, so CSRF double-submit is skipped for them even if a stale session cookie
// lingers — matching the client, which sends these calls without an X-CSRF-Token.
const CSRF_EXEMPT_PATHS = new Set([
  '/api/auth/register',
  '/api/auth/login',
  '/api/auth/verify-email',
  '/api/auth/verify-email-code',
  '/api/auth/resend-verification',
  '/api/auth/forgot-password',
  '/api/auth/reset-password',
]);

export function createCsrfMiddleware(config: AppConfig) {
  return function verifyCsrf(req: Request, res: Response, next: NextFunction): void {
    if (!MUTATING_METHODS.has(req.method.toUpperCase())) {
      next();
      return;
    }

    const pathname = (req.originalUrl || req.url || '').split('?')[0];
    if (CSRF_EXEMPT_PATHS.has(pathname)) {
      next();
      return;
    }

    // Enforce CSRF double-submit verification on all cookie-authenticated mutating requests.
    const hasSessionCookie = typeof req.cookies?.[config.sessionCookieName] === 'string';
    if (!hasSessionCookie && !req.auth) {
      next();
      return;
    }

    const cookieToken = req.cookies?.[config.csrfCookieName];
    const headerToken = req.header('x-csrf-token');

    if (
      typeof cookieToken !== 'string' ||
      typeof headerToken !== 'string' ||
      cookieToken.length < 32 ||
      !safeEqual(cookieToken, headerToken)
    ) {
      res.status(403).json({
        error: {
          code: 'CSRF_INVALID',
          message: 'Thiếu hoặc sai mã bảo vệ CSRF (X-CSRF-Token).',
        },
      });
      return;
    }

    next();
  };
}
