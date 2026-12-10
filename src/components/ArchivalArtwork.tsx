import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  Feather,
  Flower2,
  Landmark,
  Library,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import { getAvatarPreset } from './archivalPresets';
import { getBackgroundImage } from '../data/historicalBackgrounds';

interface HistoricalBannerArtworkProps {
  backgroundId?: string | null;
  className?: string;
  showAttribution?: boolean;
}

function ProceduralBackdrop({ id }: { id: string }): React.ReactElement {
  switch (id) {
    case 'ancient-vietnam-map':
      return (
        <div
          className="absolute inset-0 h-full w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, color-mix(in srgb, var(--surface) 88%, var(--primary) 12%), color-mix(in srgb, var(--bg) 78%, var(--accent) 22%))',
          }}
        >
          <svg
            viewBox="0 0 960 240"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-35"
            fill="none"
            aria-hidden="true"
          >
            {[40, 80, 120, 160, 200].map((y) => (
              <line key={y} x1="0" y1={y} x2="960" y2={y} stroke="var(--primary)" strokeWidth="0.6" strokeDasharray="4 6" />
            ))}
            {[120, 240, 360, 480, 600, 720, 840].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="240" stroke="var(--primary)" strokeWidth="0.6" strokeDasharray="4 6" />
            ))}
            <path
              d="M660 18 C710 42 740 76 720 112 C702 146 756 178 712 224"
              stroke="var(--accent)"
              strokeWidth="2.2"
            />
            <path
              d="M640 24 C682 48 708 78 692 114 C676 148 724 180 686 222"
              stroke="var(--primary)"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            <circle cx="835" cy="118" r="46" stroke="var(--primary)" strokeWidth="1" />
            <circle cx="835" cy="118" r="32" stroke="var(--accent)" strokeWidth="0.8" />
            <path d="M835 60 V176 M777 118 H893 M798 81 L872 155 M872 81 L798 155" stroke="var(--primary)" strokeWidth="0.8" />
            <polygon points="835,74 841,118 835,162 829,118" fill="var(--accent)" opacity="0.4" />
          </svg>
        </div>
      );

    case 'dong-son-drum':
      return (
        <div
          className="absolute inset-0 h-full w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, color-mix(in srgb, var(--surface) 84%, var(--accent) 16%), color-mix(in srgb, var(--bg) 82%, var(--primary) 18%))',
          }}
        >
          <svg
            viewBox="0 0 960 240"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-35"
            fill="none"
            aria-hidden="true"
          >
            <g transform="translate(760, 120)">
              <circle r="150" stroke="var(--primary)" strokeWidth="1.2" />
              <circle r="126" stroke="var(--accent)" strokeWidth="1" strokeDasharray="6 4" />
              <circle r="102" stroke="var(--primary)" strokeWidth="1.2" />
              <circle r="76" stroke="var(--primary)" strokeWidth="0.9" strokeDasharray="3 5" />
              <circle r="52" stroke="var(--accent)" strokeWidth="1.2" />
              <circle r="22" stroke="var(--accent)" strokeWidth="1.5" />
              {Array.from({ length: 14 }).map((_, i) => {
                const angle = (i * 360) / 14;
                const rad = (angle * Math.PI) / 180;
                return (
                  <line
                    key={i}
                    x1={22 * Math.cos(rad)}
                    y1={22 * Math.sin(rad)}
                    x2={50 * Math.cos(rad)}
                    y2={50 * Math.sin(rad)}
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                  />
                );
              })}
            </g>
            <line x1="0" y1="208" x2="960" y2="208" stroke="var(--primary)" strokeWidth="0.8" />
            <line x1="0" y1="214" x2="960" y2="214" stroke="var(--accent)" strokeWidth="0.8" strokeDasharray="8 6" />
          </svg>
        </div>
      );

    case 'ly-tran-pattern':
      return (
        <div
          className="absolute inset-0 h-full w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(125deg, color-mix(in srgb, var(--surface) 86%, var(--primary) 14%), color-mix(in srgb, var(--bg) 88%, var(--secondary) 12%))',
          }}
        >
          <svg
            viewBox="0 0 960 240"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-35"
            fill="none"
            aria-hidden="true"
          >
            {[80, 220, 360, 500, 640, 780, 920].map((cx) => (
              <g key={cx} transform={`translate(${cx}, 190)`}>
                <path
                  d="M-50 20 C-40 -10 -15 -34 0 -46 C15 -34 40 -10 50 20 Z"
                  stroke="var(--primary)"
                  strokeWidth="1.1"
                />
                <path
                  d="M-28 20 C-20 -2 -8 -18 0 -26 C8 -18 20 -2 28 20"
                  stroke="var(--accent)"
                  strokeWidth="0.9"
                />
              </g>
            ))}
            <path
              d="M40 76 C120 44 190 102 280 72 C370 42 440 100 540 72 C640 44 720 102 820 70 C870 54 910 68 940 78"
              stroke="var(--primary)"
              strokeWidth="1.2"
            />
            <path
              d="M60 106 C150 76 220 130 320 102 C410 74 490 128 590 100 C690 72 760 124 880 96"
              stroke="var(--accent)"
              strokeWidth="0.9"
              strokeDasharray="5 5"
            />
          </svg>
        </div>
      );

    case 'nguyen-royal-motif':
      return (
        <div
          className="absolute inset-0 h-full w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(130deg, color-mix(in srgb, var(--surface) 84%, var(--accent) 16%), color-mix(in srgb, var(--bg) 80%, var(--primary) 20%))',
          }}
        >
          <svg
            viewBox="0 0 960 240"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-35"
            fill="none"
            aria-hidden="true"
          >
            <rect x="20" y="20" width="920" height="200" stroke="var(--primary)" strokeWidth="1.2" />
            <rect x="30" y="30" width="900" height="180" stroke="var(--accent)" strokeWidth="0.8" />
            {[160, 320, 480, 640, 800].map((x) => (
              <g key={x}>
                <line x1={x} y1="30" x2={x} y2="210" stroke="var(--primary)" strokeWidth="0.5" strokeDasharray="3 5" />
                <rect x={x - 14} y="30" width="28" height="28" stroke="var(--accent)" strokeWidth="0.9" />
                <rect x={x - 14} y="182" width="28" height="28" stroke="var(--accent)" strokeWidth="0.9" />
              </g>
            ))}
            <g transform="translate(812, 72)">
              <rect width="74" height="74" stroke="var(--accent)" strokeWidth="1.8" />
              <rect x="6" y="6" width="62" height="62" stroke="var(--accent)" strokeWidth="0.9" />
              <path d="M18 22 H56 M18 37 H56 M18 52 H56 M37 22 V52" stroke="var(--accent)" strokeWidth="1.5" />
            </g>
          </svg>
        </div>
      );

    case 'historical-geography':
      return (
        <div
          className="absolute inset-0 h-full w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, color-mix(in srgb, var(--surface) 88%, var(--primary) 12%), color-mix(in srgb, var(--bg) 82%, var(--secondary) 18%))',
          }}
        >
          <svg
            viewBox="0 0 960 240"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-35"
            fill="none"
            aria-hidden="true"
          >
            <path d="M-20 180 C140 120 260 210 420 140 C580 70 720 165 980 110" stroke="var(--primary)" strokeWidth="1.1" />
            <path d="M-20 150 C140 90 260 180 420 110 C580 40 720 135 980 80" stroke="var(--primary)" strokeWidth="0.9" />
            <path d="M-20 120 C140 60 260 150 420 80 C580 10 720 105 980 50" stroke="var(--accent)" strokeWidth="0.9" />
            <path d="M-20 210 C140 150 260 235 420 170 C580 100 720 195 980 140" stroke="var(--primary)" strokeWidth="0.8" strokeDasharray="4 4" />
            {[180, 480, 780].map((x) => (
              <g key={x}>
                <circle cx={x} cy={110} r="4" fill="var(--accent)" />
                <circle cx={x} cy={110} r="12" stroke="var(--accent)" strokeWidth="0.8" />
              </g>
            ))}
          </svg>
        </div>
      );

    case 'heritage-monuments':
      return (
        <div
          className="absolute inset-0 h-full w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, color-mix(in srgb, var(--surface) 82%, var(--primary) 18%), color-mix(in srgb, var(--bg) 88%, var(--accent) 12%))',
          }}
        >
          <svg
            viewBox="0 0 960 240"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-35"
            fill="none"
            aria-hidden="true"
          >
            <path d="M0 196 Q160 132 320 176 T680 164 T960 186 L960 240 L0 240 Z" stroke="var(--primary)" strokeWidth="1" />
            <g transform="translate(690, 58)">
              <path d="M24 38 Q70 24 116 38 L104 54 H36 Z" stroke="var(--accent)" strokeWidth="1.4" />
              <path d="M8 74 Q70 58 132 74 L120 90 H20 Z" stroke="var(--primary)" strokeWidth="1.4" />
              <circle cx="70" cy="70" r="11" stroke="var(--accent)" strokeWidth="1.3" />
              <line x1="36" y1="90" x2="36" y2="140" stroke="var(--primary)" strokeWidth="1.5" />
              <line x1="56" y1="90" x2="56" y2="140" stroke="var(--primary)" strokeWidth="1.5" />
              <line x1="84" y1="90" x2="84" y2="140" stroke="var(--primary)" strokeWidth="1.5" />
              <line x1="104" y1="90" x2="104" y2="140" stroke="var(--primary)" strokeWidth="1.5" />
            </g>
            <line x1="560" y1="208" x2="900" y2="208" stroke="var(--primary)" strokeWidth="0.9" />
            <line x1="610" y1="218" x2="860" y2="218" stroke="var(--accent)" strokeWidth="0.7" strokeDasharray="6 6" />
          </svg>
        </div>
      );

    case 'dong-ho-painting':
    case 'hang-trong-painting':
    case 'lang-sinh-painting':
    case 'dong-ho-chicken':
      return (
        <div
          className="absolute inset-0 h-full w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, color-mix(in srgb, var(--surface) 82%, #C9A24B 18%), color-mix(in srgb, var(--bg) 80%, var(--accent) 20%))',
          }}
        >
          <svg
            viewBox="0 0 960 240"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-35"
            fill="none"
            aria-hidden="true"
          >
            <rect x="24" y="20" width="912" height="200" stroke="var(--primary)" strokeWidth="1.2" />
            <rect x="32" y="28" width="896" height="184" stroke="var(--primary)" strokeWidth="0.7" strokeDasharray="4 5" />
            {/* Stylised nod to Đông Hồ woodblock conventions: black-line fowl + red seal block */}
            <g transform="translate(150, 120)" stroke="var(--primary)" strokeWidth="1.6" fill="none">
              <ellipse cx="0" cy="0" rx="40" ry="26" />
              <path d="M36 -14 q26 -14 40 6 q-6 22 -34 18" />
              <path d="M-40 -4 q-24 -18 -40 -2 q10 16 34 12" />
              <path d="M-6 26 l-4 22 M14 24 l4 22" />
              <circle cx="52" cy="-6" r="2.5" fill="var(--primary)" />
            </g>
            <rect x="820" y="150" width="52" height="52" fill="var(--accent)" opacity="0.5" />
            <path d="M832 168 H860 M832 184 H860 M846 158 V194" stroke="var(--surface)" strokeWidth="2.4" />
          </svg>
        </div>
      );

    default:
      return (
        <div
          className="absolute inset-0 h-full w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, var(--surface), color-mix(in srgb, var(--bg) 82%, var(--primary) 18%))',
          }}
        >
          <svg
            viewBox="0 0 960 240"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-30"
            fill="none"
            aria-hidden="true"
          >
            <rect x="24" y="20" width="912" height="200" stroke="var(--primary)" strokeWidth="1.2" />
            <rect x="32" y="28" width="896" height="184" stroke="var(--primary)" strokeWidth="0.7" />
            {Array.from({ length: 14 }).map((_, i) => (
              <line
                key={i}
                x1={88 + i * 60}
                y1="28"
                x2={88 + i * 60}
                y2="212"
                stroke="var(--primary)"
                strokeWidth="0.55"
              />
            ))}
            <rect x="840" y="138" width="46" height="46" stroke="var(--accent)" strokeWidth="1.4" />
            <line x1="850" y1="152" x2="876" y2="152" stroke="var(--accent)" strokeWidth="1.1" />
            <line x1="850" y1="164" x2="876" y2="164" stroke="var(--accent)" strokeWidth="1.1" />
          </svg>
        </div>
      );
  }
}

