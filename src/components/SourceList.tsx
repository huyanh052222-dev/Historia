import React from 'react';
import { Link } from 'react-router-dom';
import { Archive, BookMarked, FileCheck2, Scale, SearchCheck } from 'lucide-react';
import type {
  CopyrightStatus,
  SourceRecord,
  SourceVerificationStatus,
} from '../types/library';

const COPYRIGHT_LABELS: Record<CopyrightStatus, string> = {
  public_domain_historical: 'Di sản công cộng (nguyên bản cổ) / Dẫn nguồn bản dịch',
  state_archive_restricted: 'Lưu trữ nhà nước — Cần trích dẫn chuẩn cơ quan lưu trữ',
  copyrighted_reference_only: 'Có bản quyền xuất bản — Chỉ tham chiếu thư mục',
  open_educational_citation: 'Tài liệu tham khảo học thuật / giáo dục',
};

const SOURCE_VERIFICATION_LABELS: Record<
  SourceVerificationStatus,
  { label: string; fg: string; bg: string; bd: string }
> = {
  catalog_reference_only: {
    label: 'Tham chiếu thư mục chuẩn',
    fg: 'var(--ep-hyp-fg)',
    bg: 'var(--ep-hyp-bg)',
    bd: 'var(--ep-hyp-bd)',
  },
  needs_direct_inspection: {
    label: 'Cần trực tiếp tra cứu văn bản gốc',
    fg: 'var(--ep-chk-fg)',
    bg: 'var(--ep-chk-bg)',
    bd: 'var(--ep-chk-bd)',
  },
};

interface SourceListProps {
  sources: SourceRecord[];
  compact?: boolean;
}

const SourceCard: React.FC<{ source: SourceRecord; index: number; compact?: boolean }> = ({
  source,
  index,
  compact,
}) => {
  const statusMeta = SOURCE_VERIFICATION_LABELS[source.verificationStatus];

  return (
    <li
      className="border-b py-4 last:border-b-0"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="flex items-start gap-3">
        <span
          className="font-catalog mt-0.5 shrink-0 text-xs"
          style={{ color: 'var(--ink-muted)' }}
        >
          [{String(index + 1).padStart(2, '0')}]
        </span>
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4
              className="font-display text-base font-medium leading-snug"
              style={{ color: 'var(--ink-primary)' }}
            >
              {source.title}
            </h4>
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className="rounded-sm border px-2 py-0.5 text-[11px] font-medium"
                style={{
                  color: 'var(--accent)',
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent-border)',
                }}
              >
                {source.sourceCategory}
              </span>
              <span
                className="rounded-sm border px-2 py-0.5 text-[11px] font-medium"
                style={{
                  color: statusMeta.fg,
                  backgroundColor: statusMeta.bg,
                  borderColor: statusMeta.bd,
                }}
              >
                {statusMeta.label}
              </span>
            </div>
          </div>

          <div
            className="flex flex-wrap gap-x-4 gap-y-1 text-xs"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <span>{source.authorsOrInstitution}</span>
            <span className="font-catalog" style={{ color: 'var(--ink-muted)' }}>
              Năm / Ấn bản: {source.publicationYear}
            </span>
          </div>

          <p className="m-0 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            Đơn vị xuất bản / Lưu trữ: {source.publisher} — {source.publicationInfo}
          </p>

          {!compact && (
            <div
              className="mt-2 space-y-2 border-l-2 pl-3 text-xs leading-relaxed"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}
            >
              <p className="m-0">{source.notes}</p>
              <p className="m-0 flex items-start gap-1.5" style={{ color: 'var(--ink-muted)' }}>
                <Scale className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  <strong className="font-medium" style={{ color: 'var(--ink-secondary)' }}>
                    Bản quyền & Quy chuẩn sử dụng ({COPYRIGHT_LABELS[source.copyrightStatus]}):
                  </strong>{' '}
                  {source.usageTerms}
                </span>
              </p>
              <p className="m-0 flex items-start gap-1.5" style={{ color: 'var(--ink-muted)' }}>
                <SearchCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  <strong className="font-medium" style={{ color: 'var(--ink-secondary)' }}>
                    Hướng đối chiếu:
                  </strong>{' '}
                  {source.recommendedCheckAction}{' '}
                  <span className="font-catalog">(Cập nhật thư mục: {source.accessedAt})</span>
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </li>
  );
};

export const SourceList: React.FC<SourceListProps> = ({ sources, compact = false }) => {
  if (sources.length === 0) {
    return (
      <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
        Chưa gắn thư mục tài liệu tham khảo cho mục này.
      </p>
    );
  }

  const primarySources = sources.filter((s) => s.isPrimary);
  const secondarySources = sources.filter((s) => !s.isPrimary);

  return (
    <div className="space-y-6">
      <div
        className="flex flex-wrap items-start justify-between gap-3 border px-4 py-3 text-xs leading-relaxed"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border)',
          color: 'var(--ink-secondary)',
        }}
      >
        <div className="flex items-start gap-2.5">
          <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <p className="m-0 max-w-2xl">
            Nguyên tắc bản quyền & minh bạch học thuật: Thư viện chỉ ghi nhận thông tin thư mục chuẩn, tình trạng bản quyền và quy chuẩn trích dẫn; không sao chép toàn văn sách có bản quyền và không gán liên kết ngoài chưa kiểm chứng.
          </p>
        </div>
        <Link
          to="/nguon-tai-lieu"
          className="shrink-0 font-medium no-underline hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          Mở Kho Nguồn Tài Liệu
        </Link>
      </div>

      {primarySources.length > 0 && (
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Archive className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h3
              className="text-sm font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              Tư liệu gốc & Sử liệu sơ cấp ({primarySources.length})
            </h3>
          </div>
          <ol
            className="m-0 list-none border-t p-0"
            style={{ borderColor: 'var(--border)' }}
          >
            {primarySources.map((src, idx) => (
              <SourceCard key={src.id} source={src} index={idx} compact={compact} />
            ))}
          </ol>
        </div>
      )}

      {secondarySources.length > 0 && (
        <div>
          <div className="mb-2 flex items-center gap-2">
            <BookMarked className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h3
              className="text-sm font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              Nghiên cứu thứ cấp & Hồ sơ chuyên khảo ({secondarySources.length})
            </h3>
          </div>
          <ol
            className="m-0 list-none border-t p-0"
            style={{ borderColor: 'var(--border)' }}
          >
            {secondarySources.map((src, idx) => (
              <SourceCard
                key={src.id}
                source={src}
                index={primarySources.length + idx}
                compact={compact}
              />
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};
