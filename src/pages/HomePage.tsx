import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Library,
  Search,
} from 'lucide-react';
import { ARTICLES, EVENTS, FIGURES, PERIODS, getArticleById, getPeriodById } from '../data';
import { useLibrary } from '../context/LibraryContext';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { getMediaFor } from '../data/media';
import { EpistemicBadge } from '../components/EpistemicBadge';
import type { ThematicDomain } from '../types/library';

const ACTIVE_DOMAINS: ThematicDomain[] = [
  'Chính trị & Nhà nước',
  'Quân sự & Bảo vệ lãnh thổ',
  'Kinh tế & Thương mại',
  'Văn hóa & Tôn giáo',
  'Xã hội & Pháp luật',
  'Khảo cổ & Tiền sử',
  'Ngoại giao & Hội nhập',
];

export const HomePage: React.FC = () => {
  const { state, isBookmarked, isRead, getReadingProgress } = useLibrary();
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>(PERIODS[0]?.id ?? 'ch-01');

  const selectedPeriod = useMemo(
    () => PERIODS.find((p) => p.id === selectedPeriodId) ?? PERIODS[0],
    [selectedPeriodId]
  );

  const featuredMedia = useMemo(() => {
    const ids = [
      'fig-ho-chi-minh', 'fig-vo-nguyen-giap', 'fig-tran-quoc-tuan', 'fig-phan-boi-chau',
      'evt-chien-thang-bach-dang-1288', 'evt-cach-mang-thang-tam-1945', 'evt-thong-nhat-dat-nuoc-1975',
      'ch-08', 'ch-02',
    ];
    const out: ReturnType<typeof getMediaFor>[number][] = [];
    const seen = new Set<string>();
    for (const id of ids) {
      for (const m of getMediaFor(id)) {
        if (seen.has(m.src)) continue;
        seen.add(m.src);
        out.push(m);
      }
    }
    return out.slice(0, 8);
  }, []);

  // Determine Continue Reading article: last visited or most recently updated progress
  const continueArticle = useMemo(() => {
    if (state.lastVisitedArticleId) {
      const found = getArticleById(state.lastVisitedArticleId);
      if (found) return found;
    }
    const entries = Object.values(state.readingProgress).sort((a, b) =>
      b.lastReadAt.localeCompare(a.lastReadAt)
    );
    if (entries.length > 0) {
      return getArticleById(entries[0].articleId);
    }
    return undefined;
  }, [state.lastVisitedArticleId, state.readingProgress]);

  const continueProgress = continueArticle ? getReadingProgress(continueArticle.id) : undefined;
  const continuePeriod = continueArticle ? getPeriodById(continueArticle.periodId) : undefined;

  // Articles currently in progress (0 < progress < 100 and not marked completed)
  const inProgressArticles = useMemo(() => {
    return Object.values(state.readingProgress)
      .filter((p) => p.progressPercent > 0 && !p.completed && !state.readArticles.includes(p.articleId))
      .sort((a, b) => b.lastReadAt.localeCompare(a.lastReadAt))
      .map((p) => ({
        article: getArticleById(p.articleId),
        progress: p,
      }))
      .filter((item): item is { article: NonNullable<typeof item.article>; progress: typeof item.progress } =>
        Boolean(item.article)
      )
      .slice(0, 4);
  }, [state.readingProgress, state.readArticles]);

  // Recently updated articles (sorted by updatedAt descending, then chapter order)
  const recentArticles = useMemo(() => {
    return [...ARTICLES].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, []);

  const articleCountByPeriod = useMemo(() => {
    const map = new Map<string, number>();
    for (const article of ARTICLES) {
      map.set(article.periodId, (map.get(article.periodId) ?? 0) + 1);
    }
    return map;
  }, []);

  const firstArticle = ARTICLES[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Editorial Opening Masthead */}
      <section
        aria-labelledby="home-title"
        className="grid gap-8 border-b pb-10 lg:grid-cols-12 lg:items-end"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="lg:col-span-8">
          <div className="mb-3 flex items-center gap-2.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
            <span className="font-catalog" style={{ color: 'var(--seal)' }}>
              VN-HIST / I–X
            </span>
            <span>Kho lưu trữ lịch sử cá nhân</span>
          </div>
          <h1
            id="home-title"
            className="font-display m-0 text-3xl font-medium leading-tight tracking-tight sm:text-5xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            Tổng quan Lịch sử Việt Nam
          </h1>
          <p
            className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Không gian đọc chậm và tra cứu hệ thống lịch sử Việt Nam qua mười giai đoạn lớn — từ các nền văn hóa khảo cổ Tiền sử đến công cuộc Đổi Mới hiện đại. Mỗi chuyên khảo phân tách minh bạch giữa sử liệu kiểm chứng, giả thuyết khảo cổ, truyền thuyết dân gian và các vấn đề sử học còn tranh luận.
          </p>
        </div>

        <div
          className="flex flex-col justify-between gap-4 border-l pl-5 lg:col-span-4"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <dl className="m-0 grid grid-cols-2 gap-y-3 text-xs">
            <div>
              <dt style={{ color: 'var(--ink-muted)' }}>Hệ thống chương</dt>
              <dd className="font-catalog m-0 mt-0.5 text-base font-medium" style={{ color: 'var(--ink-primary)' }}>
                {PERIODS.length} giai đoạn
              </dd>
            </div>
            <div>
              <dt style={{ color: 'var(--ink-muted)' }}>Bài chuyên khảo</dt>
              <dd className="font-catalog m-0 mt-0.5 text-base font-medium" style={{ color: 'var(--ink-primary)' }}>
                {ARTICLES.length} bài đọc sâu
              </dd>
            </div>
            <div>
              <dt style={{ color: 'var(--ink-muted)' }}>Mốc sự kiện</dt>
              <dd className="font-catalog m-0 mt-0.5 text-base font-medium" style={{ color: 'var(--ink-primary)' }}>
                {EVENTS.length} sự kiện
              </dd>
            </div>
            <div>
              <dt style={{ color: 'var(--ink-muted)' }}>Hồ sơ nhân vật</dt>
              <dd className="font-catalog m-0 mt-0.5 text-base font-medium" style={{ color: 'var(--ink-primary)' }}>
                {FIGURES.length} nhân vật
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              to="/tim-kiem"
              className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium no-underline transition-colors hover:bg-[var(--bg-subtle)]"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <Search className="h-3.5 w-3.5" />
              <span>Tra cứu toàn thư viện</span>
            </Link>
            <Link
              to="/kho-ca-nhan"
              className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium no-underline transition-colors hover:bg-[var(--bg-subtle)]"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Library className="h-3.5 w-3.5" />
              <span>Bàn nghiên cứu</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Historical Imagery */}
      <section aria-label="Thư viện hình ảnh nổi bật" className="mt-10">
        <HistoricalMedia
          media={featuredMedia}
          entityLabel="Tinh hoa tư liệu hình ảnh"
          variant="grid"
        />
      </section>

      {/* Continue Reading Band */}
      <section aria-label="Tiếp tục đọc" className="mt-8">
        {continueArticle ? (
          <div
            className="noel-card flex flex-col justify-between gap-5 border p-5 sm:flex-row sm:items-center sm:p-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium" style={{ color: 'var(--accent)' }}>
                  Tiếp tục đọc
                </span>
                {continuePeriod && (
                  <span className="font-catalog" style={{ color: 'var(--ink-muted)' }}>
                    Chương {continuePeriod.romanNumeral} — {continuePeriod.shortTitle}
                  </span>
                )}
              </div>
              <h2
                className="font-display m-0 text-xl font-medium leading-snug sm:text-2xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                <Link
                  to={`/bai-viet/${continueArticle.slug}`}
                  className="no-underline hover:underline"
                  style={{ color: 'inherit' }}
                >
                  {continueArticle.title}
                </Link>
              </h2>
              <div className="flex max-w-md items-center gap-3 pt-1">
                <div
                  className="h-1.5 flex-1 overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-subtle)' }}
                >
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `${continueProgress?.progressPercent ?? 0}%`,
                      backgroundColor: 'var(--accent)',
                    }}
                  />
                </div>
                <span
                  className="font-catalog shrink-0 text-xs font-medium"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {continueProgress?.progressPercent ?? 0}% đã đọc
                </span>
              </div>
            </div>
            <div className="shrink-0">
              <Link
                to={`/bai-viet/${continueArticle.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white no-underline transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <BookOpen className="h-4 w-4" />
                <span>Mở lại bài đọc</span>
              </Link>
            </div>
          </div>
        ) : (
          firstArticle && (
            <div
              className="noel-card flex flex-col justify-between gap-4 border p-5 sm:flex-row sm:items-center sm:p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="space-y-1">
                <p className="m-0 text-xs font-medium" style={{ color: 'var(--accent)' }}>
                  Gợi ý khởi đầu đọc theo tiến trình lịch sử
                </p>
                <h2
                  className="font-display m-0 text-xl font-medium"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {firstArticle.title}
                </h2>
                <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  Tiến độ đọc và vị trí dừng của bạn sẽ được tự động lưu lại trên thiết bị này.
                </p>
              </div>
              <Link
                to={`/bai-viet/${firstArticle.slug}`}
                className="inline-flex shrink-0 items-center gap-2 px-4 py-2.5 text-sm font-medium text-white no-underline transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <BookOpen className="h-4 w-4" />
                <span>Bắt đầu từ Chương I</span>
              </Link>
            </div>
          )
        )}
      </section>

      {/* Interactive 10-Period Chronological Overview Timeline */}
      <section aria-labelledby="timeline-overview-heading" className="mt-14">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="timeline-overview-heading"
              className="font-display m-0 text-2xl font-medium"
              style={{ color: 'var(--ink-primary)' }}
            >
              Trục tiến trình 10 giai đoạn lịch sử
            </h2>
            <p className="m-0 mt-1 text-sm" style={{ color: 'var(--ink-muted)' }}>
              Chọn một giai đoạn trên trục thời gian để xem tóm lược nhanh hoặc đi vào hồ sơ đầy đủ.
            </p>
          </div>
          <Link
            to="/dong-thoi-gian"
            className="text-xs font-medium no-underline hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            Xem toàn bộ dòng thời gian sự kiện
          </Link>
        </div>

        {/* Horizontal Interactive Rail */}
        <div
          className="archival-scroll flex gap-1.5 overflow-x-auto border-b pb-3"
          role="tablist"
          aria-label="Chọn giai đoạn lịch sử"
          style={{ borderColor: 'var(--border)' }}
        >
          {PERIODS.map((period) => {
            const active = selectedPeriod?.id === period.id;
            return (
              <button
                key={period.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedPeriodId(period.id)}
                className="flex min-w-[148px] shrink-0 cursor-pointer flex-col items-start border px-3 py-2.5 text-left transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                }}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className="font-catalog text-xs font-semibold"
                    style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
                  >
                    Chương {period.romanNumeral}
                  </span>
                  {period.epistemicWarning && (
                    <span
                      title="Có lưu ý về mức độ kiểm chứng sử liệu"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--seal)' }}
                    />
                  )}
                </div>
                <span
                  className="mt-1 line-clamp-1 text-xs font-medium"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {period.shortTitle}
                </span>
                <span
                  className="font-catalog mt-0.5 text-[11px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {period.timeframe}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Period Preview Panel */}
        {selectedPeriod && (
          <div
            role="tabpanel"
            className="grid gap-6 border border-t-0 p-5 sm:p-6 lg:grid-cols-12"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="space-y-3 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="font-catalog text-xs font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  Chương {selectedPeriod.romanNumeral} / {selectedPeriod.timeframe}
                </span>
                <EpistemicBadge status={selectedPeriod.verificationStatus} />
              </div>
              <h3
                className="font-display m-0 text-xl font-medium sm:text-2xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                {selectedPeriod.title}
              </h3>
              <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {selectedPeriod.summary}
              </p>
              {selectedPeriod.epistemicWarning && (
                <p
                  className="m-0 flex items-start gap-2 border-l-2 pl-3 text-xs leading-relaxed"
                  style={{
                    borderColor: 'var(--seal)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--seal)' }} />
                  <span>{selectedPeriod.epistemicWarning}</span>
                </p>
              )}
            </div>

            <div
              className="flex flex-col justify-between gap-4 border-t pt-4 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <h4 className="m-0 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  Trọng tâm nghiên cứu
                </h4>
                <ul className="mt-2 space-y-1.5 pl-4 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  {selectedPeriod.keyTopics.slice(0, 4).map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
              <Link
                to={`/giai-doan/${selectedPeriod.slug}`}
                className="inline-flex items-center justify-center border px-4 py-2 text-xs font-medium no-underline transition-colors hover:bg-[var(--accent-soft)]"
                style={{
                  borderColor: 'var(--accent)',
                  color: 'var(--accent)',
                }}
              >
                Vào hồ sơ Chương {selectedPeriod.romanNumeral}
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Catalog Grid of All 10 Chapters */}
      <section aria-labelledby="chapters-grid-heading" className="mt-16">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--border)' }}>
          <h2
            id="chapters-grid-heading"
            className="font-display m-0 text-2xl font-medium"
            style={{ color: 'var(--ink-primary)' }}
          >
            Thư mục 10 chương lịch sử Việt Nam
          </h2>
          <span className="font-catalog text-xs" style={{ color: 'var(--ink-muted)' }}>
            CH-01 — CH-10
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PERIODS.map((period) => {
            const count = articleCountByPeriod.get(period.id) ?? 0;
            return (
              <Link
                key={period.id}
                to={`/giai-doan/${period.slug}`}
                className="noel-card group flex flex-col justify-between border p-5 no-underline transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span
                      className="font-catalog text-xs font-semibold"
                      style={{ color: 'var(--accent)' }}
                    >
                      Chương {period.romanNumeral}
                    </span>
                    <span
                      className="font-catalog text-xs"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {period.timeframe}
                    </span>
                  </div>

                  <h3
                    className="font-display m-0 text-lg font-medium leading-snug group-hover:underline sm:text-xl"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {period.title}
                  </h3>

                  <p
                    className="mt-2 line-clamp-2 text-sm leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {period.summary}
                  </p>
                </div>

                <div
                  className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex items-center gap-3" style={{ color: 'var(--ink-muted)' }}>
                    <span className="font-catalog">{count} chuyên khảo</span>
                    <span className="font-catalog">{period.dynasties.length} triều đại / giai đoạn</span>
                  </div>
                  {period.epistemicWarning ? (
                    <span className="text-[11px] font-medium" style={{ color: 'var(--seal)' }}>
                      Có lưu ý sử liệu
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium" style={{ color: 'var(--accent)' }}>
                      Xem giai đoạn
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bottom Two-Column Section: Active Topics & In-Progress + Recently Added Articles */}
      <section className="mt-16 grid gap-10 lg:grid-cols-12">
        {/* Left: In-progress & Thematic Research Domains */}
        <div className="space-y-8 lg:col-span-4">
          {inProgressArticles.length > 0 && (
            <div>
              <h2
                className="font-display m-0 mb-3 text-xl font-medium"
                style={{ color: 'var(--ink-primary)' }}
              >
                Đang đọc dở
              </h2>
              <div className="space-y-2.5">
                {inProgressArticles.map(({ article, progress }) => (
                  <Link
                    key={article.id}
                    to={`/bai-viet/${article.slug}`}
                    className="noel-card block border p-3.5 no-underline transition-colors hover:border-[var(--accent)]"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <div
                      className="font-display text-sm font-medium leading-snug"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {article.title}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <div
                        className="h-1 flex-1"
                        style={{ backgroundColor: 'var(--bg-subtle)' }}
                      >
                        <div
                          className="h-full"
                          style={{
                            width: `${progress.progressPercent}%`,
                            backgroundColor: 'var(--accent)',
                          }}
                        />
                      </div>
                      <span
                        className="font-catalog text-[11px]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {progress.progressPercent}%
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="mb-3 flex items-center gap-2">
              <Compass className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <h2
                className="font-display m-0 text-xl font-medium"
                style={{ color: 'var(--ink-primary)' }}
              >
                Chủ đề nghiên cứu
              </h2>
            </div>
            <p className="m-0 mb-3 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Lọc nhanh bài viết và sự kiện theo lát cắt chuyên ngành.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ACTIVE_DOMAINS.map((domain) => (
                <Link
                  key={domain}
                  to={`/tim-kiem?domain=${encodeURIComponent(domain)}`}
                  className="border px-2.5 py-1.5 text-xs no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {domain}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Recently Added / Deep Articles Ledger */}
        <div className="lg:col-span-8">
          <div
            className="mb-4 flex items-baseline justify-between border-b pb-3"
            style={{ borderColor: 'var(--border)' }}
          >
            <h2
              className="font-display m-0 text-2xl font-medium"
              style={{ color: 'var(--ink-primary)' }}
            >
              Bài chuyên khảo mới cập nhật
            </h2>
            <Link
              to="/tim-kiem"
              className="text-xs font-medium no-underline hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              Lọc & tìm tất cả
            </Link>
          </div>

          <ul className="m-0 list-none divide-y p-0" style={{ borderColor: 'var(--border)' }}>
            {recentArticles.map((article) => {
              const period = getPeriodById(article.periodId);
              const progress = getReadingProgress(article.id);
              const read = isRead(article.id);
              const bookmarked = isBookmarked(article.id);

              return (
                <li
                  key={article.id}
                  className="py-4 first:pt-1"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {period && (
                      <Link
                        to={`/giai-doan/${period.slug}`}
                        className="font-catalog font-medium no-underline hover:underline"
                        style={{ color: 'var(--accent)' }}
                      >
                        Chương {period.romanNumeral}
                      </Link>
                    )}
                    <span className="font-catalog" style={{ color: 'var(--ink-muted)' }}>
                      {article.timeframe}
                    </span>
                    <EpistemicBadge kind={article.epistemicKind} compact />
                    {read && (
                      <span
                        className="inline-flex items-center gap-1 text-xs font-medium"
                        style={{ color: 'var(--ep-fact-fg)' }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đã đọc
                      </span>
                    )}
                    {bookmarked && (
                      <Bookmark
                        className="h-3.5 w-3.5 fill-current"
                        style={{ color: 'var(--accent)' }}
                        aria-label="Đã đánh dấu"
                      />
                    )}
                  </div>

                  <h3 className="font-display m-0 mt-1.5 text-lg font-medium leading-snug">
                    <Link
                      to={`/bai-viet/${article.slug}`}
                      className="no-underline hover:underline"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p
                    className="m-0 mt-1 line-clamp-2 text-sm leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {article.abstract}
                  </p>

                  <div
                    className="mt-2.5 flex flex-wrap items-center gap-4 text-xs"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readingTimeMinutes} phút đọc
                    </span>
                    <span className="font-catalog">{article.wordCount.toLocaleString('vi-VN')} từ</span>
                    <span className="font-catalog">Cập nhật {article.updatedAt}</span>
                    {progress && progress.progressPercent > 0 && !read && (
                      <span className="font-catalog font-medium" style={{ color: 'var(--accent)' }}>
                        Đang đọc {progress.progressPercent}%
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
};
