import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLES, EVENTS, FIGURES, PERIODS, SOURCES } from '../../src/data/index.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '../src/data');
const outPath = path.join(outDir, 'corpus-seed.json');

const TIER_TO_CATEGORY: Record<string, string> = {
  primary_chronicle: 'Sử liệu gốc',
  institute_research: 'Công trình nghiên cứu học thuật',
  academic_monograph: 'Công trình nghiên cứu học thuật',
  scholarly_journal: 'Công trình nghiên cứu học thuật',
  museum_archive: 'Tài liệu lưu trữ',
  official_education: 'Tài liệu giáo dục',
};

// Derive periodIds for each source from periods, articles, figures, events
const sourcePeriodsMap = new Map<string, Set<string>>();
for (const source of SOURCES) {
  sourcePeriodsMap.set(source.id, new Set<string>());
}
for (const period of PERIODS) {
  for (const sid of period.primarySourceIds ?? []) {
    sourcePeriodsMap.get(sid)?.add(period.id);
  }
}
for (const article of ARTICLES) {
  for (const sid of article.sourceIds ?? []) {
    sourcePeriodsMap.get(sid)?.add(article.periodId);
  }
}
for (const figure of FIGURES) {
  for (const sid of figure.sourceIds ?? []) {
    sourcePeriodsMap.get(sid)?.add(figure.periodId);
  }
}
for (const ev of EVENTS) {
  for (const sid of ev.sourceIds ?? []) {
    sourcePeriodsMap.get(sid)?.add(ev.periodId);
  }
}

const seedData = {
  generatedAt: new Date().toISOString(),
  periods: PERIODS.map((p) => ({
    id: p.id,
    chapterNumber: p.chapterNumber,
    romanNumeral: p.romanNumeral,
    slug: p.slug,
    title: p.title,
    shortTitle: p.shortTitle,
    timeframe: p.timeframe,
    dynastyIds: p.dynasties.map((d) => d.id),
    primarySourceIds: p.primarySourceIds,
  })),
  sources: SOURCES.map((s) => {
    const ext = s as unknown as Record<string, unknown>;
    const explicitPeriodIds = Array.isArray(ext.periodIds) ? (ext.periodIds as string[]) : [];
    const derivedPeriodIds = Array.from(sourcePeriodsMap.get(s.id) ?? []);
    const periodIds = Array.from(new Set([...explicitPeriodIds, ...derivedPeriodIds]));
    return {
      id: s.id,
      title: s.title,
      shortTitle: s.shortTitle,
      authorsOrInstitution: s.authorsOrInstitution,
      originalPeriod: s.originalPeriod ?? null,
      publicationInfo: s.publicationInfo,
      publisher: typeof ext.publisher === 'string' ? ext.publisher : '',
      publicationYear: typeof ext.publicationYear === 'string' ? ext.publicationYear : '',
      tier: s.tier,
      sourceCategory:
        typeof ext.sourceCategory === 'string' && ext.sourceCategory.length > 0
          ? ext.sourceCategory
          : (TIER_TO_CATEGORY[s.tier] ?? 'Tài liệu tham khảo bổ trợ'),
      isPrimary: Boolean(s.isPrimary),
      url: s.url ?? null,
      verificationStatus: s.verificationStatus,
      copyrightStatus:
        typeof ext.copyrightStatus === 'string' && ext.copyrightStatus.length > 0
          ? ext.copyrightStatus
          : 'Chỉ lưu thư mục tham chiếu học thuật; không tái bản toàn văn tài liệu có bản quyền.',
      usageTerms:
        typeof ext.usageTerms === 'string' && ext.usageTerms.length > 0
          ? ext.usageTerms
          : 'Sử dụng mục đích tra cứu và nghiên cứu lịch sử phi thương mại; cần trích dẫn rõ xuất xứ khi đối chiếu.',
      accessedAt:
        typeof ext.accessedAt === 'string' && ext.accessedAt.length > 0
          ? ext.accessedAt
          : '2026-12-07',
      periodIds,
      notes: s.notes,
      recommendedCheckAction: s.recommendedCheckAction,
    };
  }),
  articles: ARTICLES.map((a) => ({
    id: a.id,
    slug: a.slug,
    periodId: a.periodId,
    title: a.title,
    subtitle: a.subtitle,
    timeframe: a.timeframe,
    location: a.location,
    domains: a.domains,
    epistemicKind: a.epistemicKind,
    verificationStatus: a.verificationStatus,
    readingTimeMinutes: a.readingTimeMinutes,
    wordCount: a.wordCount,
    updatedAt: a.updatedAt,
    sourceIds: a.sourceIds,
    figureIds: a.figureIds,
    eventIds: a.eventIds,
  })),
  figures: FIGURES.map((f) => ({
    id: f.id,
    name: f.name,
    periodId: f.periodId,
    sourceIds: f.sourceIds,
    relatedArticleIds: f.relatedArticleIds,
  })),
  events: EVENTS.map((e) => ({
    id: e.id,
    title: e.title,
    periodId: e.periodId,
    articleId: e.articleId ?? null,
    figureIds: e.figureIds,
    sourceIds: e.sourceIds,
  })),
};

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(seedData, null, 2), 'utf8');
console.log(
  `Synced corpus-seed.json: ${seedData.periods.length} periods, ${seedData.sources.length} sources, ${seedData.articles.length} articles, ${seedData.figures.length} figures, ${seedData.events.length} events`
);