// Real Wikimedia Commons photograph layered over the theme surface, with a scrim
// so foreground text stays legible; falls back to the procedural motif backdrop if
// the remote image cannot be fetched. Attribution is shown for CC BY / BY-SA assets.
export const HistoricalBannerArtwork: React.FC<HistoricalBannerArtworkProps> = ({
  backgroundId,
  className = '',
  showAttribution = false,
}) => {
  const id = backgroundId || 'dong-ho-painting';
  const media = getBackgroundImage(id);
  const [failed, setFailed] = useState(false);
  const useImage = media && !failed && /^(https?:)?\/\//.test(media.src);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background:
          'linear-gradient(135deg, color-mix(in srgb, var(--surface) 88%, var(--primary) 12%), color-mix(in srgb, var(--bg) 80%, var(--accent) 20%))',
      }}
    >
      {useImage ? (
        <>
          <img
            src={media.src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ opacity: 0.95 }}
            onError={() => setFailed(true)}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, color-mix(in srgb, var(--surface) 22%, transparent), color-mix(in srgb, var(--bg) 8%, transparent))',
            }}
          />
        </>
      ) : (
        <ProceduralBackdrop id={id} />
      )}
      {showAttribution && media && (
        <a
          href={media.page}
          target="_blank"
          rel="noreferrer noopener"
          className="font-catalog absolute right-1.5 top-1 max-w-[70%] truncate rounded bg-black/35 px-1.5 py-0.5 text-[9px] leading-tight text-white/85 backdrop-blur-sm hover:text-white"
          title={`${media.caption} — ${media.license} — ${media.author} (Wikimedia Commons)`}
        >
          {media.license} · Wikimedia Commons
        </a>
      )}
    </div>
  );
};

