import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  createTestContext,
  registerVerifyAndLogin,
  type TestContext,
} from './helpers/testApp.js';

describe('4, 5 & 6. Unauthorized Access, IDOR Cross-Account Isolation & CSRF Protection', () => {
  let ctx: TestContext;

  beforeEach(async () => {
    ctx = await createTestContext();
  });

  afterEach(async () => {
    await ctx.cleanup();
  });

  it('returns 401 UNAUTHORIZED on ALL private user, session, knowledge, reading, and notes endpoints without a valid session cookie', async () => {
    const { app } = ctx.instance;

    const privateEndpoints: Array<{ method: 'get' | 'post' | 'patch' | 'delete'; path: string; body?: Record<string, unknown> }> = [
      { method: 'get', path: '/api/users/me' },
      { method: 'patch', path: '/api/users/me', body: { displayName: 'Anon' } },
      { method: 'patch', path: '/api/users/me/preferences', body: { themeMode: 'dark' } },
      { method: 'patch', path: '/api/users/me/avatar', body: { presetAvatarId: 'bronze-drum' } },
      { method: 'get', path: '/api/auth/sessions' },
      { method: 'delete', path: '/api/auth/sessions/00000000-0000-0000-0000-000000000000' },
      { method: 'post', path: '/api/auth/logout' },
      { method: 'post', path: '/api/auth/logout-all' },
      { method: 'post', path: '/api/auth/change-password', body: { currentPassword: 'x', newPassword: 'NewPassword!123' } },
      { method: 'get', path: '/api/knowledge/progress' },
      { method: 'get', path: '/api/knowledge/statistics' },
      { method: 'get', path: '/api/knowledge/timeline' },
      { method: 'post', path: '/api/knowledge/discover', body: { entityType: 'figure', entityId: 'fig-hung-vuong' } },
      { method: 'get', path: '/api/reading/history' },
      { method: 'post', path: '/api/reading/progress', body: { articleId: 'art-ch-01', readingStatus: 'exploring' } },
      { method: 'get', path: '/api/reading/bookmarks' },
      { method: 'post', path: '/api/reading/bookmarks', body: { articleId: 'art-ch-01' } },
      { method: 'delete', path: '/api/reading/bookmarks/art-ch-01' },
      { method: 'get', path: '/api/reading/favorites' },
      { method: 'post', path: '/api/reading/favorites', body: { articleId: 'art-ch-01' } },
      { method: 'delete', path: '/api/reading/favorites/art-ch-01' },
      { method: 'get', path: '/api/notes' },
      { method: 'post', path: '/api/notes', body: { articleId: 'art-ch-01', content: 'Unauthorized note' } },
      { method: 'patch', path: '/api/notes/00000000-0000-0000-0000-000000000000', body: { content: 'Tamper' } },
      { method: 'delete', path: '/api/notes/00000000-0000-0000-0000-000000000000' },
    ];

    for (const ep of privateEndpoints) {
      const req = request(app)[ep.method](ep.path);
      if (ep.body) {
        req.send(ep.body);
      }
      const res = await req;
      expect(res.status, `${ep.method.toUpperCase()} ${ep.path} must return 401`).toBe(401);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    }
  });

  it('prevents IDOR cross-account access: User B cannot read, update, or delete User A data even when forging user_id', async () => {
    const { app } = ctx.instance;

    const userA = await registerVerifyAndLogin(app, {
      username: 'researcher_a',
      email: 'usera@example.com',
      password: 'PasswordA!2026',
      displayName: 'Nghiên cứu viên A',
    });

    const userB = await registerVerifyAndLogin(app, {
      username: 'researcher_b',
      email: 'userb@example.com',
      password: 'PasswordB!2026',
      displayName: 'Nghiên cứu viên B',
    });

    // User A creates private note, bookmark, favorite, reading progress, discovered entity, profile bio
    await userA.agent
      .patch('/api/users/me')
      .set('X-CSRF-Token', userA.csrfToken)
      .send({ bio: 'Tài liệu nghiên cứu mật của A', researchFocus: 'Triều Lý - Trần' })
      .expect(200);

    const noteRes = await userA.agent
      .post('/api/notes')
      .set('X-CSRF-Token', userA.csrfToken)
      .send({
        articleId: 'art-ch-01',
        sectionKey: 'analysis',
        content: 'Ghi chú riêng tư chỉ dành cho User A',
      })
      .expect(201);
    const userANoteId = noteRes.body.note.id as string;

    await userA.agent
      .post('/api/reading/bookmarks')
      .set('X-CSRF-Token', userA.csrfToken)
      .send({ articleId: 'art-ch-01' })
      .expect(201);

    await userA.agent
      .post('/api/reading/favorites')
      .set('X-CSRF-Token', userA.csrfToken)
      .send({ articleId: 'art-ch-02' })
      .expect(201);

    await userA.agent
      .post('/api/reading/progress')
      .set('X-CSRF-Token', userA.csrfToken)
      .send({ articleId: 'art-ch-01', readingStatus: 'completed', readingPosition: 100 })
      .expect(200);

    await userA.agent
      .post('/api/knowledge/discover')
      .set('X-CSRF-Token', userA.csrfToken)
      .send({ entityType: 'figure', entityId: 'fig-hung-vuong' })
      .expect(200);

    const sessionsARes = await userA.agent.get('/api/auth/sessions').expect(200);
    const userASessionId = sessionsARes.body.sessions[0].id as string;

    // 1. User B CANNOT read User A's notes (even with forged query params)
    const bNotesRes = await userB.agent
      .get(`/api/notes?userId=${userA.userId}&user_id=${userA.userId}`)
      .expect(200);
    expect(bNotesRes.body.notes).toEqual([]);

    // 2. User B CANNOT update or delete User A's note (even with forged user_id in body)
    const bPatchNote = await userB.agent
      .patch(`/api/notes/${userANoteId}`)
      .set('X-CSRF-Token', userB.csrfToken)
      .send({ content: 'B ghi đè ghi chú của A', user_id: userA.userId, userId: userA.userId });
    expect(bPatchNote.status).toBe(404);

    const bDeleteNote = await userB.agent
      .delete(`/api/notes/${userANoteId}`)
      .set('X-CSRF-Token', userB.csrfToken);
    expect(bDeleteNote.status).toBe(404);

    // 3. User B CANNOT see or delete User A's bookmarks, favorites, reading progress, or knowledge stats
    const bProgressRes = await userB.agent
      .get(`/api/knowledge/progress?user_id=${userA.userId}`)
      .expect(200);
    expect(bProgressRes.body.progress).toEqual([]);
    expect(bProgressRes.body.bookmarks).toEqual([]);
    expect(bProgressRes.body.favorites).toEqual([]);
    expect(bProgressRes.body.discoveredEntities).toEqual([]);

    // User B deleting art-ch-01 bookmark must NOT delete User A's bookmark
    await userB.agent
      .delete('/api/reading/bookmarks/art-ch-01')
      .set('X-CSRF-Token', userB.csrfToken)
      .expect(200);

    // User B writing progress with forged user_id must ONLY write to User B, never touch User A
    await userB.agent
      .post('/api/reading/progress')
      .set('X-CSRF-Token', userB.csrfToken)
      .send({
        articleId: 'art-ch-01',
        readingStatus: 'unread',
        readingPosition: 0,
        user_id: userA.userId,
        userId: userA.userId,
      })
      .expect(200);

    // 4. User B CANNOT read or revoke User A's session
    const bSessionsRes = await userB.agent.get('/api/auth/sessions').expect(200);
    const bSessionIds = (bSessionsRes.body.sessions as Array<{ id: string }>).map((s) => s.id);
    expect(bSessionIds).not.toContain(userASessionId);

    const bRevokeA = await userB.agent
      .delete(`/api/auth/sessions/${userASessionId}`)
      .set('X-CSRF-Token', userB.csrfToken);
    expect(bRevokeA.status).toBe(404);

    // 5. User B CANNOT mutate User A's profile by forging user_id / id
    await userB.agent
      .patch('/api/users/me')
      .set('X-CSRF-Token', userB.csrfToken)
      .send({
        displayName: 'B Forged Profile',
        bio: 'Hacked by B',
        user_id: userA.userId,
        userId: userA.userId,
        id: userA.userId,
      })
      .expect(200);

    // Verify User A's session, profile, note, bookmark, and progress are 100% untouched!
    const verifyAMe = await userA.agent.get('/api/users/me').expect(200);
    expect(verifyAMe.body.user.profile.displayName).toBe('Nghiên cứu viên A');
    expect(verifyAMe.body.user.profile.bio).toBe('Tài liệu nghiên cứu mật của A');

    const verifyANotes = await userA.agent.get('/api/notes').expect(200);
    expect(verifyANotes.body.notes).toHaveLength(1);
    expect(verifyANotes.body.notes[0].content).toBe('Ghi chú riêng tư chỉ dành cho User A');

    const verifyAProgress = await userA.agent.get('/api/knowledge/progress').expect(200);
    expect(verifyAProgress.body.bookmarks).toContain('art-ch-01');
    expect(verifyAProgress.body.progress[0].readingStatus).toBe('completed');
  });

  it('rejects state-changing authenticated requests missing or mismatching X-CSRF-Token with 403 CSRF_INVALID', async () => {
    const { app } = ctx.instance;

    const user = await registerVerifyAndLogin(app, {
      username: 'csrf_tester',
      email: 'csrf@example.com',
      password: 'CsrfPassword!2026',
    });

    // Missing X-CSRF-Token header -> 403
    const noHeaderPost = await user.agent
      .post('/api/notes')
      .send({ articleId: 'art-ch-01', content: 'No CSRF header' });
    expect(noHeaderPost.status).toBe(403);
    expect(noHeaderPost.body.error.code).toBe('CSRF_INVALID');

    const noHeaderPatch = await user.agent
      .patch('/api/users/me/preferences')
      .send({ themeMode: 'dark' });
    expect(noHeaderPatch.status).toBe(403);
    expect(noHeaderPatch.body.error.code).toBe('CSRF_INVALID');

    const noHeaderDelete = await user.agent.delete('/api/reading/bookmarks/art-ch-01');
    expect(noHeaderDelete.status).toBe(403);
    expect(noHeaderDelete.body.error.code).toBe('CSRF_INVALID');

    // Wrong X-CSRF-Token header -> 403
    const wrongHeaderRes = await user.agent
      .post('/api/notes')
      .set('X-CSRF-Token', 'f'.repeat(64))
      .send({ articleId: 'art-ch-01', content: 'Wrong CSRF header' });
    expect(wrongHeaderRes.status).toBe(403);
    expect(wrongHeaderRes.body.error.code).toBe('CSRF_INVALID');

    // Valid X-CSRF-Token header -> succeeds
    const validRes = await user.agent
      .post('/api/notes')
      .set('X-CSRF-Token', user.csrfToken)
      .send({ articleId: 'art-ch-01', content: 'Valid CSRF header' });
    expect(validRes.status).toBe(201);
  });

  it('enforces Helmet security headers and strict CORS origin allowlist', async () => {
    const { app } = ctx.instance;

    const healthRes = await request(app).get('/api/health').expect(200);
    expect(healthRes.headers['x-powered-by']).toBeUndefined();
    expect(healthRes.headers['x-content-type-options']).toBe('nosniff');
    expect(healthRes.headers['x-frame-options']).toBeDefined();

    // Disallowed Origin -> 403 CORS_FORBIDDEN
    const badOriginRes = await request(app)
      .get('/api/health')
      .set('Origin', 'https://evil-attacker.example');
    expect(badOriginRes.status).toBe(403);
    expect(badOriginRes.body.error.code).toBe('CORS_FORBIDDEN');

    // Allowed Origin -> 200 with Access-Control-Allow-Origin
    const goodOriginRes = await request(app)
      .get('/api/health')
      .set('Origin', 'http://localhost:5185')
      .expect(200);
    expect(goodOriginRes.headers['access-control-allow-origin']).toBe('http://localhost:5185');
  });
});
