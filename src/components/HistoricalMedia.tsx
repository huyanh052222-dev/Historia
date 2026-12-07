import React, { useCallback, useEffect, useState } from 'react';
import { ImageIcon, PlayCircle, Scale, ExternalLink, X } from 'lucide-react';
import type { MediaAsset } from '../types/library';

interface HistoricalMediaProps {
  media?: MediaAsset[];
  entityLabel?: string;
  /** 'grid' = full gallery for detail views; 'strip' = compact single row for cards. */
  variant?: 'grid' | 'strip';
  className?: string;
}

function licenseMeta(license: string): { label: string; note: string } {
  const l = license.toLowerCase();
  if (l.includes('public domain') || /\bpd\b/.test(l)) {
    return { label: 'Sở hữu công cộng', note: 'Tư liệu thuộc phạm vi công cộng, được tự do tái sử dụng.' };
  }
  if (l.includes('cc0')) {
    return { label: 'CC0', note: 'Tác giả từ bỏ toàn bộ quyền, tự do sử dụng.' };
  }
  if (l.includes('by-sa') || l.includes('share alike')) {
    return { label: 'CC BY-SA', note: 'Ghi công — Chia sẻ tương tự (phải dẫn nguồn và giữ cùng giấy phép).' };
  }
  if (l.includes('by-nc') || l.includes('non-commercial') || l.includes('noncommercial')) {
    return { label: 'CC BY-NC', note: 'Ghi công — Phi thương mại (không dùng cho mục đích thương mại).' };
  }
  if (l.includes('cc by') || /\bby\b/.test(l)) {
    return { label: 'CC BY', note: 'Ghi công (phải dẫn đúng nguồn tác giả).' };
  }
  return { label: license || 'Kiểm chứng nguồn', note: 'Vui lòng đối chiếu trang nguồn trước khi tái sử dụng.' };
}

const Attribution: React.FC<{ asset: MediaAsset; compact?: boolean }> = ({ asset, compact }) => {
  const { label, note } = licenseMeta(asset.license);
  return (
    <div
      className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-snug"
      style={{ color: 'var(--ink-muted)' }}
      title={note}
    >
      <span
        className="inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-medium"
        style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
      >
        <Scale className="h-3 w-3" />
        {label}
      </span>
      {asset.author && asset.author !== '—' && !compact && (
        <span className="truncate" style={{ maxWidth: '16rem' }}>
          {asset.author}
        </span>
      )}
      {asset.date && !compact && <span>· {asset.date}</span>}
      <a
        href={asset.page}
        target="_blank"
        rel="noreferrer noopener"
        className="inline-flex items-center gap-1 underline underline-offset-2 hover:opacity-80"
        style={{ color: 'var(--accent)' }}
      >
        {asset.sourceName}
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
};

const Lightbox: React.FC<{ asset: MediaAsset; onClose: () => void }> = ({ asset, onClose }) => {
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );
  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prev;
    };
  }, [handleKey]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={asset.caption || 'Hình ảnh lịch sử'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.82)' }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center justify-between gap-3 border-b px-4 py-2.5" style={{ borderColor: 'var(--border)' }}>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {asset.caption}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="cursor-pointer border p-1.5"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-1 items-center justify-center overflow-auto p-2" style={{ backgroundColor: '#111' }}>
          {asset.kind === 'video' && asset.srcFull ? (
            <video src={asset.srcFull} controls autoPlay className="max-h-[70vh] w-auto" />
          ) : (
            <img src={asset.srcFull || asset.src} alt={asset.caption} className="max-h-[70vh] w-auto object-contain" />
          )}
        </div>
        <div className="border-t px-4 py-2.5" style={{ borderColor: 'var(--border)' }}>
          <Attribution asset={asset} />
        </div>
      </div>
    </div>
  );
};

export const HistoricalMedia: React.FC<HistoricalMediaProps> = ({ media, entityLabel, variant = 'grid', className = '' }) => {
  const [open, setOpen] = useState<number | null>(null);
  if (!media || media.length === 0) return null;

  const isStrip = variant === 'strip';

  return (
    <section
      aria-label={entityLabel ? `Thư mục hình ảnh — ${entityLabel}` : 'Thư mục hình ảnh lịch sử'}
      className={className}
    >
      <div className="mb-2 flex items-center gap-2">
        <ImageIcon className="h-4 w-4" style={{ color: 'var(--accent)' }} />
        <h3 className="font-catalog m-0 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
          {entityLabel ? `Tư liệu hình ảnh · ${entityLabel}` : 'Tư liệu hình ảnh'}
        </h3>
      </div>

      <div
        className={
          isStrip
            ? 'flex gap-3 overflow-x-auto pb-1'
            : 'grid gap-4'
        }
        style={!isStrip ? { gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' } : undefined}
      >
        {media.map((asset, i) => (
          <figure
            key={`${asset.src}-${i}`}
            className="m-0 border"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-surface)',
              minWidth: isStrip ? '15rem' : undefined,
              maxWidth: isStrip ? '15rem' : undefined,
            }}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0"
              aria-label={`Mở ảnh: ${asset.caption}`}
            >
              <img
                src={asset.thumb || asset.src}
                alt={asset.caption}
                loading="lazy"
                decoding="async"
                className="block h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {asset.kind === 'video' && (
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <PlayCircle className="h-10 w-10 drop-shadow" style={{ color: '#fff' }} />
                </span>
              )}
            </button>
            <figcaption className="px-3 pb-2.5 pt-2">
              <p className="m-0 text-[13px] leading-snug" style={{ color: 'var(--ink-primary)' }}>
                {asset.caption}
              </p>
              <Attribution asset={asset} compact={isStrip} />
            </figcaption>
          </figure>
        ))}
      </div>

      {open !== null && media[open] && <Lightbox asset={media[open]} onClose={() => setOpen(null)} />}
    </section>
  );
};
