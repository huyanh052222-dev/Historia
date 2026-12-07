import fs from 'node:fs/promises';
import path from 'node:path';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  createTestContext,
  createTinyJpegBuffer,
  createTinyPngBuffer,
  createTinyWebpBuffer,
  registerVerifyAndLogin,
  type TestContext,
} from './helpers/testApp.js';

describe('7 & 8. SQL Injection, XSS/Input Validation, Payload Limits & Avatar Upload Security', () => {
  let ctx: TestContext;

  beforeEach(async () => {
    ctx = await createTestContext();
  });

  afterEach(async () => {
    await ctx.cleanup();
  });

  it('prevents SQL injection in login, notes, timeline filters, and source queries without bypassing auth or corrupting tables', async () => {
    const { app, db } = ctx.instance;

    const user = await registerVerifyAndLogin(app, {
      username: 'sqli_victim',
      email: 'sqli@example.com',
      password: 'VictimPassword!2026',
    });

    const sqliPayloads = [
      "' OR 1=1 --",
      "sqli@example.com' --",
      "'; DROP TABLE users; --",
      "' UNION SELECT id, username, email, password_hash FROM users --",
    ];

    // 1. Login SQLi attempts must never bypass authentication
    for (const payload of sqliPayloads) {
      const res = await request(app).post('/api/auth/login').send({
        identifier: payload,
        password: 'wrong-password',
      });
      expect(res.status).toBe(401);
      expect(res.body.error.code).toBe('INVALID_CREDENTIALS');
    }

    // 2. Notes SQLi attempts store harmless literal strings and never drop tables
    const noteRes = await user.agent
      .post('/api/notes')
      .set('X-CSRF-Token', user.csrfToken)
      .send({
        articleId: 'art-ch-01',
        content: "Ghi chú kiểm thử: '; DROP TABLE users; -- OR 1=1",
      })
      .expect(201);
    expect(noteRes.body.note.content).toContain("DROP TABLE users");

    // 3. Sources & Timeline SQLi query parameters do not error or leak unauthorized rows
    for (const payload of sqliPayloads) {
      const srcRes = await request(app)
        .get('/api/sources')
        .query({ q: payload, category: payload, tier: payload })
        .expect(200);
      expect(Array.isArray(srcRes.body.sources)).toBe(true);
      expect(srcRes.body.sources).toHaveLength(0);

      const tlRes = await user.agent
        .get('/api/knowledge/timeline')
        .query({ periodId: payload, entityType: payload })
        .expect(200);
      expect(Array.isArray(tlRes.body.timeline)).toBe(true);
    }

    // 4. Verify `users` and `historical_sources` tables are completely intact
    const usersCount = await db.queryOne<{ cnt: number }>('SELECT COUNT(*) AS cnt FROM users');
    const sourcesCount = await db.queryOne<{ cnt: number }>(
      'SELECT COUNT(*) AS cnt FROM historical_sources'
    );
    expect(Number(usersCount!.cnt)).toBe(1);
    expect(Number(sourcesCount!.cnt)).toBe(14);
  });

  it('rejects or neutralizes XSS script payloads and enforces JSON/input size limits without leaking stack traces', async () => {
    const { app } = ctx.instance;

    const user = await registerVerifyAndLogin(app, {
      username: 'xss_tester',
      email: 'xss@example.com',
      password: 'XssPassword!2026',
    });

    // Pure script payload in note -> rejected (400 INVALID_CONTENT)
    const pureScriptNote = await user.agent
      .post('/api/notes')
      .set('X-CSRF-Token', user.csrfToken)
      .send({
        articleId: 'art-ch-01',
        content: '<script>alert(1)</script>',
      });
    expect(pureScriptNote.status).toBe(400);
    expect(pureScriptNote.body.error.code).toBe('INVALID_CONTENT');

    // Pure script payload in displayName -> rejected (400)
    const pureScriptProfile = await user.agent
      .patch('/api/users/me')
      .set('X-CSRF-Token', user.csrfToken)
      .send({ displayName: '<script>alert(1)</script>' });
    expect(pureScriptProfile.status).toBe(400);

    // Mixed text + XSS payloads in notes & profile -> neutralized cleanly
    const mixedNote = await user.agent
      .post('/api/notes')
      .set('X-CSRF-Token', user.csrfToken)
      .send({
        articleId: 'art-ch-01',
        content: 'Sử liệu <script>alert(1)</script><img src=x onerror=alert(2)> javascript:alert(3) hợp lệ',
      })
      .expect(201);
    expect(mixedNote.body.note.content).not.toMatch(/<script/i);
    expect(mixedNote.body.note.content).not.toMatch(/<img/i);
    expect(mixedNote.body.note.content).not.toMatch(/onerror/i);
    expect(mixedNote.body.note.content).not.toMatch(/javascript:/i);
    expect(mixedNote.body.note.content).toContain('Sử liệu');

    const mixedProfile = await user.agent
      .patch('/api/users/me')
      .set('X-CSRF-Token', user.csrfToken)
      .send({
        bio: 'Nghiên cứu <svg onload=alert(1)> lịch sử <script>evil()</script>',
      })
      .expect(200);
    expect(mixedProfile.body.user.profile.bio).not.toMatch(/<svg/i);
    expect(mixedProfile.body.user.profile.bio).not.toMatch(/<script/i);
    expect(mixedProfile.body.user.profile.bio).not.toMatch(/onload/i);

    // Oversized note (>5000 chars) -> 400 VALIDATION_ERROR
    const longNote = await user.agent
      .post('/api/notes')
      .set('X-CSRF-Token', user.csrfToken)
      .send({
        articleId: 'art-ch-01',
        content: 'A'.repeat(5001),
      });
    expect(longNote.status).toBe(400);

    // Oversized JSON body (>100kb) -> 413 PAYLOAD_TOO_LARGE
    const hugeBody = await user.agent
      .post('/api/notes')
      .set('X-CSRF-Token', user.csrfToken)
      .send({
        articleId: 'art-ch-01',
        content: 'B'.repeat(120_000),
      });
    expect(hugeBody.status).toBe(413);
    expect(hugeBody.body.error.code).toBe('PAYLOAD_TOO_LARGE');

    // Malformed JSON -> 400 INVALID_JSON with zero stack trace
    const malformedJson = await user.agent
      .post('/api/notes')
      .set('X-CSRF-Token', user.csrfToken)
      .set('Content-Type', 'application/json')
      .send('{"broken":');
    expect(malformedJson.status).toBe(400);
    expect(malformedJson.body.error.code).toBe('INVALID_JSON');
    expect(JSON.stringify(malformedJson.body)).not.toContain('SyntaxError');
    expect(JSON.stringify(malformedJson.body)).not.toContain('at ');
  });

  it('validates avatar uploads via magic bytes, uses random UUID filenames (blocking traversal), sets safe static headers, and rejects spoofed/SVG/oversized files', async () => {
    const { app, config } = ctx.instance;

    const user = await registerVerifyAndLogin(app, {
      username: 'upload_tester',
      email: 'upload@example.com',
      password: 'UploadPassword!2026',
    });

    // 1. Valid tiny PNG with path traversal originalname -> succeeds under UUID filename
    const pngRes = await user.agent
      .patch('/api/users/me/avatar')
      .set('X-CSRF-Token', user.csrfToken)
      .attach('avatar', createTinyPngBuffer(), {
        filename: '../../evil.png',
        contentType: 'image/png',
      })
      .expect(200);

    const avatarUrl = pngRes.body.avatar.avatarUrl as string;
    expect(avatarUrl).toMatch(
      /^\/uploads\/avatars\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.png$/i
    );
    expect(avatarUrl).not.toContain('..');
    expect(avatarUrl).not.toContain('evil');

    // Verify file exists strictly inside uploadsDir/avatars and nowhere traversed
    const savedFilename = path.basename(avatarUrl);
    const savedPath = path.join(config.uploadsDir, 'avatars', savedFilename);
    const stat = await fs.stat(savedPath);
    expect(stat.isFile()).toBe(true);

    // Verify static serving sets nosniff & CSP: default-src 'none'
    const fetchAvatar = await request(app).get(avatarUrl).expect(200);
    expect(fetchAvatar.headers['x-content-type-options']).toBe('nosniff');
    expect(fetchAvatar.headers['content-security-policy']).toBe("default-src 'none'");
    expect(fetchAvatar.headers['content-type']).toMatch(/image\/png/);

    // 2. Valid JPEG and WebP succeed
    const jpgRes = await user.agent
      .patch('/api/users/me/avatar')
      .set('X-CSRF-Token', user.csrfToken)
      .attach('avatar', createTinyJpegBuffer(), {
        filename: 'portrait.jpg',
        contentType: 'image/jpeg',
      })
      .expect(200);
    expect(jpgRes.body.avatar.avatarUrl).toMatch(/\.jpg$/);

    const webpRes = await user.agent
      .patch('/api/users/me/avatar')
      .set('X-CSRF-Token', user.csrfToken)
      .attach('avatar', createTinyWebpBuffer(), {
        filename: 'portrait.webp',
        contentType: 'image/webp',
      })
      .expect(200);
    expect(webpRes.body.avatar.avatarUrl).toMatch(/\.webp$/);

    // 3. Spoofed .png containing HTML/script -> 400 INVALID_IMAGE_FILE
    const htmlSpoof = await user.agent
      .patch('/api/users/me/avatar')
      .set('X-CSRF-Token', user.csrfToken)
      .attach('avatar', Buffer.from('<html><body><script>alert(1)</script></body></html>'), {
        filename: 'fake.png',
        contentType: 'image/png',
      });
    expect(htmlSpoof.status).toBe(400);
    expect(htmlSpoof.body.error.code).toBe('INVALID_IMAGE_FILE');

    // 4. Spoofed .png containing plain text -> 400 INVALID_IMAGE_FILE
    const textSpoof = await user.agent
      .patch('/api/users/me/avatar')
      .set('X-CSRF-Token', user.csrfToken)
      .attach('avatar', Buffer.from('not really a png file at all'), {
        filename: 'text.png',
        contentType: 'image/png',
      });
    expect(textSpoof.status).toBe(400);
    expect(textSpoof.body.error.code).toBe('INVALID_IMAGE_FILE');

    // 5. SVG payload (even disguised with image/png MIME) -> 400 INVALID_IMAGE_FILE
    const svgSpoof = await user.agent
      .patch('/api/users/me/avatar')
      .set('X-CSRF-Token', user.csrfToken)
      .attach(
        'avatar',
        Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"></svg>'),
        {
          filename: 'vector.svg',
          contentType: 'image/png',
        }
      );
    expect(svgSpoof.status).toBe(400);
    expect(svgSpoof.body.error.code).toBe('INVALID_IMAGE_FILE');

    // 6. Oversized file (>2MB) even with valid PNG header -> 413 FILE_TOO_LARGE
    const oversizedPng = Buffer.concat([createTinyPngBuffer(), Buffer.alloc(2 * 1024 * 1024 + 1024)]);
    const bigRes = await user.agent
      .patch('/api/users/me/avatar')
      .set('X-CSRF-Token', user.csrfToken)
      .attach('avatar', oversizedPng, {
        filename: 'huge.png',
        contentType: 'image/png',
      });
    expect([400, 413]).toContain(bigRes.status);
    expect(bigRes.body.error.code).toBe('FILE_TOO_LARGE');
  });
});
