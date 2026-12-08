import request from 'supertest';
import { afterEach, describe, expect, it } from 'vitest';
import { hmacHex } from '../src/security/crypto.js';
import {
  createTestContext,
  getLatestOutboxMessage,
  type TestContext,
} from './helpers/testApp.js';

const OTP_SECRET = 'test-otp-secret-0123456789';

let ctx: TestContext | null = null;

async function freshCtx(
  overrides: Parameters<typeof createTestContext>[0] = {}
): Promise<TestContext & { instance: TestContext['instance']; app: TestContext['instance']['app']; db: TestContext['instance']['db'] }> {
  if (ctx) await ctx.cleanup();
  ctx = await createTestContext({ otpHashSecret: OTP_SECRET, ...overrides });
  const { instance } = ctx;
  return { ...ctx, instance, app: instance.app, db: instance.db };
}

afterEach(async () => {
  if (ctx) {
    await ctx.cleanup();
    ctx = null;
  }
});

function extractOtp(textBody: string): string {
  const match = textBody.match(/của bạn là:[\s\S]*?(\d{6})/);
  if (!match) throw new Error(`No 6-digit OTP found in outbox body:\n${textBody}`);
  return match[1];
}

async function registerUser(
  app: TestContext['instance']['app'],
  params: { username: string; email: string; password: string }
): Promise<{ userId: string; otp: string }> {
  const regRes = await request(app).post('/api/auth/register').send(params).expect(201);
  const msg = await getLatestOutboxMessage(app, params.email, 'verification');
  return { userId: regRes.body.user.id as string, otp: extractOtp(msg.textBody) };
}

