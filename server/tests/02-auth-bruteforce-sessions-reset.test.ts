import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { sha256Hex } from '../src/security/crypto.js';
import {
  createTestContext,
  extractTokenFromUrl,
  getLatestOutboxMessage,
  registerVerifyAndLogin,
  type TestContext,
} from './helpers/testApp.js';

describe('3. Authentication, Brute-Force Protection, Session Revocation & Password Reset', () => {
  let ctx: TestContext;

  beforeEach(async () => {
    ctx = await createTestContext();
  });

  afterEach(async () => {
    await ctx.cleanup();
  });

  it('blocks login for unverified email and gives non-enumerating errors for wrong passwords vs unknown users', async () => {
    const { app } = ctx.instance;

    await request(app)
      .post('/api/auth/register')
      .send({
        username: 'unverified_scholar',
        email: 'unverified@example.com',
        password: 'ValidPassword!2026',
      })
      .expect(201);

    // Wrong password for existing unverified user -> same 401 INVALID_CREDENTIALS as unknown user
    const wrongPwdRes = await request(app).post('/api/auth/login').send({
      identifier: 'unverified@example.com',
      password: 'WrongPassword!2026',
    });
    const unknownUserRes = await request(app).post('/api/auth/login').send({
      identifier: 'nobody@example.com',
      password: 'WrongPassword!2026',
    });

    expect(wrongPwdRes.status).toBe(401);
    expect(unknownUserRes.status).toBe(401);
    expect(wrongPwdRes.body.error.code).toBe('INVALID_CREDENTIALS');
    expect(unknownUserRes.body.error.code).toBe('INVALID_CREDENTIALS');
    expect(wrongPwdRes.body.error.message).toBe(unknownUserRes.body.error.message);

    // Correct password for unverified email -> 403 EMAIL_NOT_VERIFIED, no session cookie issued
    const unverifiedRes = await request(app).post('/api/auth/login').send({
      identifier: 'unverified@example.com',
      password: 'ValidPassword!2026',
    });
    expect(unverifiedRes.status).toBe(403);
    expect(unverifiedRes.body.error.code).toBe('EMAIL_NOT_VERIFIED');
    const cookies = unverifiedRes.headers['set-cookie'] ?? [];
    expect(JSON.stringify(cookies)).not.toContain('vhl_session=');
  });

  it('triggers account lockout (429 ACCOUNT_LOCKED) after repeated failed login attempts', async () => {
    const { app } = ctx.instance;

    await registerVerifyAndLogin(app, {
      username: 'lockout_target',
      email: 'lockout@example.com',
      password: 'CorrectPassword!2026',
    });

    // 4 failed attempts return 401, 5th triggers 429 ACCOUNT_LOCKED
    for (let i = 1; i <= 4; i += 1) {
      const failRes = await request(app).post('/api/auth/login').send({
        identifier: 'lockout@example.com',
        password: `WrongPass!${i}000`,
      });
      expect(failRes.status).toBe(401);
      expect(failRes.body.error.code).toBe('INVALID_CREDENTIALS');
    }

    const fifthRes = await request(app).post('/api/auth/login').send({
      identifier: 'lockout@example.com',
      password: 'WrongPass!5000',
    });
    expect(fifthRes.status).toBe(429);
    expect(fifthRes.body.error.code).toBe('ACCOUNT_LOCKED');

    // Even with the correct password while locked, login MUST be rejected with 429
    const duringLockRes = await request(app).post('/api/auth/login').send({
      identifier: 'lockout@example.com',
      password: 'CorrectPassword!2026',
    });
    expect(duringLockRes.status).toBe(429);
    expect(duringLockRes.body.error.code).toBe('ACCOUNT_LOCKED');
  });

  it('enforces express-rate-limit (429 RATE_LIMITED) on repeated auth endpoint calls', async () => {
    const strictCtx = await createTestContext({
      rateLimits: {
        authWindowMs: 60_000,
        authMax: 4,
        resendWindowMs: 60_000,
        resendMax: 3,
        apiWindowMs: 60_000,
        apiMax: 100,
      },
    });

    try {
      const { app } = strictCtx.instance;
      for (let i = 0; i < 4; i += 1) {
        const res = await request(app).post('/api/auth/login').send({
          identifier: `ghost${i}@example.com`,
          password: 'AnyPassword!123',
        });
        expect(res.status).toBe(401);
      }
      const blocked = await request(app).post('/api/auth/login').send({
        identifier: 'ghost99@example.com',
        password: 'AnyPassword!123',
      });
      expect(blocked.status).toBe(429);
      expect(blocked.body.error.code).toBe('RATE_LIMITED');
    } finally {
      await strictCtx.cleanup();
    }
  });

  it('sets HttpOnly SameSite=Lax session cookie, stores only session_token_hash in DB, and revokes session on logout', async () => {
    const { app, db } = ctx.instance;

    // Register & verify
    await request(app)
      .post('/api/auth/register')
      .send({
        username: 'session_user',
        email: 'session@example.com',
        password: 'StrongPassword!2026',
      })
      .expect(201);

    const outboxMsg = await getLatestOutboxMessage(app, 'session@example.com', 'verification');
    const rawVerifyToken = extractTokenFromUrl(outboxMsg.actionUrl);
    await request(app).post('/api/auth/verify-email').send({ token: rawVerifyToken }).expect(200);

    // Login and capture raw Set-Cookie headers
    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({
        identifier: 'session_user',
        password: 'StrongPassword!2026',
      })
      .expect(200);

    const setCookies = (loginRes.headers['set-cookie'] ?? []) as unknown as string[];
    const sessionCookieHeader = setCookies.find((c) => c.startsWith('vhl_session='));
    const csrfCookieHeader = setCookies.find((c) => c.startsWith('vhl_csrf='));

    expect(sessionCookieHeader).toBeDefined();
    expect(sessionCookieHeader!).toMatch(/HttpOnly/i);
    expect(sessionCookieHeader!).toMatch(/SameSite=Lax/i);
    expect(csrfCookieHeader).toBeDefined();

    const rawSessionCookie = sessionCookieHeader!.split(';')[0];
    const rawSessionToken = rawSessionCookie.slice('vhl_session='.length);
    const rawCsrfCookie = csrfCookieHeader!.split(';')[0];
    const csrfToken = loginRes.body.csrfToken as string;

    // DB stores ONLY SHA-256 hash of session token
    const sessionRow = await db.queryOne<{ id: string; session_token_hash: string; revoked_at: string | null }>(
      'SELECT id, session_token_hash, revoked_at FROM sessions WHERE session_token_hash = $1',
      [sha256Hex(rawSessionToken)]
    );
    expect(sessionRow).not.toBeNull();
    expect(sessionRow!.session_token_hash).not.toBe(rawSessionToken);
    expect(sessionRow!.revoked_at).toBeNull();

    // Cookie works before logout
    await request(app)
      .get('/api/users/me')
      .set('Cookie', [rawSessionCookie, rawCsrfCookie])
      .expect(200);

    // Logout revokes session in DB
    await request(app)
      .post('/api/auth/logout')
      .set('Cookie', [rawSessionCookie, rawCsrfCookie])
      .set('X-CSRF-Token', csrfToken)
      .expect(200);

    const revokedRow = await db.queryOne<{ revoked_at: string | null }>(
      'SELECT revoked_at FROM sessions WHERE id = $1',
      [sessionRow!.id]
    );
    expect(revokedRow!.revoked_at).not.toBeNull();

    // Replaying the old session cookie MUST fail with 401
    await request(app)
      .get('/api/users/me')
      .set('Cookie', [rawSessionCookie, rawCsrfCookie])
      .expect(401);
  });

  it('enforces forgot-password non-enumeration, token_hash storage, single-use, expiry, and revokes all sessions on reset', async () => {
    const { app, db } = ctx.instance;

    const user = await registerVerifyAndLogin(app, {
      username: 'reset_scholar',
      email: 'reset@example.com',
      password: 'OldPassword!2026',
    });

    // Non-enumerating forgot-password responses
    const existingForgot = await request(app)
      .post('/api/auth/forgot-password')
      .send({ email: 'reset@example.com' })
      .expect(200);

    const unknownForgot = await request(app)
      .post('/api/auth/forgot-password')
      .send({ email: 'unknown@example.com' })
      .expect(200);

    expect(existingForgot.body.message).toBe(unknownForgot.body.message);

    const resetMsg = await getLatestOutboxMessage(app, 'reset@example.com', 'password_reset');
    const rawResetToken = extractTokenFromUrl(resetMsg.actionUrl);

    // DB stores only SHA-256 token_hash
    const resetRow = await db.queryOne<{ id: string; token_hash: string }>(
      'SELECT id, token_hash FROM password_reset_tokens WHERE user_id = $1',
      [user.userId]
    );
    expect(resetRow).not.toBeNull();
    expect(resetRow!.token_hash).toBe(sha256Hex(rawResetToken));
    expect(resetRow!.token_hash).not.toBe(rawResetToken);

    // Test expired reset token first
    await db.execute('UPDATE password_reset_tokens SET expires_at = $1 WHERE id = $2', [
      new Date(Date.now() - 60_000).toISOString(),
      resetRow!.id,
    ]);
    const expiredRes = await request(app).post('/api/auth/reset-password').send({
      token: rawResetToken,
      newPassword: 'NewPassword!2026',
    });
    expect(expiredRes.status).toBe(400);
    expect(expiredRes.body.error.code).toBe('TOKEN_EXPIRED');

    // Restore future expiry and perform valid reset
    await db.execute('UPDATE password_reset_tokens SET expires_at = $1 WHERE id = $2', [
      new Date(Date.now() + 600_000).toISOString(),
      resetRow!.id,
    ]);
    await request(app)
      .post('/api/auth/reset-password')
      .send({
        token: rawResetToken,
        newPassword: 'NewPassword!2026',
      })
      .expect(200);

    // Single-use check: reusing reset token MUST fail (400 TOKEN_USED)
    const reuseRes = await request(app).post('/api/auth/reset-password').send({
      token: rawResetToken,
      newPassword: 'AnotherPassword!2026',
    });
    expect(reuseRes.status).toBe(400);
    expect(reuseRes.body.error.code).toBe('TOKEN_USED');

    // Existing session BEFORE reset MUST now be revoked (401)
    await user.agent.get('/api/users/me').expect(401);

    // Old password fails, new password succeeds
    await request(app)
      .post('/api/auth/login')
      .send({ identifier: 'reset@example.com', password: 'OldPassword!2026' })
      .expect(401);

    await request(app)
      .post('/api/auth/login')
      .send({ identifier: 'reset@example.com', password: 'NewPassword!2026' })
      .expect(200);
  });

  it('supports listing/revoking individual sessions, logout-all, and change-password revoking other sessions', async () => {
    const { app } = ctx.instance;

    const user = await registerVerifyAndLogin(app, {
      username: 'multisession_user',
      email: 'multisession@example.com',
      password: 'InitialPassword!2026',
    });

    // Open a second independent session (device 2)
    const device2 = request.agent(app);
    const csrf2Res = await device2.get('/api/auth/csrf').expect(200);
    const login2Res = await device2
      .post('/api/auth/login')
      .set('X-CSRF-Token', csrf2Res.body.csrfToken)
      .set('User-Agent', 'SecondDevice/1.0')
      .send({ identifier: 'multisession@example.com', password: 'InitialPassword!2026' })
      .expect(200);
    const csrf2 = (login2Res.body.csrfToken as string) || (csrf2Res.body.csrfToken as string);

    // List sessions from device 1 -> should see 2 active sessions
    const sessionsRes = await user.agent.get('/api/auth/sessions').expect(200);
    expect(sessionsRes.body.sessions).toHaveLength(2);
    const otherSession = (sessionsRes.body.sessions as Array<{ id: string; isCurrent: boolean }>).find(
      (s) => !s.isCurrent
    );
    expect(otherSession).toBeDefined();

    // Revoke device 2 from device 1
    await user.agent
      .delete(`/api/auth/sessions/${otherSession!.id}`)
      .set('X-CSRF-Token', user.csrfToken)
      .expect(200);

    // Device 2 is now unauthorized, device 1 still works
    await device2.get('/api/users/me').expect(401);
    await user.agent.get('/api/users/me').expect(200);

    // Log in device 3, then test change-password revokes device 3 while keeping device 1 active
    const device3 = request.agent(app);
    const csrf3Res = await device3.get('/api/auth/csrf').expect(200);
    await device3
      .post('/api/auth/login')
      .set('X-CSRF-Token', csrf3Res.body.csrfToken)
      .send({ identifier: 'multisession@example.com', password: 'InitialPassword!2026' })
      .expect(200);

    // Wrong current password rejected
    await user.agent
      .post('/api/auth/change-password')
      .set('X-CSRF-Token', user.csrfToken)
      .send({ currentPassword: 'WrongPassword!2026', newPassword: 'ChangedPassword!2026' })
      .expect(400);

    // Weak new password rejected
    await user.agent
      .post('/api/auth/change-password')
      .set('X-CSRF-Token', user.csrfToken)
      .send({ currentPassword: 'InitialPassword!2026', newPassword: 'weak' })
      .expect(400);

    // Valid change-password succeeds and revokes device 3
    await user.agent
      .post('/api/auth/change-password')
      .set('X-CSRF-Token', user.csrfToken)
      .send({ currentPassword: 'InitialPassword!2026', newPassword: 'ChangedPassword!2026' })
      .expect(200);

    await device3.get('/api/users/me').expect(401);
    await user.agent.get('/api/users/me').expect(200);

    // logout-all revokes device 1 as well
    await user.agent
      .post('/api/auth/logout-all')
      .set('X-CSRF-Token', user.csrfToken)
      .expect(200);
    await user.agent.get('/api/users/me').expect(401);
    expect(csrf2.length).toBeGreaterThan(0);
  });
});
