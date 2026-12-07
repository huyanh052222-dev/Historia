import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Calendar, Layers, Search, Users, X } from 'lucide-react';
import { ARTICLES, EVENTS, FIGURES, PERIODS, getPeriodById } from '../data';
import { EpistemicBadge } from '../components/EpistemicBadge';
import type { ArticleRecord, EpistemicKind, ThematicDomain } from '../types/library';

const ALL_DOMAINS: ThematicDomain[] = [
  'Chính trị & Nhà nước',
  'Quân sự & Bảo vệ lãnh thổ',
  'Kinh tế & Thương mại',
  'Văn hóa & Tôn giáo',
  'Xã hội & Pháp luật',
  'Khảo cổ & Tiền sử',
  'Ngoại giao & Hội nhập',
];

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function extractMatchingSnippet(article: ArticleRecord, normQuery: string): string | null {
  if (!normQuery) return null;
  for (const sec of article.sections) {
    for (const para of sec.paragraphs) {
      if (normalizeText(para).includes(normQuery)) {
        const truncated = para.length > 210 ? `${para.slice(0, 210).trim()}…` : para;
        return `[${sec.title}] ${truncated}`;
      }
    }
  }
  return null;
}

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const periodId = searchParams.get('period') ?? 'all';
  const domain = (searchParams.get('domain') ?? 'all') as 'all' | ThematicDomain;
  const figureId = searchParams.get('figure') ?? 'all';
  const epistemic = (searchParams.get('epistemic') ?? 'all') as 'all' | EpistemicKind;
  const scope = (searchParams.get('type') ?? 'all') as
    | 'all'
    | 'articles'
    | 'events'
    | 'figures'
    | 'periods';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setSearchParams({});
  };

  const normQ = normalizeText(query.trim());

  const matchedArticles = useMemo(() => {
    if (scope !== 'all' && scope !== 'articles') return [];
    return ARTICLES.filter((art) => {
      if (periodId !== 'all' && art.periodId !== periodId) return false;
      if (domain !== 'all' && !art.domains.includes(domain)) return false;
      if (figureId !== 'all' && !art.figureIds.includes(figureId)) return false;
      if (epistemic !== 'all' && art.epistemicKind !== epistemic) return false;
      if (normQ) {
        const fullSectionText = art.sections
          .map((s) => `${s.title} ${s.paragraphs.join(' ')} ${(s.keyPoints ?? []).join(' ')}`)
          .join(' ');
        const haystack = normalizeText(
          `${art.title} ${art.subtitle} ${art.abstract} ${art.timeframe} ${art.location} ${art.domains.join(' ')} ${fullSectionText}`
        );
        if (!haystack.includes(normQ)) return false;
      }
      return true;
    });
  }, [scope, periodId, domain, figureId, epistemic, normQ]);

  const matchedEvents = useMemo(() => {
    if (scope !== 'all' && scope !== 'events') return [];
    return EVENTS.filter((ev) => {
      if (periodId !== 'all' && ev.periodId !== periodId) return false;
      if (domain !== 'all' && !ev.domains.includes(domain)) return false;
      if (figureId !== 'all' && !ev.figureIds.includes(figureId)) return false;
      if (epistemic !== 'all' && ev.epistemicKind !== epistemic) return false;
      if (normQ) {
        const haystack = normalizeText(
          `${ev.title} ${ev.dateLabel} ${ev.location} ${ev.summary} ${ev.significance} ${ev.domains.join(' ')}`
        );
        if (!haystack.includes(normQ)) return false;
      }
      return true;
    });
  }, [scope, periodId, domain, figureId, epistemic, normQ]);

  const matchedFigures = useMemo(() => {
    if (scope !== 'all' && scope !== 'figures') return [];
    if (domain !== 'all') return [];
    return FIGURES.filter((fig) => {
      if (periodId !== 'all' && fig.periodId !== periodId) return false;
      if (figureId !== 'all' && fig.id !== figureId) return false;
      if (epistemic !== 'all' && fig.epistemicKind !== epistemic) return false;
      if (normQ) {
        const haystack = normalizeText(
          `${fig.name} ${(fig.otherNames ?? []).join(' ')} ${fig.role} ${fig.summary} ${fig.biography} ${fig.historiographyNote}`
        );
        if (!haystack.includes(normQ)) return false;
      }
      return true;
    });
  }, [scope, periodId, domain, figureId, epistemic, normQ]);

  const matchedPeriods = useMemo(() => {
    if (scope !== 'all' && scope !== 'periods') return [];
    if (figureId !== 'all' || epistemic !== 'all') return [];
    return PERIODS.filter((p) => {
      if (periodId !== 'all' && p.id !== periodId) return false;
      if (domain !== 'all' && !p.thematicOverview.some((t) => t.domain === domain)) return false;
      if (normQ) {
        const haystack = normalizeText(
          `${p.title} ${p.shortTitle} ${p.timeframe} ${p.summary} ${p.historicalContext} ${p.keyTopics.join(' ')} ${p.dynasties.map((d) => d.name).join(' ')}`
        );
        if (!haystack.includes(normQ)) return false;
      }
      return true;
    });
  }, [scope, periodId, domain, figureId, epistemic, normQ]);

  const totalMatches =
    matchedArticles.length +
    matchedEvents.length +
    matchedFigures.length +
    matchedPeriods.length;

  const hasActiveFilters =
    Boolean(query.trim()) ||
    periodId !== 'all' ||
    domain !== 'all' ||
    figureId !== 'all' ||
    epistemic !== 'all' ||
    scope !== 'all';

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <div className="mb-2 flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <Search className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
          <span className="font-catalog">Tra cứu toàn thư viện</span>
        </div>
        <h1
          className="font-display m-0 text-3xl font-medium tracking-tight sm:text-4xl"
          style={{ color: 'var(--ink-primary)' }}
        >
          Thư mục & Tìm kiếm Toàn văn
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
          Tìm kiếm xuyên suốt toàn bộ nội dung 11 mục bài viết chuyên khảo, niên biểu sự kiện, hồ sơ nhân vật và 10 giai đoạn lịch sử. Hỗ trợ gõ tiếng Việt có dấu hoặc không dấu.
        </p>
      </header>

      {/* Search & Multi-Facet Filter Desk */}
      <section
        aria-label="Thanh tìm kiếm và bộ lọc đa chiều"
        className="mt-6 space-y-4 border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
        }}
      >
        {/* Main Full-Text Search Input */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: 'var(--ink-muted)' }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => updateParam('q', e.target.value)}
            placeholder="Nhập từ khóa (ví dụ: Bạch Đằng, Bộ luật Hồng Đức, Cổ Loa, Đổi Mới, Trần Hưng Đạo)..."
            aria-label="Tìm kiếm toàn văn trong thư viện"
            autoFocus
            className="w-full border py-3 pl-10 pr-10 text-sm sm:text-base"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => updateParam('q', '')}
              aria-label="Xóa từ khóa"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer bg-transparent p-1"
              style={{ color: 'var(--ink-muted)' }}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Multi-Facet Selectors */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="facet-period"
              className="mb-1 block text-xs font-medium"
              style={{ color: 'var(--ink-muted)' }}
            >
              Thời kỳ lịch sử
            </label>
            <select
              id="facet-period"
              value={periodId}
              onChange={(e) => updateParam('period', e.target.value)}
              className="w-full border px-2.5 py-2 text-xs"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border)',
                color: 'var(--ink-primary)',
              }}
            >
              <option value="all">Tất cả 10 thời kỳ</option>
              {PERIODS.map((p) => (
                <option key={p.id} value={p.id}>
                  Chương {p.romanNumeral}: {p.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="facet-domain"
              className="mb-1 block text-xs font-medium"
              style={{ color: 'var(--ink-muted)' }}
            >
              Chủ đề / Lĩnh vực
            </label>
            <select
              id="facet-domain"
              value={domain}
              onChange={(e) => updateParam('domain', e.target.value)}
              className="w-full border px-2.5 py-2 text-xs"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border)',
                color: 'var(--ink-primary)',
              }}
            >
              <option value="all">Tất cả lĩnh vực</option>
              {ALL_DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="facet-figure"
              className="mb-1 block text-xs font-medium"
              style={{ color: 'var(--ink-muted)' }}
            >
              Nhân vật liên quan
            </label>
            <select
              id="facet-figure"
              value={figureId}
              onChange={(e) => updateParam('figure', e.target.value)}
              className="w-full border px-2.5 py-2 text-xs"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border)',
                color: 'var(--ink-primary)',
              }}
            >
              <option value="all">Tất cả nhân vật</option>
              {FIGURES.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="facet-epistemic"
              className="mb-1 block text-xs font-medium"
              style={{ color: 'var(--ink-muted)' }}
            >
              Mức độ kiểm chứng
            </label>
            <select
              id="facet-epistemic"
              value={epistemic}
              onChange={(e) => updateParam('epistemic', e.target.value)}
              className="w-full border px-2.5 py-2 text-xs"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border)',
                color: 'var(--ink-primary)',
              }}
            >
              <option value="all">Tất cả phân loại</option>
              <option value="fact">Sử liệu kiểm chứng</option>
              <option value="hypothesis">Giả thuyết khảo cổ</option>
              <option value="legend">Truyền thuyết & Dã sử</option>
              <option value="debate">Còn tranh luận sử học</option>
            </select>
          </div>
        </div>

        {/* Scope Tabs + Reset */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex flex-wrap gap-1.5 text-xs">
            {(
              [
                ['all', `Tất cả (${totalMatches})`],
                ['articles', `Chuyên khảo (${matchedArticles.length})`],
                ['events', `Sự kiện (${matchedEvents.length})`],
                ['figures', `Nhân vật (${matchedFigures.length})`],
                ['periods', `Giai đoạn (${matchedPeriods.length})`],
              ] as const
            ).map(([val, label]) => {
              const active = scope === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => updateParam('type', val)}
                  className="cursor-pointer border px-2.5 py-1 font-medium transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="cursor-pointer bg-transparent text-xs font-medium hover:underline"
              style={{ color: 'var(--seal)' }}
            >
              Xóa toàn bộ bộ lọc
            </button>
          )}
        </div>
      </section>

      {/* Search Results */}
      <div className="mt-10 space-y-12">
        {totalMatches === 0 ? (
          <div
            className="border p-10 text-center"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
          >
            <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Không tìm thấy mục nào khớp với từ khóa hoặc tổ hợp bộ lọc hiện tại.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-4 cursor-pointer border px-4 py-2 text-xs font-medium"
              style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <>
            {/* Articles Results */}
            {matchedArticles.length > 0 && (
              <section aria-labelledby="search-articles-heading">
                <div className="mb-4 flex items-center gap-2 border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <BookOpen className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <h2
                    id="search-articles-heading"
                    className="font-display m-0 text-xl font-medium"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Bài chuyên khảo ({matchedArticles.length})
                  </h2>
                </div>
                <div className="space-y-3">
                  {matchedArticles.map((art) => {
                    const period = getPeriodById(art.periodId);
                    const snippet = extractMatchingSnippet(art, normQ);
                    return (
                      <article
                        key={art.id}
                        className="border p-5"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          {period && (
                            <span className="font-catalog font-medium" style={{ color: 'var(--accent)' }}>
                              Chương {period.romanNumeral}
                            </span>
                          )}
                          <span className="font-catalog" style={{ color: 'var(--ink-muted)' }}>
                            {art.timeframe}
                          </span>
                          <EpistemicBadge kind={art.epistemicKind} compact />
                        </div>
                        <h3 className="font-display m-0 mt-1.5 text-xl font-medium">
                          <Link
                            to={`/bai-viet/${art.slug}`}
                            className="no-underline hover:underline"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            {art.title}
                          </Link>
                        </h3>
                        <p className="m-0 mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {snippet ?? art.abstract}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Events Results */}
            {matchedEvents.length > 0 && (
              <section aria-labelledby="search-events-heading">
                <div className="mb-4 flex items-center gap-2 border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <Calendar className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <h2
                    id="search-events-heading"
                    className="font-display m-0 text-xl font-medium"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Sự kiện lịch sử ({matchedEvents.length})
                  </h2>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {matchedEvents.map((ev) => {
                    const period = getPeriodById(ev.periodId);
                    const linkedArt = ev.articleId
                      ? ARTICLES.find((a) => a.id === ev.articleId)
                      : undefined;
                    return (
                      <div
                        key={ev.id}
                        className="border p-4"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-catalog font-semibold" style={{ color: 'var(--accent)' }}>
                            {ev.dateLabel}
                          </span>
                          <EpistemicBadge kind={ev.epistemicKind} compact />
                        </div>
                        <h3
                          className="font-display m-0 mt-1 text-base font-medium"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {ev.title}
                        </h3>
                        <p className="m-0 mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {ev.summary}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                          {period && (
                            <Link
                              to={`/giai-doan/${period.slug}`}
                              className="no-underline hover:underline"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              Chương {period.romanNumeral}
                            </Link>
                          )}
                          {linkedArt && (
                            <Link
                              to={`/bai-viet/${linkedArt.slug}`}
                              className="font-medium no-underline hover:underline"
                              style={{ color: 'var(--accent)' }}
                            >
                              Mở chuyên khảo
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Figures Results */}
            {matchedFigures.length > 0 && (
              <section aria-labelledby="search-figures-heading">
                <div className="mb-4 flex items-center gap-2 border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <Users className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <h2
                    id="search-figures-heading"
                    className="font-display m-0 text-xl font-medium"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Nhân vật lịch sử ({matchedFigures.length})
                  </h2>
                </div>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {matchedFigures.map((fig) => (
                    <Link
                      key={fig.id}
                      to={`/nhan-vat?q=${encodeURIComponent(fig.name)}`}
                      className="block border p-4 no-underline transition-colors hover:border-[var(--accent)]"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-medium" style={{ color: 'var(--ink-primary)' }}>
                          {fig.name}
                        </span>
                        <EpistemicBadge kind={fig.epistemicKind} compact />
                      </div>
                      <div className="font-catalog mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {fig.lifespan}
                      </div>
                      <p className="m-0 mt-1.5 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {fig.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Periods Results */}
            {matchedPeriods.length > 0 && (
              <section aria-labelledby="search-periods-heading">
                <div className="mb-4 flex items-center gap-2 border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <Layers className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <h2
                    id="search-periods-heading"
                    className="font-display m-0 text-xl font-medium"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Giai đoạn lịch sử ({matchedPeriods.length})
                  </h2>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {matchedPeriods.map((p) => (
                    <Link
                      key={p.id}
                      to={`/giai-doan/${p.slug}`}
                      className="block border p-4 no-underline transition-colors hover:border-[var(--accent)]"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      <div className="font-catalog text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                        Chương {p.romanNumeral} / {p.timeframe}
                      </div>
                      <div className="font-display mt-1 text-lg font-medium" style={{ color: 'var(--ink-primary)' }}>
                        {p.title}
                      </div>
                      <p className="m-0 mt-1 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {p.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
};
