import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SERVER_ROOT = path.resolve(__dirname, '..');
const PROJECT_ROOT = path.resolve(SERVER_ROOT, '..');

dotenv.config({ path: path.join(PROJECT_ROOT, '.env') });
dotenv.config({ path: path.join(SERVER_ROOT, '.env') });

// A 6-digit OTP has only 10^6 possibilities, so its stored hash must be keyed with
// a server secret (HMAC). In production this comes from OTP_HASH_SECRET and the app
// refuses to boot without it; outside production a fixed dev secret keeps local
// testing and the in-memory test suite working without extra setup.
function resolveOtpHashSecret(isProd: boolean): string {
  const fromEnv = (process.env.OTP_HASH_SECRET ?? '').trim();
  if (fromEnv.length >= 16) {
    return fromEnv;
  }
  if (isProd) {
    throw new Error(
      'OTP_HASH_SECRET (min 16 chars) must be set in production to secure email OTP hashing.'
    );
  }
  return fromEnv.length > 0 ? fromEnv : 'dev-insecure-otp-hmac-secret-change-me';
}

export interface AppConfig {
  nodeEnv: string;
  isProd: boolean;
  isTest: boolean;
  port: number;
  databaseUrl: string;
  sqlitePath: string;
  appBaseUrl: string;
  corsOrigins: string[];
  sessionCookieName: string;
  csrfCookieName: string;
  sessionTtlDays: number;
  verificationTokenTtlMinutes: number;
  emailCodeTtlMinutes: number;
  emailCodeMaxAttempts: number;
  emailCodeResendCooldownSeconds: number;
  otpHashSecret: string;
  exposeOtpInResponse: boolean;
  resetTokenTtlMinutes: number;
  maxFailedLoginAttempts: number;
  lockoutMinutes: number;
  uploadsDir: string;
  staticDir: string;
  smtp: {
    host: string;
    port: number;
    secure: boolean;
    user: string;
    pass: string;
    from: string;
  };
  rateLimits: {
    authWindowMs: number;
    authMax: number;
    resendWindowMs: number;
    resendMax: number;
    apiWindowMs: number;
    apiMax: number;
  };
}

export function loadConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  const nodeEnv = overrides.nodeEnv ?? process.env.NODE_ENV ?? 'development';
  const isProd = nodeEnv === 'production';
  const isTest = nodeEnv === 'test';
  const defaultOrigins = [
    'http://localhost:5185',
    'http://127.0.0.1:5185',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:4173',
    'http://127.0.0.1:4173',
  ];
  const envOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim()).filter(Boolean)
    : defaultOrigins;

  return {
    nodeEnv,
    isProd,
    isTest,
    port: overrides.port ?? Number(process.env.PORT ?? 4000),
    databaseUrl: overrides.databaseUrl ?? (process.env.DATABASE_URL ?? ''),
    sqlitePath:
      overrides.sqlitePath ??
      (process.env.SQLITE_DB_PATH
        ? path.resolve(process.env.SQLITE_DB_PATH)
        : path.join(SERVER_ROOT, 'data', 'library.db')),
    appBaseUrl: overrides.appBaseUrl ?? (process.env.APP_BASE_URL ?? 'http://localhost:5185'),
    corsOrigins: overrides.corsOrigins ?? envOrigins,
    sessionCookieName: overrides.sessionCookieName ?? 'vhl_session',
    csrfCookieName: overrides.csrfCookieName ?? 'vhl_csrf',
    sessionTtlDays: overrides.sessionTtlDays ?? Number(process.env.SESSION_TTL_DAYS ?? 14),
    verificationTokenTtlMinutes:
      overrides.verificationTokenTtlMinutes ??
      Number(process.env.VERIFICATION_TOKEN_TTL_MINUTES ?? 60),
    emailCodeTtlMinutes:
      overrides.emailCodeTtlMinutes ?? Number(process.env.EMAIL_CODE_TTL_MINUTES ?? 5),
    emailCodeMaxAttempts:
      overrides.emailCodeMaxAttempts ?? Number(process.env.EMAIL_CODE_MAX_ATTEMPTS ?? 5),
    emailCodeResendCooldownSeconds:
      overrides.emailCodeResendCooldownSeconds ??
      Number(process.env.EMAIL_CODE_RESEND_COOLDOWN_SECONDS ?? 60),
    otpHashSecret: overrides.otpHashSecret ?? resolveOtpHashSecret(isProd),
    exposeOtpInResponse:
      overrides.exposeOtpInResponse ?? process.env.EXPOSE_OTP_IN_RESPONSE === 'true',
    resetTokenTtlMinutes:
      overrides.resetTokenTtlMinutes ?? Number(process.env.RESET_TOKEN_TTL_MINUTES ?? 30),
    maxFailedLoginAttempts:
      overrides.maxFailedLoginAttempts ?? Number(process.env.MAX_FAILED_LOGIN_ATTEMPTS ?? 5),
    lockoutMinutes: overrides.lockoutMinutes ?? Number(process.env.LOCKOUT_MINUTES ?? 15),
    uploadsDir:
      overrides.uploadsDir ??
      (process.env.UPLOADS_DIR
        ? path.resolve(process.env.UPLOADS_DIR)
        : path.join(SERVER_ROOT, 'uploads')),
    staticDir:
      overrides.staticDir ??
      (process.env.STATIC_DIR
        ? path.resolve(process.env.STATIC_DIR)
        : path.join(PROJECT_ROOT, 'dist')),
    smtp: overrides.smtp ?? {
      host: process.env.SMTP_HOST ?? '',
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === 'true',
      user: process.env.SMTP_USER ?? '',
      pass: process.env.SMTP_PASS ?? '',
      from: process.env.SMTP_FROM ?? 'Thư viện Lịch sử Việt Nam <no-reply@vietnam-history-library.local>',
    },
    rateLimits: overrides.rateLimits ?? {
      authWindowMs: 15 * 60 * 1000,
      authMax: Number(process.env.AUTH_RATE_LIMIT_MAX ?? 30),
      resendWindowMs: 60 * 60 * 1000,
      resendMax: Number(process.env.RESEND_RATE_LIMIT_MAX ?? 3),
      apiWindowMs: 15 * 60 * 1000,
      apiMax: Number(process.env.API_RATE_LIMIT_MAX ?? 600),
    },
  };
}

export const SERVER_ROOT_DIR = SERVER_ROOT;
