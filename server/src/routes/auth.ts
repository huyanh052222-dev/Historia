import crypto from 'node:crypto';
import { Router, type NextFunction, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import type { AppConfig } from '../config.js';
import type { DbClient } from '../db/client.js';
import {
  generateNumericOtp,
  generateOpaqueToken,
  hashPassword,
  hmacHex,
  safeEqual,
  sanitizePlainText,
  sha256Hex,
  validatePasswordPolicy,
  verifyPassword,
} from '../security/crypto.js';
import {
  clearSessionCookie,
  ensureCsrfCookie,
  getClientIp,
  getUserAgent,
  requireAuth,
  setSessionCookie,
} from '../security/middleware.js';
import type { EmailService } from '../services/emailService.js';
import { loadSerializedUser } from '../services/userSerializer.js';

const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, 'Tên người dùng phải có từ 3 đến 32 ký tự.')
    .max(32, 'Tên người dùng phải có từ 3 đến 32 ký tự.')
    .regex(/^[a-zA-Z0-9_.-]+$/, 'Tên người dùng chỉ được chứa chữ cái, chữ số và ký tự _ . -'),
  email: z.string().trim().email('Địa chỉ email không hợp lệ.').max(254),
  password: z.string().min(10).max(128),
  displayName: z.string().trim().min(1).max(80).optional(),
});

const loginSchema = z
  .object({
    identifier: z.string().trim().min(1).max(254).optional(),
    email: z.string().trim().min(1).max(254).optional(),
    username: z.string().trim().min(1).max(254).optional(),
    password: z.string().min(1).max(128),
  })
  .refine((data) => Boolean(data.identifier || data.email || data.username), {
    message: 'Vui lòng nhập email hoặc tên người dùng.',
  });

const verifyEmailSchema = z.object({
  token: z.string().trim().min(32, 'Mã xác thực không hợp lệ.').max(256),
});

const verifyEmailCodeSchema = z
  .object({
    email: z.string().trim().email('Địa chỉ email không hợp lệ.').max(254),
    code: z.string().trim().regex(/^\d{6}$/, 'Mã xác thực phải gồm đúng 6 chữ số.').optional(),
    otp: z.string().trim().regex(/^\d{6}$/, 'Mã xác thực phải gồm đúng 6 chữ số.').optional(),
  })
  .refine((data) => Boolean(data.code || data.otp), {
    message: 'Mã xác thực phải gồm đúng 6 chữ số.',
  });

const emailOnlySchema = z.object({
  email: z.string().trim().email('Địa chỉ email không hợp lệ.').max(254),
});

const resetPasswordSchema = z
  .object({
    token: z.string().trim().min(32, 'Mã đặt lại mật khẩu không hợp lệ.').max(256),
    newPassword: z.string().min(10).max(128).optional(),
    password: z.string().min(10).max(128).optional(),
  })
  .refine((data) => Boolean(data.newPassword || data.password), {
    message: 'Vui lòng nhập mật khẩu mới.',
  });

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(128),
  newPassword: z.string().min(10).max(128),
});

// Precomputed dummy Argon2id hash to keep timing closer when user does not exist
let cachedDummyHash: string | null = null;
async function getDummyHash(isTest: boolean): Promise<string> {
  if (!cachedDummyHash) {
    cachedDummyHash = await hashPassword('Dummy!Password#9999', isTest);
  }
  return cachedDummyHash;
}

// Masks an email for display in responses (e.g. "alice@gmail.com" -> "a***@gmail.com")
// so registration/resend can confirm the target without leaking the full address.
function maskEmail(email: string): string {
  const [local = '', domain = ''] = email.split('@');
  const head = local.slice(0, 1);
  return `${head}***@${domain}`;
}

