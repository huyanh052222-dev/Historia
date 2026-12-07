import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Archive,
  BookOpen,
  Calendar,
  FileCheck2,
  GitBranch,
  Layers,
  Scale,
  Search,
  Users,
} from 'lucide-react';
import { ARTICLES, EVENTS, FIGURES, PERIODS, SOURCES, getPeriodById } from '../data';
import type {
  CopyrightStatus,
  SourceCategory,
  SourceVerificationStatus,
} from '../types/library';

const SOURCE_CATEGORIES: SourceCategory[] = [
  'Sử liệu gốc',
  'Công trình nghiên cứu học thuật',
  'Tài liệu lưu trữ',
  'Văn bản chính thức',
  'Tài liệu giáo dục',
  'Tài liệu tham khảo bổ trợ',
];

const COPYRIGHT_BADGE: Record<CopyrightStatus, string> = {
  public_domain_historical: 'Di sản công cộng (nguyên bản)',
  state_archive_restricted: 'Lưu trữ nhà nước',
  copyrighted_reference_only: 'Bản quyền xuất bản (chỉ dẫn mục)',
  open_educational_citation: 'Tài liệu học thuật / giáo dục',
};

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export const SourcesPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | SourceCategory>('all');
  const [periodId, setPeriodId] = useState<string>('all');
  const [verification, setVerification] = useState<'all' | SourceVerificationStatus>('all');

  const filteredSources = useMemo(() => {
    const normQ = normalizeText(query.trim());
    return SOURCES.filter((src) => {
      if (category !== 'all' && src.sourceCategory !== category) return false;
      if (periodId !== 'all' && !src.periodIds.includes(periodId)) return false;
      if (verification !== 'all' && src.verificationStatus !== verification) return false;
      if (normQ) {
        const hay = normalizeText(
          `${src.title} ${src.shortTitle} ${src.authorsOrInstitution} ${src.publisher} ${src.notes} ${src.usageTerms}`
        );
        if (!hay.includes(normQ)) return false;
      }
      return true;
    });
  }, [query, category, periodId, verification]);

  const categoryCounts = useMemo(() => {
    const map = new Map<SourceCategory, number>();
    for (const c of SOURCE_CATEGORIES) map.set(c, 0);
    for (const s of SOURCES) map.set(s.sourceCategory, (map.get(s.sourceCategory) ?? 0) + 1);
    return map;
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <div className="mb-2 flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
          <Archive className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
          <span className="font-catalog">Quản trị thư mục & Kiểm chứng học thuật</span>
        </div>
        <h1
          className="font-display m-0 text-3xl font-medium tracking-tight sm:text-4xl"
          style={{ color: 'var(--ink-primary)' }}
        >
          Kho Nguồn Tài Liệu Lịch Sử
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
          Danh mục chuẩn hóa toàn bộ sử liệu gốc, công trình nghiên cứu học thuật, tài liệu lưu trữ và văn bản chính thức được liên kết trong thư viện. Mỗi nguồn thể hiện đầy đủ quy chuẩn bản quyền, trạng thái đối chiếu và chuỗi liên kết: Nguồn tài liệu — Bài viết — Sự kiện — Nhân vật — Giai đoạn.
        </p>
      </header>

      {/* Editorial Compliance Banner */}
      <section
        aria-label="Nguyên tắc bản quyền và kiểm chứng"
        className="mt-6 flex items-start gap-3 border px-4 py-3.5 text-xs leading-relaxed"
        style={{
          backgroundColor: 'var(--surface-elevated)',
          borderColor: 'var(--border)',
          color: 'var(--ink-secondary)',
        }}
      >
        <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
        <div>
          <strong style={{ color: 'var(--text)' }}>Chính sách sử liệu & Bản quyền:</strong>{' '}
          Thư viện tôn trọng tuyệt đối bản quyền xuất bản — không sao chép toàn văn sách giáo khoa hay chuyên khảo hiện đại, không gán liên kết ngoài hoặc số trang khi chưa trực tiếp đối chiếu ấn bản gốc. Mọi chi tiết còn tranh luận hoặc thuộc tầng truyền thuyết đều được tách bạch rõ trong từng chuyên khảo.
        </div>
      </section>

      {/* Filter Bar */}
      <section
        aria-label="Bộ lọc nguồn tài liệu"
        className="mt-6 space-y-4 border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--muted)' }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên nguồn, tác giả, nhà xuất bản, cơ quan lưu trữ..."
              aria-label="Tìm nguồn tài liệu"
              className="w-full border py-2 pl-9 pr-3 text-sm"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={periodId}
              onChange={(e) => setPeriodId(e.target.value)}
              aria-label="Lọc theo giai đoạn lịch sử"
              className="w-full border px-3 py-2 text-sm"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <option value="all">Tất cả 10 giai đoạn</option>
              {PERIODS.map((p) => (
                <option key={p.id} value={p.id}>
                  Chương {p.romanNumeral}: {p.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={verification}
              onChange={(e) =>
                setVerification(e.target.value as 'all' | SourceVerificationStatus)
              }
              aria-label="Lọc theo trạng thái kiểm chứng"
              className="w-full border px-3 py-2 text-sm"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <option value="all">Mọi trạng thái đối chiếu</option>
              <option value="catalog_reference_only">Tham chiếu thư mục chuẩn</option>
              <option value="needs_direct_inspection">Cần trực tiếp tra cứu gốc</option>
            </select>
          </div>
        </div>

        {/* 6 Source Categories */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className="cursor-pointer border px-2.5 py-1.5 font-medium transition-colors"
              style={{
                borderColor: category === 'all' ? 'var(--accent)' : 'var(--border)',
                backgroundColor: category === 'all' ? 'var(--accent-soft)' : 'transparent',
                color: category === 'all' ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              Tất cả ({SOURCES.length})
            </button>
            {SOURCE_CATEGORIES.map((cat) => {
              const active = category === cat;
              const count = categoryCounts.get(cat) ?? 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className="cursor-pointer border px-2.5 py-1.5 font-medium transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
          <span className="font-catalog text-xs" style={{ color: 'var(--muted)' }}>
            Hiển thị {filteredSources.length} / {SOURCES.length} nguồn
          </span>
        </div>
      </section>

      {/* Sources Catalog with Full Linked Knowledge Chain */}
      <section aria-label="Danh mục nguồn tài liệu" className="mt-8 space-y-5">
        {filteredSources.length === 0 ? (
          <div
            className="border p-10 text-center"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Không có nguồn tài liệu nào khớp bộ lọc hiện tại.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
                setPeriodId('all');
                setVerification('all');
              }}
              className="mt-4 cursor-pointer border px-4 py-2 text-xs font-medium"
              style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          filteredSources.map((src) => {
            const linkedArticles = ARTICLES.filter((a) => a.sourceIds.includes(src.id));
            const linkedEvents = EVENTS.filter((e) => e.sourceIds.includes(src.id));
            const linkedFigures = FIGURES.filter((f) => f.sourceIds.includes(src.id));
            const linkedPeriods = src.periodIds
              .map((pid) => getPeriodById(pid))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));

            return (
              <article
                key={src.id}
                className="min-w-0 overflow-hidden border p-5 sm:p-6"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-catalog" style={{ color: 'var(--muted)' }}>
                        {src.id}
                      </span>
                      <span
                        className="rounded-sm border px-2 py-0.5 font-medium"
                        style={{
                          borderColor: 'var(--accent-border)',
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                        }}
                      >
                        {src.sourceCategory}
                      </span>
                      <span
                        className="rounded-sm border px-2 py-0.5 font-medium"
                        style={{
                          borderColor:
                            src.verificationStatus === 'catalog_reference_only'
                              ? 'var(--ep-hyp-bd)'
                              : 'var(--ep-chk-bd)',
                          backgroundColor:
                            src.verificationStatus === 'catalog_reference_only'
                              ? 'var(--ep-hyp-bg)'
                              : 'var(--ep-chk-bg)',
                          color:
                            src.verificationStatus === 'catalog_reference_only'
                              ? 'var(--ep-hyp-fg)'
                              : 'var(--ep-chk-fg)',
                        }}
                      >
                        {src.verificationStatus === 'catalog_reference_only'
                          ? 'Tham chiếu thư mục chuẩn'
                          : 'Cần tra cứu văn bản gốc'}
                      </span>
                    </div>

                    <h2
                      className="font-display m-0 break-words pt-1 text-xl font-medium sm:text-2xl"
                      style={{ color: 'var(--text)' }}
                    >
                      {src.title}
                    </h2>
                  </div>
                </div>

                {/* Metadata Grid */}
                <dl
                  className="mt-4 grid gap-x-6 gap-y-2.5 border-y py-3.5 text-xs sm:grid-cols-2 lg:grid-cols-4"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="min-w-0">
                    <dt style={{ color: 'var(--muted)' }}>Tác giả / Cơ quan biên soạn</dt>
                    <dd className="m-0 mt-0.5 break-words font-medium" style={{ color: 'var(--text)' }}>
                      {src.authorsOrInstitution}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt style={{ color: 'var(--muted)' }}>Đơn vị xuất bản / Lưu trữ</dt>
                    <dd className="m-0 mt-0.5 break-words font-medium" style={{ color: 'var(--text)' }}>
                      {src.publisher}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt style={{ color: 'var(--muted)' }}>Năm / Ấn bản</dt>
                    <dd className="font-catalog m-0 mt-0.5 break-words font-medium" style={{ color: 'var(--text)' }}>
                      {src.publicationYear}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt style={{ color: 'var(--muted)' }}>Ngày rà soát thư mục</dt>
                    <dd className="font-catalog m-0 mt-0.5 font-medium" style={{ color: 'var(--text)' }}>
                      {src.accessedAt}
                    </dd>
                  </div>
                </dl>

                {/* Notes & Copyright Terms */}
                <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
                  <p className="m-0 break-words" style={{ color: 'var(--ink-secondary)' }}>
                    {src.notes}
                  </p>
                  <div
                    className="flex items-start gap-2 border-l-2 pl-3 text-xs leading-relaxed"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--muted)' }}
                  >
                    <Scale className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span className="min-w-0 break-words">
                      <strong style={{ color: 'var(--text)' }}>
                        {COPYRIGHT_BADGE[src.copyrightStatus]}:
                      </strong>{' '}
                      {src.usageTerms}
                    </span>
                  </div>
                </div>

                {/* Linked Knowledge Chain: Source -> Articles -> Events -> Figures -> Periods */}
                <div
                  className="mt-5 border-t pt-4"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="mb-3 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                    <GitBranch className="h-3.5 w-3.5 shrink-0" />
                    <span>Chuỗi liên kết tri thức trong thư viện</span>
                  </div>

                  <div className="grid gap-3 text-xs md:grid-cols-2 lg:grid-cols-4">
                    {/* Linked Articles */}
                    <div
                      className="min-w-0 overflow-hidden border p-3"
                      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                    >
                      <div className="mb-1.5 flex items-center gap-1.5 font-medium" style={{ color: 'var(--text)' }}>
                        <BookOpen className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                        <span>Bài chuyên khảo ({linkedArticles.length})</span>
                      </div>
                      {linkedArticles.length === 0 ? (
                        <span style={{ color: 'var(--muted)' }}>Chưa gắn bài viết</span>
                      ) : (
                        <ul className="m-0 list-none space-y-1 p-0">
                          {linkedArticles.map((art) => (
                            <li key={art.id} className="min-w-0">
                              <Link
                                to={`/bai-viet/${art.slug}`}
                                className="block truncate no-underline hover:underline"
                                style={{ color: 'var(--accent)' }}
                              >
                                {art.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Linked Events */}
                    <div
                      className="min-w-0 overflow-hidden border p-3"
                      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                    >
                      <div className="mb-1.5 flex items-center gap-1.5 font-medium" style={{ color: 'var(--text)' }}>
                        <Calendar className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                        <span>Sự kiện ({linkedEvents.length})</span>
                      </div>
                      {linkedEvents.length === 0 ? (
                        <span style={{ color: 'var(--muted)' }}>Chưa gắn sự kiện</span>
                      ) : (
                        <ul className="m-0 list-none space-y-1 p-0" style={{ color: 'var(--ink-secondary)' }}>
                          {linkedEvents.slice(0, 4).map((ev) => (
                            <li key={ev.id} className="truncate">
                              <span className="font-catalog mr-1" style={{ color: 'var(--muted)' }}>
                                {ev.dateLabel}
                              </span>
                              {ev.title}
                            </li>
                          ))}
                          {linkedEvents.length > 4 && (
                            <li style={{ color: 'var(--muted)' }}>
                              +{linkedEvents.length - 4} sự kiện khác
                            </li>
                          )}
                        </ul>
                      )}
                    </div>

                    {/* Linked Figures */}
                    <div
                      className="min-w-0 overflow-hidden border p-3"
                      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                    >
                      <div className="mb-1.5 flex items-center gap-1.5 font-medium" style={{ color: 'var(--text)' }}>
                        <Users className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                        <span>Nhân vật ({linkedFigures.length})</span>
                      </div>
                      {linkedFigures.length === 0 ? (
                        <span style={{ color: 'var(--muted)' }}>Chưa gắn nhân vật</span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {linkedFigures.slice(0, 6).map((fig) => (
                            <Link
                              key={fig.id}
                              to={`/nhan-vat?q=${encodeURIComponent(fig.name)}`}
                              className="border px-1.5 py-0.5 text-[11px] no-underline hover:border-[var(--accent)]"
                              style={{
                                borderColor: 'var(--border)',
                                color: 'var(--ink-secondary)',
                              }}
                            >
                              {fig.name}
                            </Link>
                          ))}
                          {linkedFigures.length > 6 && (
                            <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
                              +{linkedFigures.length - 6}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Linked Periods */}
                    <div
                      className="min-w-0 overflow-hidden border p-3"
                      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                    >
                      <div className="mb-1.5 flex items-center gap-1.5 font-medium" style={{ color: 'var(--text)' }}>
                        <Layers className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                        <span>Giai đoạn ({linkedPeriods.length})</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {linkedPeriods.map((p) => (
                          <Link
                            key={p.id}
                            to={`/giai-doan/${p.slug}`}
                            className="font-catalog border px-1.5 py-0.5 text-[11px] no-underline hover:border-[var(--accent)]"
                            style={{
                              borderColor: 'var(--border)',
                              color: 'var(--accent)',
                            }}
                          >
                            Chương {p.romanNumeral}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
};
