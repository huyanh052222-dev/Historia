import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownUp, BookOpen, Calendar, MapPin, Search, Users } from 'lucide-react';
import { ARTICLES, EVENTS, PERIODS, getFigureById, getPeriodById } from '../data';
import { EpistemicBadge } from '../components/EpistemicBadge';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { getMediaFor } from '../data/media';
import { useLibrary } from '../context/LibraryContext';
import type { EpistemicKind } from '../types/library';

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export const TimelinePage: React.FC = () => {
  const { discoverEntity, isEntityDiscovered } = useLibrary();
  const [periodId, setPeriodId] = useState<string>('all');
  const [epistemic, setEpistemic] = useState<'all' | EpistemicKind>('all');
  const [query, setQuery] = useState('');
  const [descending, setDescending] = useState(false);

  const filteredEvents = useMemo(() => {
    const normQ = normalizeText(query.trim());
    const list = EVENTS.filter((ev) => {
      if (periodId !== 'all' && ev.periodId !== periodId) return false;
      if (epistemic !== 'all' && ev.epistemicKind !== epistemic) return false;
      if (normQ) {
        const haystack = normalizeText(
          `${ev.title} ${ev.dateLabel} ${ev.location} ${ev.summary} ${ev.significance} ${ev.domains.join(' ')}`
        );
        if (!haystack.includes(normQ)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) =>
      descending ? b.sortYear - a.sortYear : a.sortYear - b.sortYear
    );
  }, [periodId, epistemic, query, descending]);

  const countsByKind = useMemo(() => {
    const counts: Record<EpistemicKind, number> = {
      fact: 0,
      hypothesis: 0,
      legend: 0,
      debate: 0,
    };
    for (const ev of EVENTS) {
      counts[ev.epistemicKind] += 1;
    }
    return counts;
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Page Header */}
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <div className="mb-2 flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
          <span className="font-catalog">Niên biểu tổng hợp</span>
        </div>
        <h1
          className="font-display m-0 text-3xl font-medium tracking-tight sm:text-4xl"
          style={{ color: 'var(--ink-primary)' }}
        >
          Dòng thời gian Lịch sử Việt Nam
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
          Hệ thống các mốc sự kiện trọng yếu từ văn hóa khảo cổ Tiền sử đến hiện đại. Bộ lọc cho phép tách riêng dữ kiện sử liệu kiểm chứng với giả thuyết khảo cổ, truyền thuyết và vấn đề còn tranh luận.
        </p>
      </header>

      {/* Filters Toolbar */}
      <section
        aria-label="Bộ lọc dòng thời gian"
        className="mt-6 space-y-4 border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="grid gap-3 md:grid-cols-12">
          {/* Keyword Search */}
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Lọc theo tên sự kiện, niên đại, địa danh..."
              aria-label="Tìm sự kiện trên dòng thời gian"
              className="w-full border py-2 pl-9 pr-3 text-sm"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border)',
                color: 'var(--ink-primary)',
              }}
            />
          </div>

          {/* Period Select */}
          <div className="md:col-span-4">
            <select
              value={periodId}
              onChange={(e) => setPeriodId(e.target.value)}
              aria-label="Lọc theo giai đoạn lịch sử"
              className="w-full border px-3 py-2 text-sm"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border)',
                color: 'var(--ink-primary)',
              }}
            >
              <option value="all">Tất cả 10 giai đoạn ({EVENTS.length} sự kiện)</option>
              {PERIODS.map((p) => (
                <option key={p.id} value={p.id}>
                  Chương {p.romanNumeral}: {p.shortTitle} ({p.timeframe})
                </option>
              ))}
            </select>
          </div>

          {/* Sort Order Toggle */}
          <div className="md:col-span-3">
            <button
              type="button"
              onClick={() => setDescending((d) => !d)}
              className="flex w-full cursor-pointer items-center justify-center gap-2 border px-3 py-2 text-xs font-medium transition-colors hover:bg-[var(--bg-subtle)]"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border)',
                color: 'var(--ink-secondary)',
              }}
            >
              <ArrowDownUp className="h-3.5 w-3.5" />
              <span>{descending ? 'Mới nhất đến Cổ đại' : 'Cổ đại đến Hiện đại'}</span>
            </button>
          </div>
        </div>

        {/* Epistemic Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5 text-xs">
            {(
              [
                ['all', `Tất cả (${EVENTS.length})`],
                ['fact', `Sự kiện kiểm chứng (${countsByKind.fact})`],
                ['hypothesis', `Giả thuyết khảo cổ (${countsByKind.hypothesis})`],
                ['legend', `Truyền thuyết (${countsByKind.legend})`],
                ['debate', `Còn tranh luận (${countsByKind.debate})`],
              ] as const
            ).map(([val, label]) => {
              const active = epistemic === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setEpistemic(val)}
                  aria-pressed={active}
                  className="cursor-pointer border px-2.5 py-1.5 font-medium transition-colors"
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

          <span className="font-catalog text-xs" style={{ color: 'var(--ink-muted)' }}>
            Hiển thị {filteredEvents.length} / {EVENTS.length} mốc
          </span>
        </div>
      </section>

      {/* Chronological Ledger */}
      <section aria-label="Danh sách sự kiện theo thời gian" className="mt-10">
        {filteredEvents.length === 0 ? (
          <div
            className="border p-10 text-center"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
          >
            <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Không tìm thấy sự kiện nào khớp với tiêu chí lọc hiện tại.
            </p>
            <button
              type="button"
              onClick={() => {
                setPeriodId('all');
                setEpistemic('all');
                setQuery('');
              }}
              className="mt-4 cursor-pointer border px-3.5 py-1.5 text-xs font-medium"
              style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
            >
              Đặt lại toàn bộ bộ lọc
            </button>
          </div>
        ) : (
          <ol
            className="relative m-0 list-none space-y-6 border-l pl-6 sm:pl-8"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            {filteredEvents.map((ev) => {
              const period = getPeriodById(ev.periodId);
              const linkedArticle = ev.articleId
                ? ARTICLES.find((a) => a.id === ev.articleId)
                : undefined;
              const linkedFigures = ev.figureIds
                .map((id) => getFigureById(id))
                .filter((f): f is NonNullable<typeof f> => Boolean(f));

              return (
                <li key={ev.id} className="relative">
                  <span
                    className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full border-2 sm:-left-[37px]"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--accent)',
                    }}
                    aria-hidden="true"
                  />

                  <article
                    className="border p-5"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span
                        className="font-catalog font-semibold"
                        style={{ color: 'var(--accent)' }}
                      >
                        {ev.dateLabel}
                      </span>
                      {period && (
                        <Link
                          to={`/giai-doan/${period.slug}`}
                          className="font-catalog no-underline hover:underline"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          Chương {period.romanNumeral}: {period.shortTitle}
                        </Link>
                      )}
                      <EpistemicBadge kind={ev.epistemicKind} />
                    </div>

                    <h2
                      className="font-display m-0 mt-2 text-xl font-medium leading-snug"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {ev.title}
                    </h2>

                    <p
                      className="m-0 mt-2 text-sm leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {ev.summary}
                    </p>

                    <p
                      className="m-0 mt-3 border-l-2 pl-3 text-xs leading-relaxed"
                      style={{
                        borderColor: 'var(--border-strong)',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      <strong style={{ color: 'var(--ink-secondary)' }}>Ý nghĩa lịch sử:</strong>{' '}
                      {ev.significance}
                    </p>

                    <HistoricalMedia
                      className="mt-4"
                      media={getMediaFor(ev.id)}
                      entityLabel={ev.title}
                      variant="strip"
                    />

                    <div
                      className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-xs"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <div className="flex flex-wrap items-center gap-3" style={{ color: 'var(--ink-muted)' }}>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {ev.location}
                        </span>
                        {linkedFigures.length > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3.5 w-3.5" />
                            {linkedFigures.map((f) => f.name).join(', ')}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => discoverEntity('event', ev.id, ev.periodId, ev.title)}
                          className="cursor-pointer border px-2.5 py-1 text-xs font-medium"
                          style={{
                            borderColor: isEntityDiscovered('event', ev.id)
                              ? 'var(--ep-fact-bd)'
                              : 'var(--border)',
                            backgroundColor: isEntityDiscovered('event', ev.id)
                              ? 'var(--ep-fact-bg)'
                              : 'var(--bg-canvas)',
                            color: isEntityDiscovered('event', ev.id)
                              ? 'var(--ep-fact-fg)'
                              : 'var(--accent)',
                          }}
                        >
                          {isEntityDiscovered('event', ev.id) ? 'Đã khám phá' : 'Ghi nhận khám phá'}
                        </button>

                        {linkedArticle && (
                          <Link
                            to={`/bai-viet/${linkedArticle.slug}`}
                            className="inline-flex items-center gap-1.5 font-medium no-underline hover:underline"
                            style={{ color: 'var(--accent)' }}
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>Đọc chuyên khảo liên quan</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
};
