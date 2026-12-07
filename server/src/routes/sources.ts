import { Router, type Request, type Response } from 'express';
import type { DbClient } from '../db/client.js';
import type { CorpusSeed } from '../db/seed.js';

interface SourceDbRow {
  id: string;
  title: string;
  short_title: string;
  authors_or_institution: string;
  original_period: string | null;
  publication_info: string;
  publisher: string;
  publication_year: string;
  tier: string;
  source_category: string;
  is_primary: number;
  url: string | null;
  verification_status: string;
  copyright_status: string;
  usage_terms: string;
  accessed_at: string | null;
  period_ids_json: string;
  notes: string;
  recommended_check_action: string;
}

function serializeSourceRow(row: SourceDbRow) {
  let periodIds: string[] = [];
  try {
    periodIds = JSON.parse(row.period_ids_json || '[]') as string[];
  } catch {
    periodIds = [];
  }
  return {
    id: row.id,
    title: row.title,
    shortTitle: row.short_title,
    authorsOrInstitution: row.authors_or_institution,
    originalPeriod: row.original_period ?? undefined,
    publicationInfo: row.publication_info,
    publisher: row.publisher,
    publicationYear: row.publication_year,
    tier: row.tier,
    sourceCategory: row.source_category,
    isPrimary: Number(row.is_primary) === 1,
    url: row.url,
    accessedAt: row.accessed_at ?? '',
    periodIds,
    copyrightStatus: row.copyright_status,
    usageTerms: row.usage_terms,
    verificationStatus: row.verification_status,
    notes: row.notes,
    recommendedCheckAction: row.recommended_check_action,
  };
}

export function createSourcesRouter(db: DbClient, corpus: CorpusSeed): Router {
  const router = Router();

  const figureIdsBySource = new Map<string, string[]>();
  const eventIdsBySource = new Map<string, string[]>();
  for (const f of corpus.figures) {
    for (const sid of f.sourceIds) {
      const list = figureIdsBySource.get(sid) ?? [];
      list.push(f.id);
      figureIdsBySource.set(sid, list);
    }
  }
  for (const e of corpus.events) {
    for (const sid of e.sourceIds) {
      const list = eventIdsBySource.get(sid) ?? [];
      list.push(e.id);
      eventIdsBySource.set(sid, list);
    }
  }

  // GET /api/sources
  router.get('/sources', async (req: Request, res: Response, next) => {
    try {
      const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
      const tier = typeof req.query.tier === 'string' ? req.query.tier.trim() : '';
      const verificationStatus =
        typeof req.query.verificationStatus === 'string'
          ? req.query.verificationStatus.trim()
          : '';
      const periodId = typeof req.query.periodId === 'string' ? req.query.periodId.trim() : '';
      const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 120) : '';

      const conditions: string[] = [];
      const params: string[] = [];

      if (category) {
        params.push(category);
        conditions.push(`source_category = $${params.length}`);
      }
      if (tier) {
        params.push(tier);
        conditions.push(`tier = $${params.length}`);
      }
      if (verificationStatus) {
        params.push(verificationStatus);
        conditions.push(`verification_status = $${params.length}`);
      }
      if (q) {
        const pattern = `%${q.toLowerCase()}%`;
        params.push(pattern);
        const idx = params.length;
        conditions.push(
          `(LOWER(title) LIKE $${idx} OR LOWER(short_title) LIKE $${idx} OR LOWER(authors_or_institution) LIKE $${idx} OR LOWER(notes) LIKE $${idx})`
        );
      }

      const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const sourcesRes = await db.query<SourceDbRow>(
        `SELECT * FROM historical_sources ${whereSql} ORDER BY is_primary DESC, id ASC`,
        params
      );

      const linksRes = await db.query<{
        source_id: string;
        article_id: string;
        slug: string;
        title: string;
        period_id: string;
      }>(
        `SELECT asrc.source_id, a.id AS article_id, a.slug, a.title, a.period_id
         FROM article_sources asrc
         INNER JOIN historical_articles a ON a.id = asrc.article_id
         ORDER BY asrc.citation_order ASC`
      );

      const articlesBySource = new Map<
        string,
        Array<{ id: string; slug: string; title: string; periodId: string }>
      >();
      for (const link of linksRes.rows) {
        const list = articlesBySource.get(link.source_id) ?? [];
        list.push({
          id: link.article_id,
          slug: link.slug,
          title: link.title,
          periodId: link.period_id,
        });
        articlesBySource.set(link.source_id, list);
      }

      let sources = sourcesRes.rows.map((row) => {
        const serialized = serializeSourceRow(row);
        return {
          ...serialized,
          linkedArticles: articlesBySource.get(row.id) ?? [],
          linkedEventIds: eventIdsBySource.get(row.id) ?? [],
          linkedFigureIds: figureIdsBySource.get(row.id) ?? [],
        };
      });

      if (periodId) {
        sources = sources.filter((s) => s.periodIds.includes(periodId));
      }

      res.json({ sources });
    } catch (err) {
      next(err);
    }
  });

  // GET /api/articles/:slug/sources
  router.get('/articles/:slug/sources', async (req: Request, res: Response, next) => {
    try {
      const slugOrId = String(req.params.slug ?? '').trim();
      const article = await db.queryOne<{
        id: string;
        slug: string;
        title: string;
        period_id: string;
      }>(
        `SELECT id, slug, title, period_id
         FROM historical_articles
         WHERE slug = $1 OR id = $1`,
        [slugOrId]
      );

      if (!article) {
        res.status(404).json({
          error: { code: 'ARTICLE_NOT_FOUND', message: 'Không tìm thấy bài viết lịch sử.' },
        });
        return;
      }

      const sourcesRes = await db.query<SourceDbRow>(
        `SELECT s.*
         FROM article_sources asrc
         INNER JOIN historical_sources s ON s.id = asrc.source_id
         WHERE asrc.article_id = $1
         ORDER BY asrc.citation_order ASC`,
        [article.id]
      );

      res.json({
        article: {
          id: article.id,
          slug: article.slug,
          title: article.title,
          periodId: article.period_id,
        },
        sources: sourcesRes.rows.map((row) => serializeSourceRow(row)),
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
