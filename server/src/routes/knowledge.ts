import crypto from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { z } from 'zod';
import type { DbClient } from '../db/client.js';
import type { CorpusSeed } from '../db/seed.js';
import { sanitizePlainText } from '../security/crypto.js';
import { requireAuth } from '../security/middleware.js';
import { logUserActivity, type ActivityActionType } from '../services/userSerializer.js';

const DISCOVERY_RANK: Record<string, number> = {
  exploring: 1,
  read: 2,
  completed: 3,
};

const discoverSchema = z.object({
  entityType: z.enum(['period', 'dynasty', 'figure', 'event', 'article']),
  entityId: z.string().trim().min(1).max(120),
  periodId: z.string().trim().min(1).max(120).nullable().optional(),
  status: z.enum(['exploring', 'read', 'completed']).optional(),
  title: z.string().trim().max(240).optional(),
});

export function createKnowledgeRouter(db: DbClient, corpus: CorpusSeed): Router {
  const router = Router();

  const periodMap = new Map(corpus.periods.map((p) => [p.id, p]));
  const articleMap = new Map(corpus.articles.map((a) => [a.id, a]));
  const figureMap = new Map(corpus.figures.map((f) => [f.id, f]));
  const eventMap = new Map(corpus.events.map((e) => [e.id, e]));

  // POST /api/knowledge/discover
  router.post('/discover', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const parsed = discoverSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message ?? 'Dữ liệu khám phá tri thức không hợp lệ.',
          },
        });
        return;
      }

      const { entityType, entityId } = parsed.data;
      const requestedStatus = parsed.data.status ?? 'exploring';

      let resolvedPeriodId = parsed.data.periodId ?? null;
      let resolvedTitle = parsed.data.title ? sanitizePlainText(parsed.data.title) : '';

      if (entityType === 'article') {
        const a = articleMap.get(entityId);
        if (a) {
          resolvedPeriodId = resolvedPeriodId ?? a.periodId;
          resolvedTitle = resolvedTitle || a.title;
        }
      } else if (entityType === 'figure') {
        const f = figureMap.get(entityId);
        if (f) {
          resolvedPeriodId = resolvedPeriodId ?? f.periodId;
          resolvedTitle = resolvedTitle || f.name;
        }
      } else if (entityType === 'event') {
        const e = eventMap.get(entityId);
        if (e) {
          resolvedPeriodId = resolvedPeriodId ?? e.periodId;
          resolvedTitle = resolvedTitle || e.title;
        }
      } else if (entityType === 'period') {
        const p = periodMap.get(entityId);
        resolvedPeriodId = entityId;
        if (p) {
          resolvedTitle = resolvedTitle || p.title;
        }
      }

      if (!resolvedTitle) {
        resolvedTitle = entityId;
      }

      const userId = req.auth!.userId;
      const nowIso = new Date().toISOString();

      const existing = await db.queryOne<{
        id: string;
        discovery_status: 'exploring' | 'read' | 'completed';
        first_discovered_at: string;
      }>(
        `SELECT id, discovery_status, first_discovered_at
         FROM user_discovered_entities
         WHERE user_id = $1 AND entity_type = $2 AND entity_id = $3`,
        [userId, entityType, entityId]
      );

      const finalId = existing?.id ?? crypto.randomUUID();
      let finalStatus: 'exploring' | 'read' | 'completed' = requestedStatus;
      const firstDiscoveredAt = existing?.first_discovered_at ?? nowIso;

      if (existing) {
        const prevRank = DISCOVERY_RANK[existing.discovery_status] ?? 1;
        const nextRank = DISCOVERY_RANK[requestedStatus] ?? 1;
        finalStatus = nextRank >= prevRank ? requestedStatus : existing.discovery_status;
      }

      await db.transaction(async (tx) => {
        if (existing) {
          await tx.execute(
            `UPDATE user_discovered_entities
             SET discovery_status = $1, period_id = COALESCE($2, period_id), last_interacted_at = $3
             WHERE id = $4 AND user_id = $5`,
            [finalStatus, resolvedPeriodId, nowIso, existing.id, userId]
          );
        } else {
          await tx.execute(
            `INSERT INTO user_discovered_entities (
              id, user_id, entity_type, entity_id, period_id, discovery_status,
              first_discovered_at, last_interacted_at
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $7)`,
            [finalId, userId, entityType, entityId, resolvedPeriodId, finalStatus, nowIso]
          );

          const actionType: ActivityActionType =
            entityType === 'figure'
              ? 'figure_discovered'
              : entityType === 'event'
                ? 'event_discovered'
                : entityType === 'period'
                  ? 'period_explored'
                  : finalStatus === 'completed'
                    ? 'article_completed'
                    : finalStatus === 'read'
                      ? 'article_read'
                      : 'article_opened';

          await logUserActivity(tx, {
            userId,
            actionType,
            entityType,
            entityId,
            entityTitle: resolvedTitle,
            periodId: resolvedPeriodId,
            metadata: { status: finalStatus },
          });
        }

        // Also ensure parent period is marked discovered
        if (resolvedPeriodId && entityType !== 'period') {
          const periodRow = await tx.queryOne<{ id: string }>(
            `SELECT id FROM user_discovered_entities
             WHERE user_id = $1 AND entity_type = 'period' AND entity_id = $2`,
            [userId, resolvedPeriodId]
          );
          if (!periodRow) {
            await tx.execute(
              `INSERT INTO user_discovered_entities (
                id, user_id, entity_type, entity_id, period_id, discovery_status,
                first_discovered_at, last_interacted_at
              ) VALUES ($1, $2, 'period', $3, $3, 'exploring', $4, $4)`,
              [crypto.randomUUID(), userId, resolvedPeriodId, nowIso]
            );
            const pMeta = periodMap.get(resolvedPeriodId);
            await logUserActivity(tx, {
              userId,
              actionType: 'period_explored',
              entityType: 'period',
              entityId: resolvedPeriodId,
              entityTitle: pMeta?.title ?? resolvedPeriodId,
              periodId: resolvedPeriodId,
            });
          }
        }
      });

      res.json({
        discovered: {
          id: finalId,
          entityType,
          entityId,
          periodId: resolvedPeriodId,
          status: finalStatus,
          firstDiscoveredAt,
          lastInteractedAt: nowIso,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  // GET /api/knowledge/progress
  router.get('/progress', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const userId = req.auth!.userId;

      const [progressRes, discoveredRes, bookmarksRes, favoritesRes] = await Promise.all([
        db.query<{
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
          [userId]
        ),
        db.query<{
          id: string;
          entity_type: 'article' | 'figure' | 'event' | 'period' | 'dynasty';
          entity_id: string;
          period_id: string | null;
          discovery_status: 'exploring' | 'read' | 'completed';
          first_discovered_at: string;
          last_interacted_at: string;
        }>(
          `SELECT id, entity_type, entity_id, period_id, discovery_status,
                  first_discovered_at, last_interacted_at
           FROM user_discovered_entities
           WHERE user_id = $1
           ORDER BY last_interacted_at DESC`,
          [userId]
        ),
        db.query<{ article_id: string }>(
          'SELECT article_id FROM user_bookmarks WHERE user_id = $1 ORDER BY created_at DESC',
          [userId]
        ),
        db.query<{ article_id: string }>(
          'SELECT article_id FROM user_favorites WHERE user_id = $1 ORDER BY created_at DESC',
          [userId]
        ),
      ]);

      res.json({
        progress: progressRes.rows.map((r) => ({
          articleId: r.article_id,
          readingStatus: r.reading_status,
          readingPosition: Number(r.reading_position),
          lastSectionId: r.last_section_id,
          startedAt: r.first_opened_at,
          lastReadAt: r.last_read_at,
          completedAt: r.completed_at,
        })),
        discoveredEntities: discoveredRes.rows.map((d) => ({
          id: d.id,
          entityType: d.entity_type,
          entityId: d.entity_id,
          periodId: d.period_id,
          status: d.discovery_status,
          firstDiscoveredAt: d.first_discovered_at,
          lastInteractedAt: d.last_interacted_at,
        })),
        bookmarks: bookmarksRes.rows.map((b) => b.article_id),
        favorites: favoritesRes.rows.map((f) => f.article_id),
      });
    } catch (err) {
      next(err);
    }
  });

  // GET /api/knowledge/statistics
  router.get('/statistics', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const userId = req.auth!.userId;

      const [progressRes, discoveredRes, bookmarksCnt, favoritesCnt, notesCnt] = await Promise.all([
        db.query<{
          article_id: string;
          reading_status: 'unread' | 'exploring' | 'read' | 'completed';
        }>(
          'SELECT article_id, reading_status FROM user_reading_progress WHERE user_id = $1',
          [userId]
        ),
        db.query<{
          entity_type: string;
          entity_id: string;
          period_id: string | null;
        }>(
          'SELECT entity_type, entity_id, period_id FROM user_discovered_entities WHERE user_id = $1',
          [userId]
        ),
        db.queryOne<{ cnt: number }>(
          'SELECT COUNT(*) AS cnt FROM user_bookmarks WHERE user_id = $1',
          [userId]
        ),
        db.queryOne<{ cnt: number }>(
          'SELECT COUNT(*) AS cnt FROM user_favorites WHERE user_id = $1',
          [userId]
        ),
        db.queryOne<{ cnt: number }>(
          'SELECT COUNT(*) AS cnt FROM user_notes WHERE user_id = $1',
          [userId]
        ),
      ]);

      const progressByArticle = new Map(
        progressRes.rows.map((r) => [r.article_id, r.reading_status])
      );

      const discoveredFigureIds = new Set<string>();
      const discoveredEventIds = new Set<string>();
      const accessedPeriodIds = new Set<string>();

      for (const row of discoveredRes.rows) {
        if (row.entity_type === 'figure') {
          discoveredFigureIds.add(row.entity_id);
        } else if (row.entity_type === 'event') {
          discoveredEventIds.add(row.entity_id);
        } else if (row.entity_type === 'period') {
          accessedPeriodIds.add(row.entity_id);
        }
        if (row.period_id) {
          accessedPeriodIds.add(row.period_id);
        }
      }

      let articlesExploring = 0;
      let articlesRead = 0;
      let articlesCompleted = 0;

      for (const article of corpus.articles) {
        const status = progressByArticle.get(article.id);
        if (status === 'exploring') {
          articlesExploring += 1;
          accessedPeriodIds.add(article.periodId);
        } else if (status === 'read') {
          articlesRead += 1;
          accessedPeriodIds.add(article.periodId);
        } else if (status === 'completed') {
          articlesCompleted += 1;
          accessedPeriodIds.add(article.periodId);
        }
      }

      const byPeriod = corpus.periods.map((period) => {
        const pArticles = corpus.articles.filter((a) => a.periodId === period.id);
        const pFigures = corpus.figures.filter((f) => f.periodId === period.id);
        const pEvents = corpus.events.filter((e) => e.periodId === period.id);

        let exploringArticles = 0;
        let readArticles = 0;
        let completedArticles = 0;

        for (const a of pArticles) {
          const st = progressByArticle.get(a.id);
          if (st === 'exploring') exploringArticles += 1;
          else if (st === 'read') readArticles += 1;
          else if (st === 'completed') completedArticles += 1;
        }

        const discoveredFigures = pFigures.filter((f) => discoveredFigureIds.has(f.id)).length;
        const discoveredEvents = pEvents.filter((e) => discoveredEventIds.has(e.id)).length;

        const totalUnits = pArticles.length + pFigures.length + pEvents.length;
        const earnedUnits =
          completedArticles +
          readArticles * 0.7 +
          exploringArticles * 0.25 +
          discoveredFigures +
          discoveredEvents;
        const completionPercent =
          totalUnits > 0 ? Math.min(100, Math.round((earnedUnits / totalUnits) * 100)) : 0;

        return {
          periodId: period.id,
          totalArticles: pArticles.length,
          exploringArticles,
          readArticles,
          completedArticles,
          totalFigures: pFigures.length,
          discoveredFigures,
          totalEvents: pEvents.length,
          discoveredEvents,
          completionPercent,
        };
      });

      const totalUnitsAll =
        corpus.articles.length + corpus.figures.length + corpus.events.length;
      const earnedUnitsAll =
        articlesCompleted +
        articlesRead * 0.7 +
        articlesExploring * 0.25 +
        discoveredFigureIds.size +
        discoveredEventIds.size;

      const statistics = {
        totalArticles: corpus.articles.length,
        articlesExploring,
        articlesRead,
        articlesCompleted,
        totalFigures: corpus.figures.length,
        figuresExplored: discoveredFigureIds.size,
        totalEvents: corpus.events.length,
        eventsDiscovered: discoveredEventIds.size,
        totalPeriods: corpus.periods.length,
        periodsAccessed: accessedPeriodIds.size,
        bookmarksCount: Number(bookmarksCnt?.cnt ?? 0),
        favoritesCount: Number(favoritesCnt?.cnt ?? 0),
        notesCount: Number(notesCnt?.cnt ?? 0),
        overallProgressPercent:
          totalUnitsAll > 0 ? Math.min(100, Math.round((earnedUnitsAll / totalUnitsAll) * 100)) : 0,
        byPeriod,
      };

      res.json({ statistics });
    } catch (err) {
      next(err);
    }
  });

  // GET /api/knowledge/timeline
  router.get('/timeline', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const limitRaw = Number(req.query.limit ?? 50);
      const limit = Number.isFinite(limitRaw) ? Math.min(200, Math.max(1, Math.floor(limitRaw))) : 50;
      const periodId = typeof req.query.periodId === 'string' && req.query.periodId.trim() ? req.query.periodId.trim() : null;
      const entityType = typeof req.query.entityType === 'string' && req.query.entityType.trim() ? req.query.entityType.trim() : null;

      const conditions = ['user_id = $1'];
      const params: Array<string | number> = [req.auth!.userId];

      if (periodId) {
        params.push(periodId);
        conditions.push(`period_id = $${params.length}`);
      }
      if (entityType) {
        params.push(entityType);
        conditions.push(`entity_type = $${params.length}`);
      }

      params.push(limit);
      const sql = `
        SELECT id, action_type, entity_type, entity_id, entity_title, period_id, metadata_json, created_at
        FROM user_activity_logs
        WHERE ${conditions.join(' AND ')}
        ORDER BY created_at DESC
        LIMIT $${params.length}
      `;

      const result = await db.query<{
        id: string;
        action_type: string;
        entity_type: string;
        entity_id: string;
        entity_title: string;
        period_id: string | null;
        metadata_json: string;
        created_at: string;
      }>(sql, params);

      res.json({
        timeline: result.rows.map((r) => {
          let metadata: Record<string, string | number | boolean | null> = {};
          try {
            metadata = JSON.parse(r.metadata_json || '{}') as Record<
              string,
              string | number | boolean | null
            >;
          } catch {
            metadata = {};
          }
          return {
            id: r.id,
            actionType: r.action_type,
            entityType: r.entity_type,
            entityId: r.entity_id,
            entityTitle: r.entity_title,
            periodId: r.period_id,
            metadata,
            createdAt: r.created_at,
          };
        }),
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
