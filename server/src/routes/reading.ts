import crypto from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { z } from 'zod';
import type { DbClient } from '../db/client.js';
import type { CorpusSeed } from '../db/seed.js';
import { requireAuth } from '../security/middleware.js';
import { logUserActivity } from '../services/userSerializer.js';

const STATUS_RANK: Record<string, number> = {
  unread: 0,
  exploring: 1,
  read: 2,
  completed: 3,
};

const upsertProgressSchema = z.object({
  articleId: z.string().trim().min(1).max(120),
  readingStatus: z.enum(['unread', 'exploring', 'read', 'completed']).optional(),
  readingPosition: z.number().int().min(0).max(100).optional(),
  lastSectionId: z.string().trim().max(120).nullable().optional(),
  lastScrollY: z.number().int().min(0).max(1_000_000).optional(),
});

const articleIdBodySchema = z.object({
  articleId: z.string().trim().min(1).max(120),
});

export function createReadingRouter(db: DbClient, corpus: CorpusSeed): Router {
  const router = Router();
  const articleMap = new Map(corpus.articles.map((a) => [a.id, a]));
  const periodMap = new Map(corpus.periods.map((p) => [p.id, p]));

  // GET /api/reading/history
  router.get('/history', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const result = await db.query<{
        article_id: string;
        reading_status: 'unread' | 'exploring' | 'read' | 'completed';
        reading_position: number;
        last_section_id: string | null;
        first_opened_at: string;
        last_read_at: string;
        completed_at: string | null;
      }>(
        `SELECT article_id, reading_status, reading_position, last_section_id,
                first_opened_at, last_read_at, completed_at
         FROM user_reading_progress
         WHERE user_id = $1
         ORDER BY last_read_at DESC`,
        [req.auth!.userId]
      );

      res.json({
        progress: result.rows.map((r) => ({
          articleId: r.article_id,
          readingStatus: r.reading_status,
          readingPosition: Number(r.reading_position),
          lastSectionId: r.last_section_id,
          startedAt: r.first_opened_at,
          lastReadAt: r.last_read_at,
          completedAt: r.completed_at,
        })),
      });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/reading/progress
  router.post('/progress', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const parsed = upsertProgressSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message ?? 'Dữ liệu tiến độ đọc không hợp lệ.',
          },
        });
        return;
      }

      const { articleId, lastSectionId, lastScrollY } = parsed.data;
      const articleRow = await db.queryOne<{ id: string; period_id: string; title: string }>(
        'SELECT id, period_id, title FROM historical_articles WHERE id = $1',
        [articleId]
      );
      if (!articleRow) {
        res.status(404).json({
          error: { code: 'ARTICLE_NOT_FOUND', message: 'Không tìm thấy bài viết lịch sử.' },
        });
        return;
      }

      const userId = req.auth!.userId;
      const nowIso = new Date().toISOString();
      const existing = await db.queryOne<{
        id: string;
        reading_status: 'unread' | 'exploring' | 'read' | 'completed';
        reading_position: number;
        last_section_id: string | null;
        last_scroll_y: number;
        first_opened_at: string;
        completed_at: string | null;
      }>(
        `SELECT id, reading_status, reading_position, last_section_id, last_scroll_y, first_opened_at, completed_at
         FROM user_reading_progress
         WHERE user_id = $1 AND article_id = $2`,
        [userId, articleId]
      );

      const requestedPosition = parsed.data.readingPosition;
      let nextStatus = parsed.data.readingStatus;
      if (!nextStatus) {
        if (requestedPosition !== undefined && requestedPosition >= 90) {
          nextStatus = 'completed';
        } else if (requestedPosition !== undefined && requestedPosition >= 35) {
          nextStatus = 'read';
        } else {
          nextStatus = existing ? existing.reading_status : 'exploring';
        }
      }

      const nextPosition =
        requestedPosition !== undefined
          ? requestedPosition
          : nextStatus === 'completed'
            ? 100
            : nextStatus === 'unread'
              ? 0
              : (existing?.reading_position ?? 0);

      const nextSection =
        lastSectionId !== undefined ? lastSectionId : (existing?.last_section_id ?? null);
      const nextScrollY = lastScrollY !== undefined ? lastScrollY : (existing?.last_scroll_y ?? 0);
      const startedAt = existing?.first_opened_at ?? nowIso;
      const completedAt =
        nextStatus === 'completed'
          ? (existing?.completed_at ?? nowIso)
          : nextStatus === 'unread'
            ? null
            : (existing?.completed_at ?? null);

      const prevRank = existing ? (STATUS_RANK[existing.reading_status] ?? 0) : -1;
      const nextRank = STATUS_RANK[nextStatus] ?? 0;

      await db.transaction(async (tx) => {
        if (existing) {
          await tx.execute(
            `UPDATE user_reading_progress
             SET reading_status = $1, reading_position = $2, last_section_id = $3,
                 last_scroll_y = $4, last_read_at = $5, completed_at = $6
             WHERE id = $7 AND user_id = $8`,
            [nextStatus, nextPosition, nextSection, nextScrollY, nowIso, completedAt, existing.id, userId]
          );
        } else {
          await tx.execute(
            `INSERT INTO user_reading_progress (
              id, user_id, article_id, reading_status, reading_position, last_section_id,
              last_scroll_y, first_opened_at, last_read_at, completed_at
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8, $9)`,
            [
              crypto.randomUUID(),
              userId,
              articleId,
              nextStatus,
              nextPosition,
              nextSection,
              nextScrollY,
              nowIso,
              completedAt,
            ]
          );
        }

        if (nextStatus !== 'unread') {
          const discoveryStatus =
            nextStatus === 'completed' ? 'completed' : nextStatus === 'read' ? 'read' : 'exploring';

          await tx.execute(
            `INSERT INTO user_discovered_entities (
              id, user_id, entity_type, entity_id, period_id, discovery_status,
              first_discovered_at, last_interacted_at
            ) VALUES ($1, $2, 'article', $3, $4, $5, $6, $6)
            ON CONFLICT (user_id, entity_type, entity_id) DO UPDATE SET
              discovery_status = excluded.discovery_status,
              last_interacted_at = excluded.last_interacted_at`,
            [crypto.randomUUID(), userId, articleId, articleRow.period_id, discoveryStatus, nowIso]
          );

          // Automatically record parent historical period access
          const periodExisting = await tx.queryOne<{ id: string }>(
            `SELECT id FROM user_discovered_entities
             WHERE user_id = $1 AND entity_type = 'period' AND entity_id = $2`,
            [userId, articleRow.period_id]
          );
          if (!periodExisting) {
            await tx.execute(
              `INSERT INTO user_discovered_entities (
                id, user_id, entity_type, entity_id, period_id, discovery_status,
                first_discovered_at, last_interacted_at
              ) VALUES ($1, $2, 'period', $3, $3, 'exploring', $4, $4)`,
              [crypto.randomUUID(), userId, articleRow.period_id, nowIso]
            );
            const periodMeta = periodMap.get(articleRow.period_id);
            await logUserActivity(tx, {
              userId,
              actionType: 'period_explored',
              entityType: 'period',
              entityId: articleRow.period_id,
              entityTitle: periodMeta?.title ?? articleRow.period_id,
              periodId: articleRow.period_id,
            });
          } else {
            await tx.execute(
              `UPDATE user_discovered_entities
               SET last_interacted_at = $1
               WHERE id = $2`,
              [nowIso, periodExisting.id]
            );
          }
        }

        if (!existing && nextStatus !== 'unread') {
          await logUserActivity(tx, {
            userId,
            actionType:
              nextStatus === 'completed'
                ? 'article_completed'
                : nextStatus === 'read'
                  ? 'article_read'
                  : 'article_opened',
            entityType: 'article',
            entityId: articleId,
            entityTitle: articleRow.title,
            periodId: articleRow.period_id,
            metadata: { readingPosition: nextPosition, readingStatus: nextStatus },
          });
        } else if (nextRank > prevRank) {
          await logUserActivity(tx, {
            userId,
            actionType:
              nextStatus === 'completed'
                ? 'article_completed'
                : nextStatus === 'read'
                  ? 'article_read'
                  : 'article_opened',
            entityType: 'article',
            entityId: articleId,
            entityTitle: articleRow.title,
            periodId: articleRow.period_id,
            metadata: { readingPosition: nextPosition, readingStatus: nextStatus },
          });
        }
      });

      res.json({
        progress: {
          articleId,
          readingStatus: nextStatus,
          readingPosition: nextPosition,
          lastSectionId: nextSection,
          startedAt,
          lastReadAt: nowIso,
          completedAt,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  // GET /api/reading/bookmarks
  router.get('/bookmarks', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const result = await db.query<{ article_id: string; created_at: string }>(
        `SELECT article_id, created_at
         FROM user_bookmarks
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [req.auth!.userId]
      );
      res.json({
        bookmarks: result.rows.map((r) => ({
          articleId: r.article_id,
          createdAt: r.created_at,
        })),
      });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/reading/bookmarks
  router.post('/bookmarks', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const parsed = articleIdBodySchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: { code: 'VALIDATION_ERROR', message: 'Thiếu mã bài viết hợp lệ.' },
        });
        return;
      }

      const { articleId } = parsed.data;
      const articleRow = await db.queryOne<{ id: string; period_id: string; title: string }>(
        'SELECT id, period_id, title FROM historical_articles WHERE id = $1',
        [articleId]
      );
      if (!articleRow) {
        res.status(404).json({
          error: { code: 'ARTICLE_NOT_FOUND', message: 'Không tìm thấy bài viết.' },
        });
        return;
      }

      const userId = req.auth!.userId;
      const nowIso = new Date().toISOString();
      const existing = await db.queryOne<{ created_at: string }>(
        'SELECT created_at FROM user_bookmarks WHERE user_id = $1 AND article_id = $2',
        [userId, articleId]
      );

      if (!existing) {
        await db.execute(
          `INSERT INTO user_bookmarks (id, user_id, article_id, created_at)
           VALUES ($1, $2, $3, $4)`,
          [crypto.randomUUID(), userId, articleId, nowIso]
        );
        await logUserActivity(db, {
          userId,
          actionType: 'bookmark_added',
          entityType: 'article',
          entityId: articleId,
          entityTitle: articleMap.get(articleId)?.title ?? articleRow.title,
          periodId: articleRow.period_id,
        });
      }

      res.status(201).json({
        bookmark: {
          articleId,
          createdAt: existing?.created_at ?? nowIso,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  // DELETE /api/reading/bookmarks/:articleId
  router.delete('/bookmarks/:articleId', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const articleId = String(req.params.articleId ?? '');
      await db.execute(
        'DELETE FROM user_bookmarks WHERE user_id = $1 AND article_id = $2',
        [req.auth!.userId, articleId]
      );
      res.json({ deleted: true, articleId });
    } catch (err) {
      next(err);
    }
  });

  // GET /api/reading/favorites
  router.get('/favorites', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const result = await db.query<{ article_id: string; created_at: string }>(
        `SELECT article_id, created_at
         FROM user_favorites
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [req.auth!.userId]
      );
      res.json({
        favorites: result.rows.map((r) => ({
          articleId: r.article_id,
          createdAt: r.created_at,
        })),
      });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/reading/favorites
  router.post('/favorites', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const parsed = articleIdBodySchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: { code: 'VALIDATION_ERROR', message: 'Thiếu mã bài viết hợp lệ.' },
        });
        return;
      }

      const { articleId } = parsed.data;
      const articleRow = await db.queryOne<{ id: string; period_id: string; title: string }>(
        'SELECT id, period_id, title FROM historical_articles WHERE id = $1',
        [articleId]
      );
      if (!articleRow) {
        res.status(404).json({
          error: { code: 'ARTICLE_NOT_FOUND', message: 'Không tìm thấy bài viết.' },
        });
        return;
      }

      const userId = req.auth!.userId;
      const nowIso = new Date().toISOString();
      const existing = await db.queryOne<{ created_at: string }>(
        'SELECT created_at FROM user_favorites WHERE user_id = $1 AND article_id = $2',
        [userId, articleId]
      );

      if (!existing) {
        await db.execute(
          `INSERT INTO user_favorites (id, user_id, article_id, created_at)
           VALUES ($1, $2, $3, $4)`,
          [crypto.randomUUID(), userId, articleId, nowIso]
        );
        await logUserActivity(db, {
          userId,
          actionType: 'favorite_added',
          entityType: 'article',
          entityId: articleId,
          entityTitle: articleMap.get(articleId)?.title ?? articleRow.title,
          periodId: articleRow.period_id,
        });
      }

      res.status(201).json({
        favorite: {
          articleId,
          createdAt: existing?.created_at ?? nowIso,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  // DELETE /api/reading/favorites/:articleId
  router.delete('/favorites/:articleId', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const articleId = String(req.params.articleId ?? '');
      await db.execute(
        'DELETE FROM user_favorites WHERE user_id = $1 AND article_id = $2',
        [req.auth!.userId, articleId]
      );
      res.json({ deleted: true, articleId });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
