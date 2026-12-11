import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Landmark,
  MapPin,
  Users,
} from 'lucide-react';
import { ARTICLES, EVENTS, FIGURES, PERIODS, getPeriodBySlug, getSourceById } from '../data';
import { useLibrary } from '../context/LibraryContext';
import { EpistemicBadge } from '../components/EpistemicBadge';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { getMediaFor } from '../data/media';
import { SourceList } from '../components/SourceList';
import type { EpistemicKind, SourceRecord } from '../types/library';

export const PeriodDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isBookmarked, isRead, getReadingProgress, discoverEntity } = useLibrary();
  const [eventFilter, setEventFilter] = useState<'all' | EpistemicKind>('all');

  const period = slug ? getPeriodBySlug(slug) : undefined;

  useEffect(() => {
    if (period) {
      discoverEntity('period', period.id, period.id, period.title);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period?.id]);

  const periodIndex = useMemo(
    () => (period ? PERIODS.findIndex((p) => p.id === period.id) : -1),
    [period]
  );
  const prevPeriod = periodIndex > 0 ? PERIODS[periodIndex - 1] : undefined;
  const nextPeriod =
    periodIndex >= 0 && periodIndex < PERIODS.length - 1 ? PERIODS[periodIndex + 1] : undefined;

  const periodArticles = useMemo(
    () => (period ? ARTICLES.filter((a) => a.periodId === period.id) : []),
    [period]
  );

  const periodEvents = useMemo(() => {
    if (!period) return [];
    const list = EVENTS.filter((e) => e.periodId === period.id).sort(
      (a, b) => a.sortYear - b.sortYear
    );
    return eventFilter === 'all' ? list : list.filter((e) => e.epistemicKind === eventFilter);
  }, [period, eventFilter]);

  const periodFigures = useMemo(
    () => (period ? FIGURES.filter((f) => f.periodId === period.id) : []),
    [period]
  );

  // Period header gallery: own media + imagery from its events & figures,
  // so every chapter page stays visual even when the chapter has no direct match.
  const periodMedia = useMemo(() => {
    if (!period) return [];
    const ids = [
      period.id,
      ...EVENTS.filter((e) => e.periodId === period.id).map((e) => e.id),
      ...FIGURES.filter((f) => f.periodId === period.id).map((f) => f.id),
    ];
    const seen = new Set<string>();
    const out = [] as ReturnType<typeof getMediaFor>;
    for (const id of ids) {
      for (const m of getMediaFor(id)) {
        if (seen.has(m.src)) continue;
        seen.add(m.src);
        out.push(m);
      }
    }
    return out.slice(0, 12);
  }, [period]);

  const periodSources = useMemo(() => {
    if (!period) return [];
    return period.primarySourceIds
      .map((id) => getSourceById(id))
      .filter((s): s is SourceRecord => Boolean(s));
  }, [period]);

  if (!period) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-2xl font-medium" style={{ color: 'var(--ink-primary)' }}>
          Không tìm thấy giai đoạn lịch sử
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Đường dẫn bạn truy cập không khớp với chương nào trong hệ thống 10 giai đoạn của thư viện.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block border px-4 py-2 text-sm font-medium no-underline"
          style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
        >
          Quay về Trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Breadcrumb & Chapter Navigation */}
      <div
        className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-4 text-xs"
        style={{ borderColor: 'var(--border)' }}
      >
        <nav aria-label="Đường dẫn" className="flex items-center gap-2" style={{ color: 'var(--ink-muted)' }}>
          <Link to="/" className="no-underline hover:underline" style={{ color: 'var(--ink-secondary)' }}>
            Trang chủ
          </Link>
          <span>/</span>
          <span className="font-catalog" style={{ color: 'var(--ink-primary)' }}>
            Chương {period.romanNumeral}
          </span>
        </nav>

        <div className="flex items-center gap-3">
          {prevPeriod && (
            <Link
              to={`/giai-doan/${prevPeriod.slug}`}
              className="inline-flex items-center gap-1 no-underline hover:underline"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Chương {prevPeriod.romanNumeral}</span>
            </Link>
          )}
          {nextPeriod && (
            <Link
              to={`/giai-doan/${nextPeriod.slug}`}
              className="inline-flex items-center gap-1 no-underline hover:underline"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <span>Chương {nextPeriod.romanNumeral}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Period Header & Context */}
      <header className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <span className="font-catalog text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              Chương {period.romanNumeral} / {period.id.toUpperCase()}
            </span>
            <span className="font-catalog text-xs" style={{ color: 'var(--ink-muted)' }}>
              {period.timeframe}
            </span>
            <EpistemicBadge status={period.verificationStatus} />
          </div>

          <h1
            className="font-display m-0 text-3xl font-medium leading-tight tracking-tight sm:text-4xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            {period.title}
          </h1>

          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {period.summary}
          </p>

          <div
            className="mt-6 border-t pt-5 text-sm leading-8"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-primary)' }}
          >
            <h2 className="m-0 mb-2 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              Bối cảnh lịch sử tổng quát
            </h2>
            <p className="m-0">{period.historicalContext}</p>
          </div>

          <HistoricalMedia
            className="mt-6"
            media={periodMedia}
            entityLabel={period.title}
            variant="grid"
          />

          {period.epistemicWarning && (
            <aside
              className="mt-6 flex items-start gap-3 border-l-2 px-4 py-3.5 text-sm leading-relaxed"
              style={{
                borderLeftColor: 'var(--seal)',
                backgroundColor: 'var(--seal-soft)',
                color: 'var(--ink-primary)',
              }}
            >
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: 'var(--seal)' }}
              />
              <div>
                <div className="mb-1 text-xs font-semibold" style={{ color: 'var(--seal)' }}>
                  Lưu ý phương pháp luận & Kiểm chứng sử liệu
                </div>
                <p className="m-0 text-xs leading-relaxed sm:text-sm">{period.epistemicWarning}</p>
              </div>
            </aside>
          )}
        </div>

        {/* Right Sidebar: Key Topics of this Period */}
        <aside
          className="border p-5 lg:col-span-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
          }}
        >
          <h2 className="font-display m-0 text-lg font-medium" style={{ color: 'var(--ink-primary)' }}>
            Chủ đề trọng tâm giai đoạn
          </h2>
          <ul className="mt-3 space-y-2 pl-4 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {period.keyTopics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <div
            className="mt-5 grid grid-cols-3 gap-2 border-t pt-4 text-center text-xs"
            style={{ borderColor: 'var(--border)' }}
          >
            <div>
              <div className="font-catalog text-base font-medium" style={{ color: 'var(--ink-primary)' }}>
                {periodArticles.length}
              </div>
              <div style={{ color: 'var(--ink-muted)' }}>Bài viết</div>
            </div>
            <div>
              <div className="font-catalog text-base font-medium" style={{ color: 'var(--ink-primary)' }}>
                {periodEvents.length}
              </div>
              <div style={{ color: 'var(--ink-muted)' }}>Sự kiện</div>
            </div>
            <div>
              <div className="font-catalog text-base font-medium" style={{ color: 'var(--ink-primary)' }}>
                {periodFigures.length}
              </div>
              <div style={{ color: 'var(--ink-muted)' }}>Nhân vật</div>
            </div>
          </div>
        </aside>
      </header>

      {/* Deep Articles in this Period */}
      <section aria-labelledby="period-articles-heading" className="mt-14">
        <div
          className="mb-5 flex items-center gap-2 border-b pb-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <BookOpen className="h-5 w-5" style={{ color: 'var(--accent)' }} />
          <h2
            id="period-articles-heading"
            className="font-display m-0 text-2xl font-medium"
            style={{ color: 'var(--ink-primary)' }}
          >
            Chuyên khảo nghiên cứu sâu
          </h2>
        </div>

        {periodArticles.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
            Chưa có bài chuyên khảo nào trong giai đoạn này.
          </p>
        ) : (
          <div className="space-y-4">
            {periodArticles.map((article) => {
              const progress = getReadingProgress(article.id);
              const read = isRead(article.id);
              const bookmarked = isBookmarked(article.id);

              return (
                <article
                  key={article.id}
                  className="border p-5 sm:p-6"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-catalog" style={{ color: 'var(--accent)' }}>
                      {article.timeframe}
                    </span>
                    <EpistemicBadge kind={article.epistemicKind} />
                    {read && (
                      <span
                        className="inline-flex items-center gap-1 font-medium"
                        style={{ color: 'var(--ep-fact-fg)' }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đã đọc xong
                      </span>
                    )}
                    {bookmarked && (
                      <Bookmark
                        className="h-3.5 w-3.5 fill-current"
                        style={{ color: 'var(--accent)' }}
                      />
                    )}
                  </div>

                  <h3 className="font-display m-0 mt-2 text-2xl font-medium leading-snug">
                    <Link
                      to={`/bai-viet/${article.slug}`}
                      className="no-underline hover:underline"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="m-0 mt-1 text-sm italic" style={{ color: 'var(--ink-muted)' }}>
                    {article.subtitle}
                  </p>

                  <p
                    className="m-0 mt-3 text-sm leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {article.abstract}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div
                      className="flex flex-wrap items-center gap-4 text-xs"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {article.readingTimeMinutes} phút đọc
                      </span>
                      <span className="font-catalog">
                        {article.wordCount.toLocaleString('vi-VN')} từ
                      </span>
                      <span>12 mục cấu trúc chuẩn</span>
                      {progress && progress.progressPercent > 0 && !read && (
                        <span className="font-catalog font-medium" style={{ color: 'var(--accent)' }}>
                          Tiến độ {progress.progressPercent}%
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/bai-viet/${article.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white no-underline transition-opacity hover:opacity-90"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{progress && progress.progressPercent > 0 ? 'Đọc tiếp chuyên khảo' : 'Đọc toàn văn chuyên khảo'}</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Thematic Domains (Chính trị, Kinh tế, Văn hóa, Xã hội...) */}
      {period.thematicOverview.length > 0 && (
        <section aria-labelledby="period-themes-heading" className="mt-14">
          <h2
            id="period-themes-heading"
            className="font-display m-0 mb-5 border-b pb-3 text-2xl font-medium"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-primary)' }}
          >
            Phân tích theo lĩnh vực (Chính trị, Kinh tế, Văn hóa, Xã hội)
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {period.thematicOverview.map((item) => (
              <div
                key={item.domain}
                className="border p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <h3 className="m-0 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                  {item.domain}
                </h3>
                <p
                  className="m-0 mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Dynasties / Regimes List */}
      {period.dynasties.length > 0 && (
        <section aria-labelledby="period-dynasties-heading" className="mt-14">
          <div
            className="mb-5 flex items-center gap-2 border-b pb-3"
            style={{ borderColor: 'var(--border)' }}
          >
            <Landmark className="h-5 w-5" style={{ color: 'var(--accent)' }} />
            <h2
              id="period-dynasties-heading"
              className="font-display m-0 text-2xl font-medium"
              style={{ color: 'var(--ink-primary)' }}
            >
              Danh sách triều đại & Thể chế tiêu biểu
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {period.dynasties.map((dynasty) => (
              <div
                key={dynasty.id}
                className="border p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    className="font-display m-0 text-lg font-medium"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {dynasty.name}
                  </h3>
                  <EpistemicBadge kind={dynasty.epistemicKind} compact />
                </div>

                <div
                  className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <span className="font-catalog">{dynasty.timeframe}</span>
                  {dynasty.capital && <span>Kinh đô / Trung tâm: {dynasty.capital}</span>}
                  {dynasty.founder && <span>Người khởi lập: {dynasty.founder}</span>}
                </div>

                <p
                  className="m-0 mt-3 text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {dynasty.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interactive Period Event Timeline */}
      <section aria-labelledby="period-timeline-heading" className="mt-14">
        <div
          className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5" style={{ color: 'var(--accent)' }} />
            <h2
              id="period-timeline-heading"
              className="font-display m-0 text-2xl font-medium"
              style={{ color: 'var(--ink-primary)' }}
            >
              Dòng thời gian sự kiện giai đoạn
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs">
            {(
              [
                ['all', 'Tất cả'],
                ['fact', 'Kiểm chứng'],
                ['hypothesis', 'Giả thuyết'],
                ['legend', 'Truyền thuyết'],
                ['debate', 'Tranh luận'],
              ] as const
            ).map(([val, label]) => {
              const active = eventFilter === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setEventFilter(val)}
                  className="cursor-pointer border px-2.5 py-1 transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {periodEvents.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
            Không có sự kiện nào khớp bộ lọc mức độ kiểm chứng này trong giai đoạn.
          </p>
        ) : (
          <ol
            className="relative m-0 list-none space-y-6 border-l pl-6"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            {periodEvents.map((ev) => {
              const linkedArticle = ev.articleId
                ? ARTICLES.find((a) => a.id === ev.articleId)
                : undefined;

              return (
                <li key={ev.id} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--accent)',
                    }}
                    aria-hidden="true"
                  />
                  <div
                    className="border p-4 sm:p-5"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-catalog font-semibold" style={{ color: 'var(--accent)' }}>
                        {ev.dateLabel}
                      </span>
                      <span className="inline-flex items-center gap-1" style={{ color: 'var(--ink-muted)' }}>
                        <MapPin className="h-3 w-3" />
                        {ev.location}
                      </span>
                      <EpistemicBadge kind={ev.epistemicKind} compact />
                    </div>

                    <h3
                      className="font-display m-0 mt-1.5 text-lg font-medium"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {ev.title}
                    </h3>

                    <p
                      className="m-0 mt-2 text-sm leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {ev.summary}
                    </p>

                    <p
                      className="m-0 mt-2 border-l-2 pl-3 text-xs leading-relaxed"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-muted)' }}
                    >
                      <strong style={{ color: 'var(--ink-secondary)' }}>Ý nghĩa:</strong> {ev.significance}
                    </p>

                    {linkedArticle && (
                      <div className="mt-3">
                        <Link
                          to={`/bai-viet/${linkedArticle.slug}`}
                          className="text-xs font-medium no-underline hover:underline"
                          style={{ color: 'var(--accent)' }}
                        >
                          Đọc chuyên khảo liên quan: {linkedArticle.title}
                        </Link>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {/* Notable Historical Figures */}
      {periodFigures.length > 0 && (
        <section aria-labelledby="period-figures-heading" className="mt-14">
          <div
            className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b pb-3"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" style={{ color: 'var(--accent)' }} />
              <h2
                id="period-figures-heading"
                className="font-display m-0 text-2xl font-medium"
                style={{ color: 'var(--ink-primary)' }}
              >
                Nhân vật lịch sử tiêu biểu
              </h2>
            </div>
            <Link
              to={`/nhan-vat?period=${period.id}`}
              className="text-xs font-medium no-underline hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              Mở trong danh bạ nhân vật
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {periodFigures.map((fig) => (
              <div
                key={fig.id}
                className="noel-card flex flex-col justify-between border p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className="font-display m-0 text-lg font-medium"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {fig.name}
                    </h3>
                    <EpistemicBadge kind={fig.epistemicKind} compact />
                  </div>
                  <div className="font-catalog mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {fig.lifespan}
                  </div>
                  <div className="mt-1 text-xs font-medium" style={{ color: 'var(--accent)' }}>
                    {fig.role}
                  </div>
                  <p
                    className="m-0 mt-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {fig.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                  <Link
                    to={`/nhan-vat?period=${period.id}&q=${encodeURIComponent(fig.name)}`}
                    className="text-xs font-medium no-underline hover:underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    Xem tiểu sử & nhận định sử học
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Period Primary & Reference Sources */}
      {periodSources.length > 0 && (
        <section aria-labelledby="period-sources-heading" className="mt-14">
          <h2
            id="period-sources-heading"
            className="font-display m-0 mb-5 border-b pb-3 text-2xl font-medium"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-primary)' }}
          >
            Thư mục tư liệu trọng yếu của giai đoạn
          </h2>
          <SourceList sources={periodSources} />
        </section>
      )}
    </div>
  );
};