export function createAuthRouter(
  db: DbClient,
  config: AppConfig,
  emailService: EmailService
): Router {
  const router = Router();

  const authRateLimiter = rateLimit({
    windowMs: config.rateLimits.authWindowMs,
    max: config.rateLimits.authMax,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: {
        code: 'RATE_LIMITED',
        message: 'Quá nhiều yêu cầu xác thực. Vui lòng thử lại sau ít phút.',
      },
    },
  });

  const resendRateLimiter = rateLimit({
    windowMs: config.rateLimits.resendWindowMs,
    max: config.rateLimits.resendMax,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      const email =
        typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
      return `${getClientIp(req)}:${email}`;
    },
    message: {
      error: {
        code: 'RATE_LIMITED',
        message: 'Bạn đã gửi lại email xác thực quá số lần cho phép trong 1 giờ. Vui lòng thử lại sau.',
      },
    },
  });

  // GET /api/auth/csrf
  router.get('/csrf', (req: Request, res: Response) => {
    const csrfToken = ensureCsrfCookie(req, res, config);
    res.json({ csrfToken });
  });

  // POST /api/auth/register
  router.post('/register', authRateLimiter, async (req: Request, res: Response, next) => {
    try {
      const parsed = registerSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message ?? 'Dữ liệu đăng ký không hợp lệ.',
            details: parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
          },
        });
        return;
      }

      const { username, email, password } = parsed.data;
      const pwdCheck = validatePasswordPolicy(password);
      if (!pwdCheck.valid) {
        res.status(400).json({
          error: {
            code: 'WEAK_PASSWORD',
            message: pwdCheck.reasons[0],
            details: pwdCheck.reasons,
          },
        });
        return;
      }

      const displayName = sanitizePlainText(parsed.data.displayName ?? username) || username;
      const usernameNormalized = username.toLowerCase();
      const emailNormalized = email.toLowerCase();

      const existing = await db.queryOne<{ id: string }>(
        `SELECT id FROM users WHERE email_normalized = $1 OR username_normalized = $2`,
        [emailNormalized, usernameNormalized]
      );
      if (existing) {
        res.status(409).json({
          error: {
            code: 'ACCOUNT_EXISTS',
            message: 'Tên người dùng hoặc địa chỉ email đã được đăng ký.',
          },
        });
        return;
      }

      const userId = crypto.randomUUID();
      const now = new Date();
      const nowIso = now.toISOString();
      const passwordHash = await hashPassword(password, config.isTest);
      const rawVerifyToken = generateOpaqueToken(32);
      const tokenHash = sha256Hex(rawVerifyToken);
      const expiresAt = new Date(
        now.getTime() + config.verificationTokenTtlMinutes * 60 * 1000
      ).toISOString();

      // Short-lived 6-digit numeric code (mandatory registration step)
      const otpCode = generateNumericOtp(6);
      const codeHash = hmacHex(otpCode, config.otpHashSecret);
      const codeExpiresAt = new Date(
        now.getTime() + config.emailCodeTtlMinutes * 60 * 1000
      ).toISOString();

      await db.transaction(async (tx) => {
        await tx.execute(
          `INSERT INTO users (
            id, username, username_normalized, email, email_normalized,
            password_hash, email_verified, account_status, created_at, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, 0, 'PENDING_VERIFICATION', $7, $8)`,
          [userId, username, usernameNormalized, email, emailNormalized, passwordHash, nowIso, nowIso]
        );

        await tx.execute(
          `INSERT INTO user_profiles (
            user_id, display_name, bio, research_focus, avatar_type, avatar_preset_id,
            avatar_url, background_id, theme_color, theme_mode, font_size, prose_font,
            created_at, updated_at
          ) VALUES ($1, $2, '', '', 'preset', 'lotus-seal', NULL, 'dong-ho-painting', 'ivory', 'light', 'medium', 'serif', $3, $4)`,
          [userId, displayName, nowIso, nowIso]
        );

        await tx.execute(
          `INSERT INTO email_verification_tokens (
            id, user_id, token_hash, expires_at, code_hash, code_expires_at, code_attempts, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, 0, $7)`,
          [
            crypto.randomUUID(),
            userId,
            tokenHash,
            expiresAt,
            codeHash,
            codeExpiresAt,
            nowIso,
          ]
        );
      });

      await emailService.sendVerificationEmail({
        userId,
        to: email,
        username,
        rawToken: rawVerifyToken,
        expiresMinutes: config.verificationTokenTtlMinutes,
        code: otpCode,
        codeExpiresMinutes: config.emailCodeTtlMinutes,
      });

      res.status(201).json({
        message:
          'Đăng ký thành công. Chúng tôi đã gửi mã xác thực 6 chữ số tới email của bạn. Vui lòng nhập mã để hoàn tất đăng ký.',
        requiresEmailVerification: true,
        verificationMethod: 'email-code',
        codeExpiresMinutes: config.emailCodeTtlMinutes,
        resendCooldownSeconds: config.emailCodeResendCooldownSeconds,
        email: maskEmail(email),
        // The OTP itself is only ever delivered by email. It is returned in the API
        // response solely when an operator explicitly opts in (local convenience).
        ...(config.exposeOtpInResponse ? { debugVerificationCode: otpCode } : {}),
        user: {
          id: userId,
          username,
          email,
          emailVerified: false,
          accountStatus: 'PENDING_VERIFICATION',
        },
      });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/auth/verify-email
  router.post('/verify-email', authRateLimiter, async (req: Request, res: Response, next) => {
    try {
      const parsed = verifyEmailSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'INVALID_TOKEN',
            message: 'Mã xác thực email không hợp lệ.',
          },
        });
        return;
      }

      const tokenHash = sha256Hex(parsed.data.token);
      const tokenRow = await db.queryOne<{
        id: string;
        user_id: string;
        expires_at: string;
        used_at: string | null;
      }>(
        `SELECT id, user_id, expires_at, used_at
         FROM email_verification_tokens
         WHERE token_hash = $1`,
        [tokenHash]
      );

      if (!tokenRow) {
        res.status(400).json({
          error: {
            code: 'INVALID_TOKEN',
            message: 'Liên kết xác thực không hợp lệ hoặc không tồn tại.',
          },
        });
        return;
      }

      if (tokenRow.used_at !== null) {
        res.status(400).json({
          error: {
            code: 'TOKEN_USED',
            message: 'Liên kết xác thực này đã được sử dụng trước đó.',
          },
        });
        return;
      }

      const nowIso = new Date().toISOString();
      if (tokenRow.expires_at <= nowIso) {
        res.status(400).json({
          error: {
            code: 'TOKEN_EXPIRED',
            message: 'Liên kết xác thực đã hết hạn. Vui lòng yêu cầu gửi lại email xác thực.',
          },
        });
        return;
      }

      await db.transaction(async (tx) => {
        await tx.execute(
          `UPDATE email_verification_tokens
           SET used_at = $1
           WHERE user_id = $2 AND used_at IS NULL`,
          [nowIso, tokenRow.user_id]
        );
        await tx.execute(
          `UPDATE users
           SET email_verified = 1, email_verified_at = $1, account_status = 'ACTIVE', updated_at = $2
           WHERE id = $3`,
          [nowIso, nowIso, tokenRow.user_id]
        );
      });

      res.json({
        verified: true,
        message: 'Xác thực email thành công. Tài khoản của bạn đã được kích hoạt.',
      });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/auth/verify-email-code  (alias: POST /api/auth/verify-otp)
  const verifyEmailCodeHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = verifyEmailCodeSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message ?? 'Mã xác thực không hợp lệ.',
          },
        });
        return;
      }

      const emailNormalized = parsed.data.email.toLowerCase();
      const otp = (parsed.data.code ?? parsed.data.otp)!;
      const inputHash = hmacHex(otp, config.otpHashSecret);
      const nowIso = new Date().toISOString();

      // Unknown email, no active code, wrong code and lost-race all collapse to the
      // same INVALID_CODE response so callers cannot enumerate accounts or probe state.
      const outcome = await db.transaction(async (tx) => {
        const row = await tx.queryOne<{
          id: string;
          user_id: string;
          code_hash: string;
          code_expires_at: string | null;
          code_attempts: number;
        }>(
          `SELECT t.id, t.user_id, t.code_hash, t.code_expires_at, t.code_attempts
           FROM email_verification_tokens t
           JOIN users u ON u.id = t.user_id
           WHERE u.email_normalized = $1
             AND t.used_at IS NULL
             AND t.code_hash IS NOT NULL
           ORDER BY t.created_at DESC
           LIMIT 1`,
          [emailNormalized]
        );

        if (!row) {
          return { status: 'invalid' as const };
        }

        if (!row.code_expires_at || row.code_expires_at <= nowIso) {
          return { status: 'expired' as const };
        }

        if (Number(row.code_attempts) >= config.emailCodeMaxAttempts) {
          await tx.execute(
            `UPDATE email_verification_tokens SET used_at = $1 WHERE id = $2 AND used_at IS NULL`,
            [nowIso, row.id]
          );
          return { status: 'too_many' as const };
        }

        if (!safeEqual(inputHash, row.code_hash)) {
          await tx.execute(
            `UPDATE email_verification_tokens SET code_attempts = code_attempts + 1 WHERE id = $1`,
            [row.id]
          );
          return { status: 'invalid' as const };
        }

        // Correct code: consume it atomically. The `used_at IS NULL` guard means only
        // one of several concurrent correct submissions can flip it and win the race.
        const consumed = await tx.execute(
          `UPDATE email_verification_tokens SET used_at = $1 WHERE id = $2 AND used_at IS NULL`,
          [nowIso, row.id]
        );
        if (consumed.rowCount !== 1) {
          return { status: 'invalid' as const };
        }

        await tx.execute(
          `UPDATE users
           SET email_verified = 1, email_verified_at = $1, account_status = 'ACTIVE', updated_at = $2
           WHERE id = $3`,
          [nowIso, nowIso, row.user_id]
        );
        return { status: 'ok' as const };
      });

      switch (outcome.status) {
        case 'ok':
          res.json({
            verified: true,
            message: 'Xác thực email thành công. Tài khoản của bạn đã được kích hoạt.',
          });
          return;
        case 'expired':
          res.status(400).json({
            error: {
              code: 'CODE_EXPIRED',
              message: 'Mã xác thực đã hết hạn. Vui lòng yêu cầu gửi lại mã mới.',
            },
          });
          return;
        case 'too_many':
          res.status(400).json({
            error: {
              code: 'CODE_TOO_MANY_ATTEMPTS',
              message: 'Bạn đã nhập sai mã quá nhiều lần. Vui lòng gửi lại mã mới.',
            },
          });
          return;
        default:
          res.status(400).json({
            error: {
              code: 'INVALID_CODE',
              message:
                'Mã xác thực không đúng. Vui lòng kiểm tra lại và nhập mã 6 chữ số vừa được gửi.',
            },
          });
      }
    } catch (err) {
      next(err);
    }
  };

  router.post('/verify-email-code', authRateLimiter, verifyEmailCodeHandler);
  router.post('/verify-otp', authRateLimiter, verifyEmailCodeHandler);

  // POST /api/auth/resend-verification  (alias: POST /api/auth/resend-otp)
  const resendVerificationHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const parsed = emailOnlySchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Địa chỉ email không hợp lệ.',
          },
        });
        return;
      }

      const emailNormalized = parsed.data.email.toLowerCase();
      const genericMessage =
        'Nếu địa chỉ email tồn tại và chưa được xác thực, một email xác thực mới đã được gửi đi.';

      const user = await db.queryOne<{
        id: string;
        username: string;
        email: string;
        email_verified: number;
      }>(
        `SELECT id, username, email, email_verified
         FROM users
         WHERE email_normalized = $1`,
        [emailNormalized]
      );

      // Unknown or already-verified: identical generic response (no enumeration oracle).
      if (!user || Number(user.email_verified) === 1) {
        res.json({ message: genericMessage, cooldownSecondsRemaining: 0 });
        return;
      }

      // Per-user hourly cap (e.g. across rotated IPs): silently suppress sending
      // without changing HTTP status so callers cannot enumerate existing accounts.
      const oneHourAgoIso = new Date(Date.now() - 60 * 60 * 1000).toISOString();
      const recentCountRow = await db.queryOne<{ cnt: number }>(
        `SELECT COUNT(*) AS cnt
         FROM email_verification_tokens
         WHERE user_id = $1 AND created_at > $2`,
        [user.id, oneHourAgoIso]
      );
      if (Number(recentCountRow?.cnt ?? 0) >= config.rateLimits.resendMax + 1) {
        res.json({ message: genericMessage, cooldownSecondsRemaining: 0 });
        return;
      }

      // Enforce a minimum wait between sends. The newest token's created_at is the
      // last send timestamp; a response within the cooldown suppresses the email but
      // keeps the same 200 status and message so the caller cannot enumerate accounts.
      const lastSend = await db.queryOne<{ created_at: string }>(
        `SELECT created_at
         FROM email_verification_tokens
         WHERE user_id = $1
         ORDER BY created_at DESC
         LIMIT 1`,
        [user.id]
      );
      if (lastSend) {
        const elapsedSec = (Date.now() - Date.parse(lastSend.created_at)) / 1000;
        if (elapsedSec < config.emailCodeResendCooldownSeconds) {
          const remaining = Math.ceil(config.emailCodeResendCooldownSeconds - elapsedSec);
          res.json({ message: genericMessage, cooldownSecondsRemaining: remaining });
          return;
        }
      }

      const now = new Date();
      const nowIso = now.toISOString();
      const rawToken = generateOpaqueToken(32);
      const tokenHash = sha256Hex(rawToken);
      const expiresAt = new Date(
        now.getTime() + config.verificationTokenTtlMinutes * 60 * 1000
      ).toISOString();
      const otpCode = generateNumericOtp(6);
      const codeHash = hmacHex(otpCode, config.otpHashSecret);
      const codeExpiresAt = new Date(
        now.getTime() + config.emailCodeTtlMinutes * 60 * 1000
      ).toISOString();

      await db.transaction(async (tx) => {
        // Invalidate every prior active code so the old OTP stops working immediately.
        await tx.execute(
          `UPDATE email_verification_tokens SET used_at = $1 WHERE user_id = $2 AND used_at IS NULL`,
          [nowIso, user.id]
        );
        await tx.execute(
          `INSERT INTO email_verification_tokens (
            id, user_id, token_hash, expires_at, code_hash, code_expires_at, code_attempts, created_at
          ) VALUES ($1, $2, $3, $4, $5, $6, 0, $7)`,
          [crypto.randomUUID(), user.id, tokenHash, expiresAt, codeHash, codeExpiresAt, nowIso]
        );
      });

      await emailService.sendVerificationEmail({
        userId: user.id,
        to: user.email,
        username: user.username,
        rawToken,
        expiresMinutes: config.verificationTokenTtlMinutes,
        code: otpCode,
        codeExpiresMinutes: config.emailCodeTtlMinutes,
      });

      res.json({
        message: genericMessage,
        cooldownSecondsRemaining: 0,
        codeExpiresMinutes: config.emailCodeTtlMinutes,
        resendCooldownSeconds: config.emailCodeResendCooldownSeconds,
        ...(config.exposeOtpInResponse ? { debugVerificationCode: otpCode } : {}),
      });
    } catch (err) {
      next(err);
    }
  };

  router.post('/resend-verification', resendRateLimiter, resendVerificationHandler);
  router.post('/resend-otp', resendRateLimiter, resendVerificationHandler);

  // POST /api/auth/login
  router.post('/login', authRateLimiter, async (req: Request, res: Response, next) => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Vui lòng nhập đầy đủ thông tin đăng nhập.',
          },
        });
        return;
      }

      const rawIdentifier = (
        parsed.data.identifier ??
        parsed.data.email ??
        parsed.data.username ??
        ''
      )
        .trim()
        .toLowerCase();
      const { password } = parsed.data;

      const user = await db.queryOne<{
        id: string;
        username: string;
        email: string;
        password_hash: string;
        email_verified: number;
        account_status: string;
        failed_login_attempts: number;
        locked_until: string | null;
      }>(
        `SELECT id, username, email, password_hash, email_verified, account_status, failed_login_attempts, locked_until
         FROM users
         WHERE email_normalized = $1 OR username_normalized = $1`,
        [rawIdentifier]
      );

      const now = new Date();
      const nowIso = now.toISOString();

      if (!user) {
        // Constant-time mitigation against account enumeration via timing
        await verifyPassword(await getDummyHash(config.isTest), password);
        res.status(401).json({
          error: {
            code: 'INVALID_CREDENTIALS',
            message: 'Email/tên người dùng hoặc mật khẩu không chính xác.',
          },
        });
        return;
      }

      if (user.locked_until && user.locked_until > nowIso) {
        res.status(429).json({
          error: {
            code: 'ACCOUNT_LOCKED',
            message: 'Tài khoản tạm thời bị khóa do đăng nhập sai nhiều lần. Vui lòng thử lại sau.',
          },
        });
        return;
      }

      const passwordMatches = await verifyPassword(user.password_hash, password);
      if (!passwordMatches) {
        const nextAttempts = Number(user.failed_login_attempts) + 1;
        const shouldLock = nextAttempts >= config.maxFailedLoginAttempts;
        const lockedUntil = shouldLock
          ? new Date(now.getTime() + config.lockoutMinutes * 60 * 1000).toISOString()
          : null;

        await db.execute(
          `UPDATE users
           SET failed_login_attempts = $1, locked_until = $2, updated_at = $3
           WHERE id = $4`,
          [nextAttempts, lockedUntil, nowIso, user.id]
        );

        if (shouldLock) {
          res.status(429).json({
            error: {
              code: 'ACCOUNT_LOCKED',
              message:
                'Tài khoản tạm thời bị khóa do đăng nhập sai quá số lần cho phép. Vui lòng thử lại sau.',
            },
          });
          return;
        }

        res.status(401).json({
          error: {
            code: 'INVALID_CREDENTIALS',
            message: 'Email/tên người dùng hoặc mật khẩu không chính xác.',
          },
        });
        return;
      }

      if (Number(user.email_verified) !== 1) {
        res.status(403).json({
          error: {
            code: 'EMAIL_NOT_VERIFIED',
            message:
              'Tài khoản chưa được xác thực email. Vui lòng kiểm tra hộp thư hoặc yêu cầu gửi lại email xác thực.',
          },
        });
        return;
      }

      if (user.account_status === 'SUSPENDED') {
        res.status(403).json({
          error: {
            code: 'ACCOUNT_SUSPENDED',
            message: 'Tài khoản của bạn đã bị vô hiệu hóa. Vui lòng liên hệ quản trị viên.',
          },
        });
        return;
      }

      const sessionId = crypto.randomUUID();
      const rawSessionToken = generateOpaqueToken(32);
      const sessionTokenHash = sha256Hex(rawSessionToken);
      const expiresAt = new Date(
        now.getTime() + config.sessionTtlDays * 24 * 60 * 60 * 1000
      ).toISOString();

      await db.transaction(async (tx) => {
        await tx.execute(
          `UPDATE users
           SET failed_login_attempts = 0, locked_until = NULL, last_login_at = $1, updated_at = $1
           WHERE id = $2`,
          [nowIso, user.id]
        );

        await tx.execute(
          `INSERT INTO sessions (
            id, user_id, session_token_hash, user_agent, ip_address, created_at, last_seen_at, expires_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $6, $7)`,
          [
            sessionId,
            user.id,
            sessionTokenHash,
            getUserAgent(req),
            getClientIp(req),
            nowIso,
            expiresAt,
          ]
        );
      });

      setSessionCookie(res, config, rawSessionToken);
      const csrfToken = ensureCsrfCookie(req, res, config);
      const serializedUser = await loadSerializedUser(db, user.id);

      res.json({
        user: serializedUser,
        csrfToken,
      });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/auth/logout
  router.post('/logout', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const nowIso = new Date().toISOString();
      await db.execute(
        `UPDATE sessions SET revoked_at = $1 WHERE id = $2 AND user_id = $3`,
        [nowIso, req.auth!.sessionId, req.auth!.userId]
      );
      clearSessionCookie(res, config);
      res.json({ message: 'Đã đăng xuất khỏi phiên hiện tại.' });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/auth/logout-all
  router.post('/logout-all', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const nowIso = new Date().toISOString();
      await db.execute(
        `UPDATE sessions SET revoked_at = $1 WHERE user_id = $2 AND revoked_at IS NULL`,
        [nowIso, req.auth!.userId]
      );
      clearSessionCookie(res, config);
      res.json({ message: 'Đã đăng xuất khỏi tất cả thiết bị.' });
    } catch (err) {
      next(err);
    }
  });

  // GET /api/auth/sessions
  router.get('/sessions', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const nowIso = new Date().toISOString();
      const result = await db.query<{
        id: string;
        user_agent: string;
        ip_address: string;
        created_at: string;
        last_seen_at: string;
        expires_at: string;
      }>(
        `SELECT id, user_agent, ip_address, created_at, last_seen_at, expires_at
         FROM sessions
         WHERE user_id = $1 AND revoked_at IS NULL AND expires_at > $2
         ORDER BY last_seen_at DESC`,
        [req.auth!.userId, nowIso]
      );

      res.json({
        sessions: result.rows.map((s) => ({
          id: s.id,
          userAgent: s.user_agent,
          ipAddress: s.ip_address,
          createdAt: s.created_at,
          lastSeenAt: s.last_seen_at,
          expiresAt: s.expires_at,
          isCurrent: s.id === req.auth!.sessionId,
        })),
      });
    } catch (err) {
      next(err);
    }
  });

  // DELETE /api/auth/sessions/:id
  router.delete('/sessions/:id', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const sessionId = String(req.params.id ?? '');
      const nowIso = new Date().toISOString();

      const updated = await db.execute(
        `UPDATE sessions
         SET revoked_at = $1
         WHERE id = $2 AND user_id = $3 AND revoked_at IS NULL`,
        [nowIso, sessionId, req.auth!.userId]
      );

      if (updated.rowCount === 0) {
        res.status(404).json({
          error: {
            code: 'SESSION_NOT_FOUND',
            message: 'Không tìm thấy phiên đăng nhập cần thu hồi.',
          },
        });
        return;
      }

      if (sessionId === req.auth!.sessionId) {
        clearSessionCookie(res, config);
      }

      res.json({
        message: 'Đã thu hồi phiên đăng nhập thành công.',
        revokedSessionId: sessionId,
      });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/auth/forgot-password
  router.post('/forgot-password', authRateLimiter, async (req: Request, res: Response, next) => {
    try {
      const parsed = emailOnlySchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Địa chỉ email không hợp lệ.',
          },
        });
        return;
      }

      const emailNormalized = parsed.data.email.toLowerCase();
      const genericMessage =
        'Nếu địa chỉ email tồn tại trong hệ thống, liên kết đặt lại mật khẩu đã được gửi đi.';

      const user = await db.queryOne<{ id: string; username: string; email: string }>(
        `SELECT id, username, email FROM users WHERE email_normalized = $1`,
        [emailNormalized]
      );

      if (!user) {
        res.json({ message: genericMessage });
        return;
      }

      const now = new Date();
      const nowIso = now.toISOString();
      const rawToken = generateOpaqueToken(32);
      const tokenHash = sha256Hex(rawToken);
      const expiresAt = new Date(
        now.getTime() + config.resetTokenTtlMinutes * 60 * 1000
      ).toISOString();

      await db.execute(
        `INSERT INTO password_reset_tokens (id, user_id, token_hash, expires_at, created_at)
         VALUES ($1, $2, $3, $4, $5)`,
        [crypto.randomUUID(), user.id, tokenHash, expiresAt, nowIso]
      );

      await emailService.sendPasswordResetEmail({
        userId: user.id,
        to: user.email,
        username: user.username,
        rawToken,
        expiresMinutes: config.resetTokenTtlMinutes,
      });

      res.json({ message: genericMessage });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/auth/reset-password
  router.post('/reset-password', authRateLimiter, async (req: Request, res: Response, next) => {
    try {
      const parsed = resetPasswordSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message ?? 'Dữ liệu đặt lại mật khẩu không hợp lệ.',
          },
        });
        return;
      }

      const newPassword = (parsed.data.newPassword ?? parsed.data.password)!;
      const pwdCheck = validatePasswordPolicy(newPassword);
      if (!pwdCheck.valid) {
        res.status(400).json({
          error: {
            code: 'WEAK_PASSWORD',
            message: pwdCheck.reasons[0],
            details: pwdCheck.reasons,
          },
        });
        return;
      }

      const tokenHash = sha256Hex(parsed.data.token);
      const tokenRow = await db.queryOne<{
        id: string;
        user_id: string;
        expires_at: string;
        used_at: string | null;
      }>(
        `SELECT id, user_id, expires_at, used_at
         FROM password_reset_tokens
         WHERE token_hash = $1`,
        [tokenHash]
      );

      if (!tokenRow) {
        res.status(400).json({
          error: {
            code: 'INVALID_TOKEN',
            message: 'Liên kết đặt lại mật khẩu không hợp lệ.',
          },
        });
        return;
      }

      if (tokenRow.used_at !== null) {
        res.status(400).json({
          error: {
            code: 'TOKEN_USED',
            message: 'Liên kết đặt lại mật khẩu này đã được sử dụng.',
          },
        });
        return;
      }

      const nowIso = new Date().toISOString();
      if (tokenRow.expires_at <= nowIso) {
        res.status(400).json({
          error: {
            code: 'TOKEN_EXPIRED',
            message: 'Liên kết đặt lại mật khẩu đã hết hạn.',
          },
        });
        return;
      }

      const newHash = await hashPassword(newPassword, config.isTest);

      await db.transaction(async (tx) => {
        await tx.execute(
          `UPDATE users
           SET password_hash = $1, failed_login_attempts = 0, locked_until = NULL, updated_at = $2
           WHERE id = $3`,
          [newHash, nowIso, tokenRow.user_id]
        );
        await tx.execute(
          `UPDATE password_reset_tokens
           SET used_at = $1
           WHERE user_id = $2 AND used_at IS NULL`,
          [nowIso, tokenRow.user_id]
        );
        // Revoke all existing sessions on password reset
        await tx.execute(
          `UPDATE sessions
           SET revoked_at = $1
           WHERE user_id = $2 AND revoked_at IS NULL`,
          [nowIso, tokenRow.user_id]
        );
      });

      clearSessionCookie(res, config);
      res.json({
        message: 'Đặt lại mật khẩu thành công. Vui lòng đăng nhập bằng mật khẩu mới.',
      });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/auth/change-password
  router.post('/change-password', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const parsed = changePasswordSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Vui lòng nhập mật khẩu hiện tại và mật khẩu mới hợp lệ.',
          },
        });
        return;
      }

      const { currentPassword, newPassword } = parsed.data;
      const pwdCheck = validatePasswordPolicy(newPassword);
      if (!pwdCheck.valid) {
        res.status(400).json({
          error: {
            code: 'WEAK_PASSWORD',
            message: pwdCheck.reasons[0],
            details: pwdCheck.reasons,
          },
        });
        return;
      }

      const user = await db.queryOne<{ password_hash: string }>(
        'SELECT password_hash FROM users WHERE id = $1',
        [req.auth!.userId]
      );
      if (!user || !(await verifyPassword(user.password_hash, currentPassword))) {
        res.status(400).json({
          error: {
            code: 'INVALID_CURRENT_PASSWORD',
            message: 'Mật khẩu hiện tại không chính xác.',
          },
        });
        return;
      }

      const nowIso = new Date().toISOString();
      const newHash = await hashPassword(newPassword, config.isTest);

      await db.transaction(async (tx) => {
        await tx.execute(
          'UPDATE users SET password_hash = $1, updated_at = $2 WHERE id = $3',
          [newHash, nowIso, req.auth!.userId]
        );
        await tx.execute(
          `UPDATE sessions
           SET revoked_at = $1
           WHERE user_id = $2 AND id <> $3 AND revoked_at IS NULL`,
          [nowIso, req.auth!.userId, req.auth!.sessionId]
        );
      });

      res.json({
        message: 'Đổi mật khẩu thành công. Các phiên đăng nhập khác đã được thu hồi.',
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