describe('Email OTP (6-digit) registration & verification security', () => {
  // 1. Valid registration + no OTP leakage in the API response.
  it('registers a PENDING_VERIFICATION account and never returns the OTP in the response', async () => {
    const { instance, db } = await freshCtx();
    const regRes = await request(instance.app)
      .post('/api/auth/register')
      .send({ username: 'otp_ok', email: 'otp_ok@example.com', password: 'StrongPassword#2026' })
      .expect(201);

    expect(regRes.body.requiresEmailVerification).toBe(true);
    expect(regRes.body.verificationMethod).toBe('email-code');
    expect(regRes.body.user.emailVerified).toBe(false);

    const row = await db.queryOne<{ account_status: string; email_verified: number }>(
      'SELECT account_status, email_verified FROM users WHERE id = $1',
      [regRes.body.user.id]
    );
    expect(row!.account_status).toBe('PENDING_VERIFICATION');
    expect(Number(row!.email_verified)).toBe(0);

    // The OTP must not appear anywhere in the response body.
    const { otp } = await registerUser(instance.app, {
      username: 'otp_leak',
      email: 'otp_leak@example.com',
      password: 'StrongPassword#2026',
    });
    const leakRes = await request(instance.app)
      .post('/api/auth/register')
      .send({ username: 'otp_leak2', email: 'otp_leak2@example.com', password: 'StrongPassword#2026' })
      .expect(201);
    expect(leakRes.body).not.toHaveProperty('debugVerificationCode');
    expect(JSON.stringify(leakRes.body)).not.toContain(otp);
  });

  // 2 & 3. Duplicate email / username rejected case-insensitively.
  it('rejects duplicate email and duplicate username with 409', async () => {
    const { instance } = await freshCtx();
    await request(instance.app)
      .post('/api/auth/register')
      .send({ username: 'DupUser', email: 'Dup@Example.com', password: 'StrongPassword#2026' })
      .expect(201);

    const dupEmail = await request(instance.app)
      .post('/api/auth/register')
      .send({ username: 'other', email: 'dup@example.com', password: 'StrongPassword#2026' });
    expect(dupEmail.status).toBe(409);

    const dupUser = await request(instance.app)
      .post('/api/auth/register')
      .send({ username: 'dupuser', email: 'another@example.com', password: 'StrongPassword#2026' });
    expect(dupUser.status).toBe(409);
  });

  // 4. Valid OTP activates the account.
  it('verifies a correct OTP, marks the code used, and sets the account ACTIVE', async () => {
    const { instance, db } = await freshCtx();
    const { userId, otp } = await registerUser(instance.app, {
      username: 'otp_valid',
      email: 'otp_valid@example.com',
      password: 'StrongPassword#2026',
    });

    const res = await request(instance.app)
      .post('/api/auth/verify-otp')
      .send({ email: 'otp_valid@example.com', otp })
      .expect(200);
    expect(res.body.verified).toBe(true);

    const user = await db.queryOne<{ email_verified: number; account_status: string }>(
      'SELECT email_verified, account_status FROM users WHERE id = $1',
      [userId]
    );
    expect(Number(user!.email_verified)).toBe(1);
    expect(user!.account_status).toBe('ACTIVE');

    const token = await db.queryOne<{ used_at: string | null }>(
      'SELECT used_at FROM email_verification_tokens WHERE user_id = $1',
      [userId]
    );
    expect(token!.used_at).not.toBeNull();
  });

  // 5. Wrong OTP is rejected and leaves the account pending.
  it('rejects an incorrect OTP with INVALID_CODE and keeps the account pending', async () => {
    const { instance, db } = await freshCtx();
    const { userId, otp } = await registerUser(instance.app, {
      username: 'otp_wrong',
      email: 'otp_wrong@example.com',
      password: 'StrongPassword#2026',
    });
    const wrong = otp === '000000' ? '111111' : '000000';

    const res = await request(instance.app)
      .post('/api/auth/verify-otp')
      .send({ email: 'otp_wrong@example.com', otp: wrong });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_CODE');

    const user = await db.queryOne<{ account_status: string }>(
      'SELECT account_status FROM users WHERE id = $1',
      [userId]
    );
    expect(user!.account_status).toBe('PENDING_VERIFICATION');
  });

  // 6. Expired OTP is rejected.
  it('rejects an expired OTP with CODE_EXPIRED', async () => {
    const { instance, db } = await freshCtx();
    const { userId, otp } = await registerUser(instance.app, {
      username: 'otp_expired',
      email: 'otp_expired@example.com',
      password: 'StrongPassword#2026',
    });

    const past = new Date(Date.now() - 60_000).toISOString();
    await db.execute(
      'UPDATE email_verification_tokens SET code_expires_at = $1 WHERE user_id = $2',
      [past, userId]
    );

    const res = await request(instance.app)
      .post('/api/auth/verify-otp')
      .send({ email: 'otp_expired@example.com', otp });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('CODE_EXPIRED');
  });

  // 7. A leading-zero OTP verifies correctly (HMAC over the exact string).
  it('accepts a leading-zero OTP', async () => {
    const { instance, db } = await freshCtx();
    const { userId } = await registerUser(instance.app, {
      username: 'otp_zero',
      email: 'otp_zero@example.com',
      password: 'StrongPassword#2026',
    });

    // Force a known leading-zero code into the active token row.
    const future = new Date(Date.now() + 5 * 60_000).toISOString();
    await db.execute(
      `UPDATE email_verification_tokens
       SET code_hash = $1, code_expires_at = $2, code_attempts = 0, used_at = NULL
       WHERE user_id = $3`,
      [hmacHex('012345', OTP_SECRET), future, userId]
    );

    const res = await request(instance.app)
      .post('/api/auth/verify-otp')
      .send({ email: 'otp_zero@example.com', otp: '012345' })
      .expect(200);
    expect(res.body.verified).toBe(true);
  });

  // 8. An OTP cannot be reused after a successful verification.
  it('rejects reuse of an already-used OTP', async () => {
    const { instance } = await freshCtx();
    const { otp } = await registerUser(instance.app, {
      username: 'otp_reuse',
      email: 'otp_reuse@example.com',
      password: 'StrongPassword#2026',
    });

    await request(instance.app)
      .post('/api/auth/verify-otp')
      .send({ email: 'otp_reuse@example.com', otp })
      .expect(200);

    const reuse = await request(instance.app)
      .post('/api/auth/verify-otp')
      .send({ email: 'otp_reuse@example.com', otp });
    expect(reuse.status).toBe(400);
    expect(reuse.body.error.code).toBe('INVALID_CODE');
  });

  // 9. Exceeding the wrong-attempt limit invalidates the OTP.
  it('invalidates the OTP after too many wrong attempts', async () => {
    const { instance, db } = await freshCtx({ emailCodeMaxAttempts: 5 });
    const { userId, otp } = await registerUser(instance.app, {
      username: 'otp_attempts',
      email: 'otp_attempts@example.com',
      password: 'StrongPassword#2026',
    });
    const wrong = otp === '000000' ? '111111' : '000000';

    for (let i = 0; i < 5; i += 1) {
      const r = await request(instance.app)
        .post('/api/auth/verify-otp')
        .send({ email: 'otp_attempts@example.com', otp: wrong });
      expect(r.status).toBe(400);
    }

    // Now even the correct code must fail because the OTP was invalidated.
    const attempts = await db.queryOne<{ code_attempts: number }>(
      'SELECT code_attempts FROM email_verification_tokens WHERE user_id = $1',
      [userId]
    );
    expect(Number(attempts!.code_attempts)).toBeGreaterThanOrEqual(5);

    const final = await request(instance.app)
      .post('/api/auth/verify-otp')
      .send({ email: 'otp_attempts@example.com', otp });
    expect(final.status).toBe(400);
    expect(['CODE_TOO_MANY_ATTEMPTS', 'INVALID_CODE']).toContain(final.body.error.code);
  });

  // 10 & 11. Resend issues a fresh OTP and invalidates the previous one.
  it('resend delivers a new OTP and invalidates the old one', async () => {
    const { instance, db } = await freshCtx({ emailCodeResendCooldownSeconds: 0 });
    const { userId, otp: oldOtp } = await registerUser(instance.app, {
      username: 'otp_resend',
      email: 'otp_resend@example.com',
      password: 'StrongPassword#2026',
    });

    await request(instance.app)
      .post('/api/auth/resend-otp')
      .send({ email: 'otp_resend@example.com' })
      .expect(200);

    const msg = await getLatestOutboxMessage(instance.app, 'otp_resend@example.com', 'verification');
    const newOtp = extractOtp(msg.textBody);
    expect(newOtp).not.toBe(oldOtp);

    // Old code is now used → must fail; new code must succeed.
    const oldRes = await request(instance.app)
      .post('/api/auth/verify-otp')
      .send({ email: 'otp_resend@example.com', otp: oldOtp });
    expect(oldRes.status).toBe(400);

    await request(instance.app)
      .post('/api/auth/verify-otp')
      .send({ email: 'otp_resend@example.com', otp: newOtp })
      .expect(200);

    const active = await db.queryOne<{ cnt: number }>(
      'SELECT COUNT(*) AS cnt FROM email_verification_tokens WHERE user_id = $1 AND used_at IS NULL',
      [userId]
    );
    expect(Number(active!.cnt)).toBe(0);
  });

  // 12. Repeated resends cannot flood: bounded number of issued codes.
  it('bounds the number of issued codes under repeated resends', async () => {
    const { instance, db } = await freshCtx({ emailCodeResendCooldownSeconds: 0 });
    await registerUser(instance.app, {
      username: 'otp_flood',
      email: 'otp_flood@example.com',
      password: 'StrongPassword#2026',
    });

    for (let i = 0; i < 12; i += 1) {
      await request(instance.app)
        .post('/api/auth/resend-otp')
        .send({ email: 'otp_flood@example.com' });
    }

    const count = await db.queryOne<{ cnt: number }>(
      `SELECT COUNT(*) AS cnt FROM email_verification_tokens t
       JOIN users u ON u.id = t.user_id WHERE u.email_normalized = $1`,
      ['otp_flood@example.com']
    );
    // Registration + a small bounded number of resends; never an unbounded flood.
    expect(Number(count!.cnt)).toBeLessThanOrEqual(6);
  });

  // 13. Concurrent verification of the same OTP succeeds exactly once.
  it('allows only one of two concurrent correct-OTP submissions to succeed', async () => {
    const { instance } = await freshCtx();
    const { otp } = await registerUser(instance.app, {
      username: 'otp_concurrent',
      email: 'otp_concurrent@example.com',
      password: 'StrongPassword#2026',
    });

    const results = await Promise.all([
      request(instance.app)
        .post('/api/auth/verify-otp')
        .send({ email: 'otp_concurrent@example.com', otp }),
      request(instance.app)
        .post('/api/auth/verify-otp')
        .send({ email: 'otp_concurrent@example.com', otp }),
    ]);

    const successes = results.filter((r) => r.status === 200 && r.body.verified === true);
    expect(successes.length).toBe(1);
  });

  // 14. Login is blocked before verification.
  it('blocks login while the account is PENDING_VERIFICATION', async () => {
    const { instance } = await freshCtx();
    await registerUser(instance.app, {
      username: 'otp_login_pending',
      email: 'otp_login_pending@example.com',
      password: 'StrongPassword#2026',
    });

    const res = await request(instance.app)
      .post('/api/auth/login')
      .send({ identifier: 'otp_login_pending@example.com', password: 'StrongPassword#2026' });
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('EMAIL_NOT_VERIFIED');
  });

  // 15. Login succeeds after OTP verification.
  it('allows login after the OTP is verified', async () => {
    const { instance } = await freshCtx();
    const { otp } = await registerUser(instance.app, {
      username: 'otp_login_ok',
      email: 'otp_login_ok@example.com',
      password: 'StrongPassword#2026',
    });

    await request(instance.app)
      .post('/api/auth/verify-otp')
      .send({ email: 'otp_login_ok@example.com', otp })
      .expect(200);

    const login = await request(instance.app)
      .post('/api/auth/login')
      .send({ identifier: 'otp_login_ok@example.com', password: 'StrongPassword#2026' })
      .expect(200);
    expect(login.body.user.emailVerified).toBe(true);
  });
});
