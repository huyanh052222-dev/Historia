import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import {
  createTinyPngBuffer,
  extractTokenFromUrl,
  getLatestOutboxMessage,
} from './helpers/testApp.js';

describe('9. End-to-End Persistence, Sync & Historical Sources Integration', () => {
  it('persists avatar, background, all 6 themes, reading progress, bookmarks, favorites, notes, and discovered entities across logout, DB restart, and re-login', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'vhl-persist-test-'));
    const sqlitePath = path.join(tmpDir, 'library-persist.db');
    const uploadsDir = path.join(tmpDir, 'uploads');

    let instance = await createApp({
      nodeEnv: 'test',
      databaseUrl: '',
      sqlitePath,
      uploadsDir,
    });

    try {
      const email = 'historian@example.com';
      const password = 'HistoryPersist!2026';

      // 1. Register & Verify
      await request(instance.app)
        .post('/api/auth/register')
        .send({
          username: 'le_van_huu',
          email,
          password,
          displayName: 'Lê Văn Hưu',
        })
        .expect(201);

      const verifyMsg = await getLatestOutboxMessage(instance.app, email, 'verification');
      const verifyToken = extractTokenFromUrl(verifyMsg.actionUrl);
      await request(instance.app)
        .post('/api/auth/verify-email')
        .send({ token: verifyToken })
        .expect(200);

      // 2. Login Session 1
      const agent1 = request.agent(instance.app);
      const csrf1 = (await agent1.get('/api/auth/csrf').expect(200)).body.csrfToken as string;
      const login1 = await agent1
        .post('/api/auth/login')
        .set('X-CSRF-Token', csrf1)
        .send({ identifier: email, password })
        .expect(200);
      const token1 = (login1.body.csrfToken as string) || csrf1;

      // 3. Update profile bio & research focus
      await agent1
        .patch('/api/users/me')
        .set('X-CSRF-Token', token1)
        .send({
          displayName: 'Sử gia Lê Văn Hưu',
          bio: 'Nghiên cứu Đại Việt sử ký và các triều đại phong kiến.',
          researchFocus: 'Thời Lý – Trần và văn minh Đại Việt',
        })
        .expect(200);

      // 4. Test preset avatar AND uploaded PNG avatar
      await agent1
        .patch('/api/users/me/avatar')
        .set('X-CSRF-Token', token1)
        .send({ presetAvatarId: 'bronze-drum' })
        .expect(200);

      const uploadRes = await agent1
        .patch('/api/users/me/avatar')
        .set('X-CSRF-Token', token1)
        .attach('avatar', createTinyPngBuffer(), {
          filename: 'scholar.png',
          contentType: 'image/png',
        })
        .expect(200);
      const savedAvatarUrl = uploadRes.body.avatar.avatarUrl as string;

      // 5. Cycle through ALL 6 theme combinations (3 palettes × 2 modes) + background
      const themes: Array<{ themeColor: 'ivory' | 'heritage' | 'burgundy'; themeMode: 'light' | 'dark' }> = [
        { themeColor: 'ivory', themeMode: 'light' },
        { themeColor: 'ivory', themeMode: 'dark' },
        { themeColor: 'heritage', themeMode: 'light' },
        { themeColor: 'heritage', themeMode: 'dark' },
        { themeColor: 'burgundy', themeMode: 'light' },
        { themeColor: 'burgundy', themeMode: 'dark' },
      ];

      for (const theme of themes) {
        const prefRes = await agent1
          .patch('/api/users/me/preferences')
          .set('X-CSRF-Token', token1)
          .send({
            ...theme,
            backgroundId: 'dong-son-drum',
            fontSize: 'large',
            proseFont: 'serif',
          })
          .expect(200);
        expect(prefRes.body.preferences.themeColor).toBe(theme.themeColor);
        expect(prefRes.body.preferences.themeMode).toBe(theme.themeMode);
      }

      // 6. Save reading progress (exploring -> completed), bookmark, favorite, note, discovered entities
      await agent1
        .post('/api/reading/progress')
        .set('X-CSRF-Token', token1)
        .send({
          articleId: 'art-ch-01',
          readingStatus: 'exploring',
          readingPosition: 20,
          lastSectionId: 'context',
        })
        .expect(200);

      await agent1
        .post('/api/reading/progress')
        .set('X-CSRF-Token', token1)
        .send({
          articleId: 'art-ch-02',
          readingStatus: 'completed',
          readingPosition: 100,
          lastSectionId: 'debates',
        })
        .expect(200);

      await agent1
        .post('/api/reading/bookmarks')
        .set('X-CSRF-Token', token1)
        .send({ articleId: 'art-ch-02' })
        .expect(201);

      await agent1
        .post('/api/reading/favorites')
        .set('X-CSRF-Token', token1)
        .send({ articleId: 'art-ch-01' })
        .expect(201);

      const noteCreate = await agent1
        .post('/api/notes')
        .set('X-CSRF-Token', token1)
        .send({
          articleId: 'art-ch-02',
          sectionKey: 'debates',
          content: 'Cần đối chiếu thêm mốc 179 TCN và 111 TCN trong sử liệu.',
        })
        .expect(201);
      const noteId = noteCreate.body.note.id as string;

      await agent1
        .post('/api/knowledge/discover')
        .set('X-CSRF-Token', token1)
        .send({ entityType: 'figure', entityId: 'fig-an-duong-vuong', periodId: 'ch-02' })
        .expect(200);

      await agent1
        .post('/api/knowledge/discover')
        .set('X-CSRF-Token', token1)
        .send({ entityType: 'event', entityId: 'evt-nha-nuoc-van-lang', periodId: 'ch-02' })
        .expect(200);

      // 7. Logout Session 1 and restart the server against the same SQLite file!
      await agent1.post('/api/auth/logout').set('X-CSRF-Token', token1).expect(200);
      await instance.close();

      instance = await createApp({
        nodeEnv: 'test',
        databaseUrl: '',
        sqlitePath,
        uploadsDir,
      });

      // 8. Re-login on a brand-new agent with zero cached cookies/storage
      const agent2 = request.agent(instance.app);
      const csrf2 = (await agent2.get('/api/auth/csrf').expect(200)).body.csrfToken as string;
      const login2 = await agent2
        .post('/api/auth/login')
        .set('X-CSRF-Token', csrf2)
        .send({ identifier: 'le_van_huu', password })
        .expect(200);

      // Verify Profile, Avatar, Background, and 6-Theme preference persisted identically
      const profile = login2.body.user.profile;
      expect(profile.displayName).toBe('Sử gia Lê Văn Hưu');
      expect(profile.bio).toBe('Nghiên cứu Đại Việt sử ký và các triều đại phong kiến.');
      expect(profile.researchFocus).toBe('Thời Lý – Trần và văn minh Đại Việt');
      expect(profile.avatarType).toBe('upload');
      expect(profile.avatarUrl).toBe(savedAvatarUrl);
      expect(profile.backgroundId).toBe('dong-son-drum');
      expect(profile.themeColor).toBe('burgundy');
      expect(profile.themeMode).toBe('dark');
      expect(profile.fontSize).toBe('large');
      expect(profile.proseFont).toBe('serif');

      // Verify Knowledge Progress, Bookmarks, Favorites, Discovered Entities
      const progRes = await agent2.get('/api/knowledge/progress').expect(200);
      expect(progRes.body.bookmarks).toEqual(['art-ch-02']);
      expect(progRes.body.favorites).toEqual(['art-ch-01']);

      const byArt = new Map(
        (progRes.body.progress as Array<{ articleId: string; readingStatus: string; readingPosition: number; lastSectionId: string }>).map(
          (p) => [p.articleId, p]
        )
      );
      expect(byArt.get('art-ch-01')?.readingStatus).toBe('exploring');
      expect(byArt.get('art-ch-01')?.readingPosition).toBe(20);
      expect(byArt.get('art-ch-01')?.lastSectionId).toBe('context');
      expect(byArt.get('art-ch-02')?.readingStatus).toBe('completed');
      expect(byArt.get('art-ch-02')?.readingPosition).toBe(100);

      const discoveredKeys = (
        progRes.body.discoveredEntities as Array<{ entityType: string; entityId: string }>
      ).map((d) => `${d.entityType}:${d.entityId}`);
      expect(discoveredKeys).toContain('figure:fig-an-duong-vuong');
      expect(discoveredKeys).toContain('event:evt-nha-nuoc-van-lang');
      expect(discoveredKeys).toContain('period:ch-02');

      // Verify Notes
      const notesRes = await agent2.get('/api/notes').expect(200);
      expect(notesRes.body.notes).toHaveLength(1);
      expect(notesRes.body.notes[0].id).toBe(noteId);
      expect(notesRes.body.notes[0].content).toBe(
        'Cần đối chiếu thêm mốc 179 TCN và 111 TCN trong sử liệu.'
      );

      // Verify Knowledge Statistics & Timeline
      const statsRes = await agent2.get('/api/knowledge/statistics').expect(200);
      expect(statsRes.body.statistics.articlesExploring).toBe(1);
      expect(statsRes.body.statistics.articlesCompleted).toBe(1);
      expect(statsRes.body.statistics.figuresExplored).toBe(1);
      expect(statsRes.body.statistics.eventsDiscovered).toBe(1);
      expect(statsRes.body.statistics.bookmarksCount).toBe(1);
      expect(statsRes.body.statistics.favoritesCount).toBe(1);
      expect(statsRes.body.statistics.notesCount).toBe(1);

      const timelineRes = await agent2.get('/api/knowledge/timeline').expect(200);
      expect(timelineRes.body.timeline.length).toBeGreaterThanOrEqual(5);

      // Verify DB-backed Historical Sources & Article Source Linkage
      const sourcesRes = await request(instance.app).get('/api/sources').expect(200);
      expect(sourcesRes.body.sources).toHaveLength(14);
      const dvsktt = (sourcesRes.body.sources as Array<{ id: string; linkedArticles: unknown[] }>).find(
        (s) => s.id === 'src-dvsktt'
      );
      expect(dvsktt).toBeDefined();
      expect(dvsktt!.linkedArticles.length).toBeGreaterThan(0);

      const artSourcesRes = await request(instance.app)
        .get('/api/articles/van-lang-au-lac-va-thanh-co-loa/sources')
        .expect(200);
      expect(artSourcesRes.body.article.id).toBe('art-ch-02');
      expect(artSourcesRes.body.sources.length).toBeGreaterThan(0);
    } finally {
      await instance.close();
      await fs.rm(tmpDir, { recursive: true, force: true });
    }
  });
});
