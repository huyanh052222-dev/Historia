import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Search, Users } from 'lucide-react';
import {
  FIGURES,
  PERIODS,
  getArticleById,
  getPeriodById,
  getSourceById,
} from '../data';
import { EpistemicBadge } from '../components/EpistemicBadge';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { getMediaFor } from '../data/media';
import { useLibrary } from '../context/LibraryContext';
import type { EpistemicKind, SourceRecord } from '../types/library';

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export const FiguresPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { discoverEntity, isEntityDiscovered } = useLibrary();

  const query = searchParams.get('q') ?? '';
  const periodId = searchParams.get('period') ?? 'all';
  const epistemic = (searchParams.get('epistemic') ?? 'all') as 'all' | EpistemicKind;

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const filteredFigures = useMemo(() => {
    const normQ = normalizeText(query.trim());
    return FIGURES.filter((fig) => {
      if (periodId !== 'all' && fig.periodId !== periodId) return false;
      if (epistemic !== 'all' && fig.epistemicKind !== epistemic) return false;
      if (normQ) {
        const haystack = normalizeText(
          `${fig.name} ${(fig.otherNames ?? []).join(' ')} ${fig.role} ${fig.dynastyName ?? ''} ${fig.summary} ${fig.biography} ${fig.keyContributions.join(' ')}`
        );
        if (!haystack.includes(normQ)) return false;
      }
      return true;
    });
  }, [query, periodId, epistemic]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <div className="mb-2 flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <Users className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
          <span className="font-catalog">Danh bạ nhân vật</span>
        </div>
        <h1
          className="font-display m-0 text-3xl font-medium tracking-tight sm:text-4xl"
          style={{ color: 'var(--ink-primary)' }}
        >
          Nhân vật Lịch sử Việt Nam
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
          Hồ sơ tiểu sử, đóng góp chính và ghi chú sử học của các nhân vật tiêu biểu qua mười giai đoạn. Các hình tượng truyền thuyết được gắn nhãn phân biệt rõ với nhân vật sử liệu thực chứng.
        </p>
      </header>

      {/* Filter Bar */}
      <section
        aria-label="Tìm kiếm và lọc nhân vật"
        className="mt-6 space-y-4 border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder="Tìm theo tên, hiệu, triều đại, vai trò..."
              aria-label="Tìm nhân vật lịch sử"
              className="w-full border py-2 pl-9 pr-3 text-sm"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border)',
                color: 'var(--ink-primary)',
              }}
            />
          </div>

          <div className="md:col-span-6">
            <select
              value={periodId}
              onChange={(e) => updateParam('period', e.target.value)}
              aria-label="Lọc nhân vật theo giai đoạn"
              className="w-full border px-3 py-2 text-sm"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border)',
                color: 'var(--ink-primary)',
              }}
            >
              <option value="all">Tất cả 10 giai đoạn ({FIGURES.length} nhân vật)</option>
              {PERIODS.map((p) => (
                <option key={p.id} value={p.id}>
                  Chương {p.romanNumeral}: {p.shortTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 text-xs">
            {(
              [
                ['all', 'Tất cả'],
                ['fact', 'Sử liệu kiểm chứng'],
                ['hypothesis', 'Giả thuyết khảo cổ'],
                ['legend', 'Truyền thuyết'],
                ['debate', 'Còn tranh luận'],
              ] as const
            ).map(([val, label]) => {
              const active = epistemic === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => updateParam('epistemic', val)}
                  aria-pressed={active}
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

          <span className="font-catalog text-xs" style={{ color: 'var(--ink-muted)' }}>
            {filteredFigures.length} hồ sơ nhân vật
          </span>
        </div>
      </section>

      {/* Figures Directory */}
      <section aria-label="Danh sách hồ sơ nhân vật" className="mt-8">
        {filteredFigures.length === 0 ? (
          <div
            className="border p-10 text-center"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
          >
            <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Không có nhân vật nào khớp với điều kiện tìm kiếm.
            </p>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="mt-4 cursor-pointer border px-3.5 py-1.5 text-xs font-medium"
              style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
            >
              Hiển thị tất cả nhân vật
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredFigures.map((fig) => {
              const period = getPeriodById(fig.periodId);
              const isExpanded = expandedId === fig.id || filteredFigures.length <= 3;
              const linkedArticles = fig.relatedArticleIds
                .map((id) => getArticleById(id))
                .filter((a): a is NonNullable<typeof a> => Boolean(a));
              const sources = fig.sourceIds
                .map((id) => getSourceById(id))
                .filter((s): s is SourceRecord => Boolean(s));

              return (
                <article
                  key={fig.id}
                  className="noel-card border p-5 sm:p-6"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2
                          className="font-display m-0 text-2xl font-medium"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {fig.name}
                        </h2>
                        <EpistemicBadge kind={fig.epistemicKind} />
                      </div>

                      {fig.otherNames && fig.otherNames.length > 0 && (
                        <div className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                          Tên khác / Miếu hiệu: {fig.otherNames.join(', ')}
                        </div>
                      )}

                      <div
                        className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        <span className="font-catalog">{fig.lifespan}</span>
                        <span className="font-medium" style={{ color: 'var(--accent)' }}>
                          {fig.role}
                        </span>
                        {fig.dynastyName && <span>{fig.dynastyName}</span>}
                        {period && (
                          <Link
                            to={`/giai-doan/${period.slug}`}
                            className="font-catalog no-underline hover:underline"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            Chương {period.romanNumeral}: {period.shortTitle}
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => discoverEntity('figure', fig.id, fig.periodId, fig.name)}
                        className="cursor-pointer border px-2.5 py-1.5 text-xs font-medium"
                        style={{
                          borderColor: isEntityDiscovered('figure', fig.id)
                            ? 'var(--ep-fact-bd)'
                            : 'var(--border)',
                          backgroundColor: isEntityDiscovered('figure', fig.id)
                            ? 'var(--ep-fact-bg)'
                            : 'var(--bg-canvas)',
                          color: isEntityDiscovered('figure', fig.id)
                            ? 'var(--ep-fact-fg)'
                            : 'var(--accent)',
                        }}
                      >
                        {isEntityDiscovered('figure', fig.id) ? 'Đã khám phá' : 'Ghi nhận khám phá'}
                      </button>

                      {filteredFigures.length > 3 && (
                        <button
                          type="button"
                          onClick={() => {
                            if (!isExpanded) {
                              discoverEntity('figure', fig.id, fig.periodId, fig.name);
                            }
                            setExpandedId(isExpanded ? null : fig.id);
                          }}
                          className="cursor-pointer border px-3 py-1.5 text-xs font-medium"
                          style={{
                            borderColor: 'var(--border-strong)',
                            color: 'var(--ink-secondary)',
                            backgroundColor: 'var(--bg-canvas)',
                          }}
                        >
                          {isExpanded ? 'Thu gọn tiểu sử' : 'Xem đầy đủ hồ sơ'}
                        </button>
                      )}
                    </div>
                  </div>

                  <p
                    className="m-0 mt-3 text-sm leading-relaxed"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {fig.summary}
                  </p>

                  <HistoricalMedia
                    className="mt-4"
                    media={getMediaFor(fig.id)}
                    entityLabel={fig.name}
                    variant={isExpanded ? 'grid' : 'strip'}
                  />

                  {isExpanded && (
                    <div
                      className="mt-5 space-y-5 border-t pt-5"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <div>
                        <h3 className="m-0 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                          Tiểu sử tóm lược
                        </h3>
                        <p
                          className="m-0 mt-2 text-sm leading-7"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {fig.biography}
                        </p>
                      </div>

                      {fig.keyContributions.length > 0 && (
                        <div>
                          <h3 className="m-0 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                            Đóng góp và dấu ấn lịch sử
                          </h3>
                          <ul
                            className="m-0 mt-2 space-y-1.5 pl-4 text-sm leading-relaxed"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            {fig.keyContributions.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div
                        className="border-l-2 px-4 py-3 text-xs leading-relaxed"
                        style={{
                          borderLeftColor: 'var(--accent)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        <strong style={{ color: 'var(--ink-primary)' }}>Ghi chú sử học:</strong>{' '}
                        {fig.historiographyNote}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
                        {linkedArticles.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2">
                            <BookOpen className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                            <span style={{ color: 'var(--ink-muted)' }}>Chuyên khảo liên quan:</span>
                            {linkedArticles.map((art) => (
                              <Link
                                key={art.id}
                                to={`/bai-viet/${art.slug}`}
                                className="font-medium no-underline hover:underline"
                                style={{ color: 'var(--accent)' }}
                              >
                                {art.title}
                              </Link>
                            ))}
                          </div>
                        )}

                        {sources.length > 0 && (
                          <div style={{ color: 'var(--ink-muted)' }}>
                            Tư liệu tham khảo: {sources.map((s) => s.shortTitle).join('; ')}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
