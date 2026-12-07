import React from 'react';
import { BookOpenCheck, Compass, Flame, HelpCircle, Scale } from 'lucide-react';
import type { EpistemicCallout, EpistemicKind, VerificationStatus } from '../types/library';

const EPISTEMIC_KIND_META: Record<
  EpistemicKind,
  {
    label: string;
    shortLabel: string;
    description: string;
    fg: string;
    bg: string;
    bd: string;
    Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  }
> = {
  fact: {
    label: 'Sử liệu kiểm chứng',
    shortLabel: 'Kiểm chứng',
    description: 'Dữ kiện có chính sử, văn bia, văn kiện lưu trữ hoặc di vật khảo cổ xác nhận.',
    fg: 'var(--ep-fact-fg)',
    bg: 'var(--ep-fact-bg)',
    bd: 'var(--ep-fact-bd)',
    Icon: BookOpenCheck,
  },
  hypothesis: {
    label: 'Giả thuyết khảo cổ',
    shortLabel: 'Giả thuyết',
    description: 'Nhận định khoa học dựa trên tầng văn hóa và hiện vật, còn có thể bổ sung khi phát hiện mới.',
    fg: 'var(--ep-hyp-fg)',
    bg: 'var(--ep-hyp-bg)',
    bd: 'var(--ep-hyp-bd)',
    Icon: Compass,
  },
  legend: {
    label: 'Truyền thuyết & Dã sử',
    shortLabel: 'Truyền thuyết',
    description: 'Ký ức dân gian và thư tịch biên soạn muộn; không đồng nhất với dữ kiện sử học thực chứng.',
    fg: 'var(--ep-leg-fg)',
    bg: 'var(--ep-leg-bg)',
    bd: 'var(--ep-leg-bd)',
    Icon: Flame,
  },
  debate: {
    label: 'Còn tranh luận sử học',
    shortLabel: 'Tranh luận',
    description: 'Tồn tại nhiều cách luận giải hoặc đánh giá khác nhau trong giới sử học.',
    fg: 'var(--ep-deb-fg)',
    bg: 'var(--ep-deb-bg)',
    bd: 'var(--ep-deb-bd)',
    Icon: Scale,
  },
};

const VERIFICATION_STATUS_META: Record<
  VerificationStatus,
  {
    label: string;
    fg: string;
    bg: string;
    bd: string;
  }
> = {
  verified_consensus: {
    label: 'Đồng thuận học thuật',
    fg: 'var(--ep-fact-fg)',
    bg: 'var(--ep-fact-bg)',
    bd: 'var(--ep-fact-bd)',
  },
  needs_primary_check: {
    label: 'Cần đối chiếu tư liệu gốc',
    fg: 'var(--ep-chk-fg)',
    bg: 'var(--ep-chk-bg)',
    bd: 'var(--ep-chk-bd)',
  },
  archaeological_hypothesis: {
    label: 'Giả thuyết khảo cổ học',
    fg: 'var(--ep-hyp-fg)',
    bg: 'var(--ep-hyp-bg)',
    bd: 'var(--ep-hyp-bd)',
  },
  legend_and_tradition: {
    label: 'Truyền thuyết & Truyền thống',
    fg: 'var(--ep-leg-fg)',
    bg: 'var(--ep-leg-bg)',
    bd: 'var(--ep-leg-bd)',
  },
  scholarly_debate: {
    label: 'Đa chiều — Còn tranh luận',
    fg: 'var(--ep-deb-fg)',
    bg: 'var(--ep-deb-bg)',
    bd: 'var(--ep-deb-bd)',
  },
};

interface EpistemicBadgeProps {
  kind?: EpistemicKind;
  status?: VerificationStatus;
  compact?: boolean;
}

export const EpistemicBadge: React.FC<EpistemicBadgeProps> = ({ kind, status, compact = false }) => {
  if (kind) {
    const meta = EPISTEMIC_KIND_META[kind];
    const Icon = meta.Icon;
    return (
      <span
        title={meta.description}
        className="inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-xs font-medium leading-snug"
        style={{
          color: meta.fg,
          backgroundColor: meta.bg,
          borderColor: meta.bd,
        }}
      >
        <Icon className="h-3.5 w-3.5 shrink-0" />
        <span>{compact ? meta.shortLabel : meta.label}</span>
      </span>
    );
  }

  if (status) {
    const meta = VERIFICATION_STATUS_META[status];
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-xs font-medium leading-snug"
        style={{
          color: meta.fg,
          backgroundColor: meta.bg,
          borderColor: meta.bd,
        }}
      >
        <HelpCircle className="h-3.5 w-3.5 shrink-0" />
        <span>{meta.label}</span>
      </span>
    );
  }

  return null;
};

interface EpistemicCalloutBoxProps {
  callout: EpistemicCallout;
}

export const EpistemicCalloutBox: React.FC<EpistemicCalloutBoxProps> = ({ callout }) => {
  const meta = EPISTEMIC_KIND_META[callout.kind];
  const Icon = meta.Icon;

  return (
    <aside
      aria-label={callout.title}
      className="my-6 border-l-2 px-5 py-4"
      style={{
        borderLeftColor: meta.fg,
        backgroundColor: meta.bg,
      }}
    >
      <div className="mb-1.5 flex flex-wrap items-center gap-2">
        <Icon className="h-4 w-4 shrink-0" style={{ color: meta.fg } as React.CSSProperties} />
        <span className="text-sm font-semibold" style={{ color: meta.fg }}>
          {callout.title}
        </span>
        <span
          className="rounded-sm border px-1.5 py-0.5 text-[11px] font-medium"
          style={{
            color: meta.fg,
            borderColor: meta.bd,
          }}
        >
          {meta.label}
        </span>
      </div>
      <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
        {callout.body}
      </p>
    </aside>
  );
};
