import fs from 'node:fs';
import path from 'node:path';
import { SERVER_ROOT_DIR } from '../config.js';
import type { DbClient } from './client.js';

export interface SeedPeriod {
  id: string;
  chapterNumber: number;
  romanNumeral: string;
  slug: string;
  title: string;
  shortTitle: string;
  timeframe: string;
  dynastyIds: string[];
  primarySourceIds: string[];
}

export interface SeedSource {
  id: string;
  title: string;
  shortTitle: string;
  authorsOrInstitution: string;
  originalPeriod: string | null;
  publicationInfo: string;
  publisher: string;
  publicationYear: string;
  tier: string;
  sourceCategory: string;
  isPrimary: boolean;
  url: string | null;
  verificationStatus: string;
  copyrightStatus: string;
  usageTerms: string;
  accessedAt: string | null;
  periodIds: string[];
  notes: string;
  recommendedCheckAction: string;
}

export interface SeedArticle {
  id: string;
  slug: string;
  periodId: string;
  title: string;
  subtitle: string;
  timeframe: string;
  location: string;
  domains: string[];
  epistemicKind: string;
  verificationStatus: string;
  readingTimeMinutes: number;
  wordCount: number;
  updatedAt: string;
  sourceIds: string[];
  figureIds: string[];
  eventIds: string[];
}

export interface SeedFigure {
  id: string;
  name: string;
  periodId: string;
  sourceIds: string[];
  relatedArticleIds: string[];
}

export interface SeedEvent {
  id: string;
  title: string;
  periodId: string;
  articleId: string | null;
  figureIds: string[];
  sourceIds: string[];
}

export interface CorpusSeed {
  generatedAt: string;
  periods: SeedPeriod[];
  sources: SeedSource[];
  articles: SeedArticle[];
  figures: SeedFigure[];
  events: SeedEvent[];
}

let cachedCorpus: CorpusSeed | null = null;

export function loadCorpusSeed(): CorpusSeed {
  if (cachedCorpus) {
    return cachedCorpus;
  }
  const seedPath = path.join(SERVER_ROOT_DIR, 'src', 'data', 'corpus-seed.json');
  const raw = fs.readFileSync(seedPath, 'utf8');
  cachedCorpus = JSON.parse(raw) as CorpusSeed;
  return cachedCorpus;
}

export async function seedHistoricalCorpus(db: DbClient): Promise<CorpusSeed> {
  const corpus = loadCorpusSeed();
  const now = new Date().toISOString();

  await db.transaction(async (tx) => {
    for (const s of corpus.sources) {
      await tx.execute(
        `INSERT INTO historical_sources (
          id, title, short_title, authors_or_institution, original_period, publication_info,
          publisher, publication_year,
          tier, source_category, is_primary, url, verification_status, copyright_status,
          usage_terms, accessed_at, period_ids_json, notes, recommended_check_action,
          created_at, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8,
          $9, $10, $11, $12, $13, $14,
          $15, $16, $17, $18, $19,
          $20, $21
        )
        ON CONFLICT (id) DO UPDATE SET
          title = excluded.title,
          short_title = excluded.short_title,
          authors_or_institution = excluded.authors_or_institution,
          original_period = excluded.original_period,
          publication_info = excluded.publication_info,
          publisher = excluded.publisher,
          publication_year = excluded.publication_year,
          tier = excluded.tier,
          source_category = excluded.source_category,
          is_primary = excluded.is_primary,
          url = excluded.url,
          verification_status = excluded.verification_status,
          copyright_status = excluded.copyright_status,
          usage_terms = excluded.usage_terms,
          accessed_at = excluded.accessed_at,
          period_ids_json = excluded.period_ids_json,
          notes = excluded.notes,
          recommended_check_action = excluded.recommended_check_action,
          updated_at = excluded.updated_at`,
        [
          s.id,
          s.title,
          s.shortTitle,
          s.authorsOrInstitution,
          s.originalPeriod,
          s.publicationInfo,
          s.publisher,
          s.publicationYear,
          s.tier,
          s.sourceCategory,
          s.isPrimary ? 1 : 0,
          s.url,
          s.verificationStatus,
          s.copyrightStatus,
          s.usageTerms,
          s.accessedAt,
          JSON.stringify(s.periodIds),
          s.notes,
          s.recommendedCheckAction,
          now,
          now,
        ]
      );
    }

    for (const a of corpus.articles) {
      await tx.execute(
        `INSERT INTO historical_articles (
          id, slug, period_id, title, subtitle, timeframe, location,
          domains_json, epistemic_kind, verification_status,
          reading_time_minutes, word_count, figure_ids_json, event_ids_json, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7,
          $8, $9, $10,
          $11, $12, $13, $14, $15
        )
        ON CONFLICT (id) DO UPDATE SET
          slug = excluded.slug,
          period_id = excluded.period_id,
          title = excluded.title,
          subtitle = excluded.subtitle,
          timeframe = excluded.timeframe,
          location = excluded.location,
          domains_json = excluded.domains_json,
          epistemic_kind = excluded.epistemic_kind,
          verification_status = excluded.verification_status,
          reading_time_minutes = excluded.reading_time_minutes,
          word_count = excluded.word_count,
          figure_ids_json = excluded.figure_ids_json,
          event_ids_json = excluded.event_ids_json,
          updated_at = excluded.updated_at`,
        [
          a.id,
          a.slug,
          a.periodId,
          a.title,
          a.subtitle,
          a.timeframe,
          a.location,
          JSON.stringify(a.domains),
          a.epistemicKind,
          a.verificationStatus,
          a.readingTimeMinutes,
          a.wordCount,
          JSON.stringify(a.figureIds),
          JSON.stringify(a.eventIds),
          a.updatedAt,
        ]
      );

      for (let idx = 0; idx < a.sourceIds.length; idx += 1) {
        const sourceId = a.sourceIds[idx];
        await tx.execute(
          `INSERT INTO article_sources (article_id, source_id, citation_order)
           VALUES ($1, $2, $3)
           ON CONFLICT (article_id, source_id) DO UPDATE SET
             citation_order = excluded.citation_order`,
          [a.id, sourceId, idx]
        );
      }
    }
  });

  return corpus;
}
