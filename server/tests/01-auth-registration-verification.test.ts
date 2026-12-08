import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { sha256Hex } from '../src/security/crypto.js';
import {
  createTestContext,
  extractTokenFromUrl,
  getLatestOutboxMessage,
  type TestContext,
} from './helpers/testApp.js';

describe('1 & 2. Registration, Password Policy & Email Verification Security', () => {
  let ctx: TestContext;

  beforeEach(async () => {
    ctx = await createTestContext();
  });

  afterEach(async () => {
    await ctx.cleanup();
  });

  it('rejects weak passwords, invalid emails, and invalid usernames', async () => {
    const { app } = ctx.instance;

    const weakPasswords = [
      'Short1!', // too short (<10)
      'alllowercase1!', // missing uppercase
      'ALLUPPERCASE1!', // missing lowercase
      'NoDigitsHere!!', // missing digit
      'NoSpecialChar123', // missing special char
    ];

    for (const password of weakPasswords) {
      const res = await request(app).post('/api/auth/register').send({
        username: 'scholar_weak',
        email: 'weak@example.com',
        password,
      });
      expect(res.status).toBe(400);
      expect(res.body.error).toBeDefined();
    }

    const badEmailRes = await request(app).post('/api/auth/register').send({
      username: 'scholar_email',
      email: 'not-an-email',
      password: 'ValidPassword!123',
    });
    expect(badEmailRes.status).toBe(400);

    const badUsernameRes = await request(app).post('/api/auth/register').send({
      username: 'bad user!@#',
      email: 'valid@example.com',
      password: 'ValidPassword!123',
    });
    expect(badUsernameRes.status).toBe(400);
  });

  it('stores Argon2id password hash (never plaintext), sets email_verified=false, and rejects duplicate email/username case-insensitively', async () => {
    const { app, db } = ctx.instance;
    const rawPassword = 'VietNamHistory!2026';

    const regRes = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'NgoSiLien',
        email: 'NgoSiLien@Example.com',
        password: rawPassword,
        displayName: 'Ngô Sĩ Liên',
      })
      .expect(201);

    expect(regRes.body.requiresEmailVerification).toBe(true);
    expect(regRes.body.user.emailVerified).toBe(false);
    expect(regRes.body.user).not.toHaveProperty('password');
    expect(regRes.body.user).not.toHaveProperty('passwordHash');

    // Verify DB row directly
    const userRow = await db.queryOne<{
      password_hash: string;
      email_verified: number;
    }>('SELECT password_hash, email_verified FROM users WHERE id = $1', [regRes.body.user.id]);

    expect(userRow).not.toBeNull();
    expect(userRow!.password_hash).not.toBe(rawPassword);
    expect(userRow!.password_hash).not.toContain(rawPassword);
    expect(userRow!.password_hash.startsWith('$argon2id$')).toBe(true);
    expect(Number(userRow!.email_verified)).toBe(0);

    // Duplicate email (different casing) -> 409
    const dupEmailRes = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'other_user',
        email: 'ngosilien@example.com',
        password: rawPassword,
      });
    expect(dupEmailRes.status).toBe(409);

    // Duplicate username (different casing) -> 409
    const dupUserRes = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'ngosilien',
        email: 'other@example.com',
        password: rawPassword,
      });
    expect(dupUserRes.status).toBe(409);
  });

  it('stores only SHA-256 token_hash in email_verification_tokens, activates account once, and rejects reused/expired/invalid tokens', async () => {
    const { app, db } = ctx.instance;

    const regRes = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'verify_tester',
        email: 'verify@example.com',
        password: 'StrongPassword#2026',
      })
      .expect(201);

    const userId = regRes.body.user.id as string;
    const outboxMsg = await getLatestOutboxMessage(app, 'verify@example.com', 'verification');
    const rawToken = extractTokenFromUrl(outboxMsg.actionUrl);

    // DB stores ONLY token_hash (SHA-256), never rawToken
    const tokenRow = await db.queryOne<{
      id: string;
      token_hash: string;
      used_at: string | null;
      expires_at: string;
    }>('SELECT id, token_hash, used_at, expires_at FROM email_verification_tokens WHERE user_id = $1', [
      userId,
    ]);

    expect(tokenRow).not.toBeNull();
    expect(tokenRow!.token_hash).not.toBe(rawToken);
    expect(tokenRow!.token_hash).toBe(sha256Hex(rawToken));
    expect(tokenRow!.used_at).toBeNull();

    // Invalid forged token fails (400)
    const invalidRes = await request(app)
      .post('/api/auth/verify-email')
      .send({ token: 'a'.repeat(64) });
    expect(invalidRes.status).toBe(400);
    expect(invalidRes.body.error.code).toBe('INVALID_TOKEN');

    // Valid token activates account
    const verifyRes = await request(app)
      .post('/api/auth/verify-email')
      .send({ token: rawToken })
      .expect(200);
    expect(verifyRes.body.verified).toBe(true);

    const verifiedUser = await db.queryOne<{ email_verified: number }>(
      'SELECT email_verified FROM users WHERE id = $1',
      [userId]
    );
    expect(Number(verifiedUser!.email_verified)).toBe(1);

    // Reusing an already-used token MUST fail (400 TOKEN_USED)
    const reuseRes = await request(app)
      .post('/api/auth/verify-email')
      .send({ token: rawToken });
    expect(reuseRes.status).toBe(400);
    expect(reuseRes.body.error.code).toBe('TOKEN_USED');
  });

  it('rejects expired email verification tokens with 400 TOKEN_EXPIRED', async () => {
    const { app, db } = ctx.instance;

    const regRes = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'expired_user',
        email: 'expired@example.com',
        password: 'StrongPassword#2026',
      })
      .expect(201);

    const userId = regRes.body.user.id as string;
    const outboxMsg = await getLatestOutboxMessage(app, 'expired@example.com', 'verification');
    const rawToken = extractTokenFromUrl(outboxMsg.actionUrl);

    // Backdate token expires_at into the past
    const pastIso = new Date(Date.now() - 60_000).toISOString();
    await db.execute(
      'UPDATE email_verification_tokens SET expires_at = $1 WHERE user_id = $2',
      [pastIso, userId]
    );

    const res = await request(app)
      .post('/api/auth/verify-email')
      .send({ token: rawToken });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('TOKEN_EXPIRED');

    // Account must still be unverified
    const userRow = await db.queryOne<{ email_verified: number }>(
      'SELECT email_verified FROM users WHERE id = $1',
      [userId]
    );
    expect(Number(userRow!.email_verified)).toBe(0);
  });

  it('enforces resend-verification rate limits WITHOUT enumerating existing vs non-existent accounts', async () => {
    const { app } = ctx.instance;

    await request(app)
      .post('/api/auth/register')
      .send({
        username: 'resend_user',
        email: 'existing-unverified@example.com',
        password: 'StrongPassword#2026',
      })
      .expect(201);

    const existingEmail = 'existing-unverified@example.com';
    const nonexistentEmail = 'does-not-exist@example.com';

    // Requests 1..3 should succeed identically (200 + identical message) for BOTH existing and non-existent emails
    // Request 4 should hit 429 RATE_LIMITED identically for BOTH existing and non-existent emails
    for (let attempt = 1; attempt <= 4; attempt += 1) {
      const existingRes = await request(app)
        .post('/api/auth/resend-verification')
        .send({ email: existingEmail });

      const nonexistentRes = await request(app)
        .post('/api/auth/resend-verification')
        .send({ email: nonexistentEmail });

      // Status codes MUST match on every attempt (no enumeration oracle!)
      expect(existingRes.status).toBe(nonexistentRes.status);

      if (attempt <= 3) {
        expect(existingRes.status).toBe(200);
        expect(existingRes.body.message).toBe(nonexistentRes.body.message);
      } else {
        expect(existingRes.status).toBe(429);
        expect(existingRes.body.error.code).toBe('RATE_LIMITED');
        expect(nonexistentRes.body.error.code).toBe('RATE_LIMITED');
      }
    }
  });

  it('does NOT mount /api/dev/outbox and does NOT persist raw tokens in email_outbox_logs in production mode', async () => {
    const prodCtx = await createTestContext({
      nodeEnv: 'production',
      otpHashSecret: 'test-prod-otp-secret-0123456789',
    });
    try {
      const { app, db } = prodCtx.instance;

      // /api/dev/outbox must return 404 in production
      const devRes = await request(app).get('/api/dev/outbox');
      expect(devRes.status).toBe(404);

      // Register a user in production mode
      await request(app)
        .post('/api/auth/register')
        .send({
          username: 'prod_scholar',
          email: 'prod@example.com',
          password: 'StrongPassword#2026',
        })
        .expect(201);

      // Verify email_outbox_logs in production does NOT leak raw verification tokens
      const outboxRow = await db.queryOne<{
        text_body: string;
        html_body: string;
        action_url: string | null;
      }>('SELECT text_body, html_body, action_url FROM email_outbox_logs WHERE recipient_email = $1', [
        'prod@example.com',
      ]);

      if (outboxRow) {
        expect(outboxRow.action_url ?? '').not.toMatch(/token=[a-f0-9]{32,}/i);
        expect(outboxRow.text_body).not.toMatch(/token=[a-f0-9]{32,}/i);
        expect(outboxRow.html_body).not.toMatch(/token=[a-f0-9]{32,}/i);
      }
    } finally {
      await prodCtx.cleanup();
    }
  });
});