interface ResearcherAvatarProps {
  avatarUrl?: string | null;
  presetAvatarId?: string | null;
  displayName?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const SIZE_CLASSES: Record<NonNullable<ResearcherAvatarProps['size']>, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-20 w-20 text-xl',
  xl: 'h-24 w-24 text-2xl',
};

export const ResearcherAvatar: React.FC<ResearcherAvatarProps> = ({
  avatarUrl,
  presetAvatarId,
  displayName,
  size = 'md',
}) => {
  const preset = getAvatarPreset(presetAvatarId);
  const sizeCls = SIZE_CLASSES[size];

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={displayName ? `Ảnh đại diện của ${displayName}` : 'Ảnh đại diện nhà nghiên cứu'}
        className={`${sizeCls} shrink-0 border object-cover`}
        style={{ borderColor: 'var(--border-strong)' }}
      />
    );
  }

  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : size === 'md' ? 'h-4 w-4' : 'h-7 w-7';
  const Icon =
    preset.id === 'lotus-seal'
      ? Flower2
      : preset.id === 'bronze-drum'
        ? Compass
        : preset.id === 'imperial-scroll'
          ? ScrollText
          : preset.id === 'scholar-brush'
            ? Feather
            : preset.id === 'citadel-gate'
              ? Landmark
              : preset.id === 'lac-bird'
                ? Sparkles
                : preset.id === 'ceramic-celadon'
                  ? BookOpen
                  : Library;

  return (
    <div
      className={`${sizeCls} flex shrink-0 flex-col items-center justify-center border font-display font-semibold select-none`}
      style={{
        backgroundColor: preset.accentBg,
        color: preset.accentFg,
        borderColor: 'var(--border-strong)',
      }}
      aria-label={displayName ? `Biểu tượng đại diện ${displayName}` : preset.label}
    >
      <Icon className={iconSize} />
      {(size === 'lg' || size === 'xl') && (
        <span className="font-catalog mt-1 text-[10px] tracking-wider opacity-85">
          {preset.monogram}
        </span>
      )}
    </div>
  );
};
