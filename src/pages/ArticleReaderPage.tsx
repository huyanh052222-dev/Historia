import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  Heart,
  List,
  MapPin,
  PenLine,
  Plus,
  RotateCcw,
  Trash2,
  Type,
  Users,
} from 'lucide-react';
import {
  ARTICLES,
  getArticleById,
  getArticleBySlug,
  getEventById,
  getFigureById,
  getPeriodById,
  getSourceById,
} from '../data';
import { useLibrary } from '../context/LibraryContext';
import { EpistemicBadge, EpistemicCalloutBox } from '../components/EpistemicBadge';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { getMediaFor } from '../data/media';
import { SourceList } from '../components/SourceList';
import type {
  ArchivalPlate,
  ArchivalPlateMotif,
  ArticleSectionKey,
  EventRecord,
  FigureRecord,
  FontSizePreset,
  SourceRecord,
} from '../types/library';

const FONT_SIZE_OPTIONS: { value: FontSizePreset; label: string }[] = [
  { value: 'small', label: 'Nhỏ' },
  { value: 'medium', label: 'Vừa' },
  { value: 'large', label: 'Lớn' },
];

function stripLeadingSectionNumber(title: string): string {
  return title.replace(/^\d+\.\s*/, '');
}

const PlateMotifSvg: React.FC<{ motif: ArchivalPlateMotif }> = ({ motif }) => {
  const strokeColor = 'var(--accent)';
  const sealColor = 'var(--seal)';

  switch (motif) {
    case 'bronze-drum':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="52" stroke={strokeColor} strokeWidth="1.2" />
          <circle cx="60" cy="60" r="40" stroke={strokeColor} strokeWidth="0.9" strokeDasharray="3 3" />
          <circle cx="60" cy="60" r="24" stroke={strokeColor} strokeWidth="1.2" />
          <circle cx="60" cy="60" r="10" stroke={sealColor} strokeWidth="1.2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="60"
              y1="60"
              x2={60 + 22 * Math.cos((deg * Math.PI) / 180)}
              y2={60 + 22 * Math.sin((deg * Math.PI) / 180)}
              stroke={sealColor}
              strokeWidth="0.9"
            />
          ))}
        </svg>
      );
    case 'citadel':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M60 14 C90 14 106 34 106 60 C106 88 86 106 58 106 C30 106 14 84 16 58 C18 36 36 22 60 24 C82 26 94 42 92 62 C90 80 74 92 56 90 C40 88 30 74 34 58 C38 44 50 38 62 42 C72 45 76 55 72 64 C68 72 58 74 52 68"
            stroke={strokeColor}
            strokeWidth="1.3"
          />
          <rect x="54" y="54" width="12" height="12" stroke={sealColor} strokeWidth="1.2" />
        </svg>
      );
    case 'river-stakes':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 78 Q36 68 60 78 T108 78" stroke={strokeColor} strokeWidth="1.2" />
          <path d="M12 92 Q36 82 60 92 T108 92" stroke={strokeColor} strokeWidth="0.9" />
          <path d="M28 84 L38 30 L42 84" stroke={sealColor} strokeWidth="1.3" />
          <path d="M56 88 L64 24 L69 88" stroke={strokeColor} strokeWidth="1.3" />
          <path d="M82 84 L90 34 L94 84" stroke={sealColor} strokeWidth="1.3" />
        </svg>
      );
    case 'imperial-seal':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="80" height="80" stroke={sealColor} strokeWidth="1.5" />
          <rect x="27" y="27" width="66" height="66" stroke={sealColor} strokeWidth="0.9" />
          <path d="M40 42 H80 M40 60 H80 M40 78 H80 M60 42 V78" stroke={sealColor} strokeWidth="1.4" />
        </svg>
      );
    case 'dragon-scroll':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0" fill="none" aria-hidden="true">
          <rect x="24" y="18" width="72" height="84" stroke={strokeColor} strokeWidth="1.2" />
          <line x1="16" y1="18" x2="104" y2="18" stroke={sealColor} strokeWidth="2" />
          <line x1="16" y1="102" x2="104" y2="102" stroke={sealColor} strokeWidth="2" />
          <path d="M36 40 C48 28 72 52 84 40" stroke={strokeColor} strokeWidth="1.1" />
          <path d="M36 60 C48 48 72 72 84 60" stroke={strokeColor} strokeWidth="1.1" />
          <path d="M36 80 C48 68 72 92 84 80" stroke={strokeColor} strokeWidth="1.1" />
        </svg>
      );
    case 'edict':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0" fill="none" aria-hidden="true">
          <rect x="22" y="16" width="76" height="88" stroke={strokeColor} strokeWidth="1.2" />
          <line x1="40" y1="30" x2="40" y2="90" stroke={strokeColor} strokeWidth="1" />
          <line x1="54" y1="30" x2="54" y2="90" stroke={strokeColor} strokeWidth="1" />
          <line x1="68" y1="30" x2="68" y2="90" stroke={strokeColor} strokeWidth="1" />
          <line x1="82" y1="30" x2="82" y2="90" stroke={strokeColor} strokeWidth="1" />
          <rect x="28" y="76" width="16" height="16" stroke={sealColor} strokeWidth="1.3" />
        </svg>
      );
    case 'stele':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0" fill="none" aria-hidden="true">
          <path d="M32 96 V38 C32 22 44 16 60 16 C76 16 88 22 88 38 V96 Z" stroke={strokeColor} strokeWidth="1.3" />
          <rect x="22" y="96" width="76" height="10" stroke={strokeColor} strokeWidth="1.2" />
          <line x1="44" y1="42" x2="76" y2="42" stroke={sealColor} strokeWidth="1.1" />
          <line x1="44" y1="54" x2="76" y2="54" stroke={strokeColor} strokeWidth="0.9" />
          <line x1="44" y1="66" x2="76" y2="66" stroke={strokeColor} strokeWidth="0.9" />
          <line x1="44" y1="78" x2="76" y2="78" stroke={strokeColor} strokeWidth="0.9" />
        </svg>
      );
    case 'woodblock':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0" fill="none" aria-hidden="true">
          <rect x="16" y="24" width="88" height="72" stroke={strokeColor} strokeWidth="1.3" />
          <rect x="22" y="30" width="76" height="60" stroke={strokeColor} strokeWidth="0.9" />
          <line x1="60" y1="30" x2="60" y2="90" stroke={sealColor} strokeWidth="1.2" />
          <line x1="34" y1="42" x2="50" y2="42" stroke={strokeColor} strokeWidth="1" />
          <line x1="34" y1="54" x2="50" y2="54" stroke={strokeColor} strokeWidth="1" />
          <line x1="34" y1="66" x2="50" y2="66" stroke={strokeColor} strokeWidth="1" />
          <line x1="70" y1="42" x2="86" y2="42" stroke={strokeColor} strokeWidth="1" />
          <line x1="70" y1="54" x2="86" y2="54" stroke={strokeColor} strokeWidth="1" />
          <line x1="70" y1="66" x2="86" y2="66" stroke={strokeColor} strokeWidth="1" />
        </svg>
      );
    case 'colonial-map':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0" fill="none" aria-hidden="true">
          <rect x="18" y="18" width="84" height="84" stroke={strokeColor} strokeWidth="1.2" />
          <line x1="18" y1="46" x2="102" y2="46" stroke={strokeColor} strokeWidth="0.7" strokeDasharray="3 3" />
          <line x1="18" y1="74" x2="102" y2="74" stroke={strokeColor} strokeWidth="0.7" strokeDasharray="3 3" />
          <line x1="46" y1="18" x2="46" y2="102" stroke={strokeColor} strokeWidth="0.7" strokeDasharray="3 3" />
          <line x1="74" y1="18" x2="74" y2="102" stroke={strokeColor} strokeWidth="0.7" strokeDasharray="3 3" />
          <path d="M52 26 C64 36 72 52 68 68 C64 82 54 90 48 94" stroke={sealColor} strokeWidth="1.6" />
        </svg>
      );
    case 'archive-folio':
    default:
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0" fill="none" aria-hidden="true">
          <rect x="24" y="16" width="68" height="88" stroke={strokeColor} strokeWidth="1.2" />
          <rect x="30" y="22" width="68" height="88" stroke={strokeColor} strokeWidth="0.9" strokeDasharray="3 2" />
          <line x1="38" y1="40" x2="78" y2="40" stroke={sealColor} strokeWidth="1.3" />
          <line x1="38" y1="54" x2="78" y2="54" stroke={strokeColor} strokeWidth="0.9" />
          <line x1="38" y1="66" x2="70" y2="66" stroke={strokeColor} strokeWidth="0.9" />
          <line x1="38" y1="78" x2="64" y2="78" stroke={strokeColor} strokeWidth="0.9" />
        </svg>
      );
  }
};

const ArchivalPlateFigure: React.FC<{ plate: ArchivalPlate }> = ({ plate }) => (
  <figure
    className="my-8 border p-5 sm:p-6"
    style={{
      backgroundColor: 'var(--bg-surface)',
      borderColor: 'var(--border-strong)',
    }}
  >
    <div
      className="flex flex-col gap-5 border p-5 sm:flex-row sm:items-center sm:justify-between"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-catalog font-semibold" style={{ color: 'var(--seal)' }}>
            {plate.catalogCode}
          </span>
          <span className="font-catalog" style={{ color: 'var(--ink-muted)' }}>
            {plate.eraLabel}
          </span>
          <span style={{ color: 'var(--ink-muted)' }}>{plate.locationLabel}</span>
        </div>
        <div
          className="font-display text-lg font-medium leading-snug sm:text-xl"
          style={{ color: 'var(--ink-primary)' }}
        >
          {plate.title}
        </div>
      </div>
      <PlateMotifSvg motif={plate.motif} />
    </div>
    <figcaption className="mt-3 space-y-1 text-xs leading-relaxed">
      <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>
        {plate.caption}
      </p>
      <p className="m-0 italic" style={{ color: 'var(--ink-muted)' }}>
        Ghi chú tư liệu họa bản: {plate.attributionNote}
      </p>
    </figcaption>
  </figure>
);

export const ArticleReaderPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  const {
    state,
    setFontSize,
    setSerifBody,
    toggleBookmark,
    isBookmarked,
    toggleFavorite,
    isFavorite,
    toggleRead,
    isRead,
    recordArticleVisit,
    updateReadingProgress,
    getReadingProgress,
    discoverEntity,
    isEntityDiscovered,
    addNote,
    updateNote,
    deleteNote,
    getNotesByArticle,
  } = useLibrary();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>('section-overview');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Personal notes UI state
  const [noteContent, setNoteContent] = useState('');
  const [noteSection, setNoteSection] = useState<ArticleSectionKey | 'references' | ''>('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  // Saved position restoration notice
  const [resumePrompt, setResumePrompt] = useState<{ percent: number; scrollY?: number; sectionId?: string } | null>(null);

  const articleBodyRef = useRef<HTMLElement | null>(null);
  const notesPanelRef = useRef<HTMLElement | null>(null);
  const lastSavedRef = useRef<number>(0);

  const period = article ? getPeriodById(article.periodId) : undefined;

  const tocItems = useMemo(() => {
    if (!article) return [];
    const items = article.sections.map((sec, idx) => ({
      id: `section-${sec.key}`,
      key: sec.key as ArticleSectionKey | 'references',
      number: idx + 1,
      title: stripLeadingSectionNumber(sec.title),
    }));
    items.push({
      id: 'section-references',
      key: 'references',
      number: article.sections.length + 1,
      title: 'Tài liệu tham khảo & Kiểm chứng',
    });
    return items;
  }, [article]);

  // Record visit & check if user had previous scroll position
  useEffect(() => {
    if (!article) return;
    const saved = getReadingProgress(article.id);
    if (saved && saved.progressPercent >= 10 && saved.progressPercent < 98) {
      setResumePrompt({
        percent: saved.progressPercent,
        scrollY: saved.lastScrollY,
        sectionId: saved.lastSectionId,
      });
    } else {
      setResumePrompt(null);
    }
    recordArticleVisit(article.id);
    if (period) {
      discoverEntity('period', period.id, period.id, period.title);
    }
    setActiveSectionId(article.sections[0] ? `section-${article.sections[0].key}` : 'section-references');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [article?.id]);

  // Live scroll progress & active TOC section tracking
  useEffect(() => {
    if (!article) return;

    let rafId = 0;

    const computeScroll = () => {
      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop;
      const totalScrollable = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(100, (scrollTop / totalScrollable) * 100));
      setScrollProgress(pct);

      // Find active section
      let currentId = tocItems[0]?.id ?? 'section-overview';
      const offset = 140;
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            currentId = item.id;
          }
        }
      }
      setActiveSectionId(currentId);

      // Throttle localStorage saves to every ~400ms
      const now = Date.now();
      if (now - lastSavedRef.current > 400) {
        lastSavedRef.current = now;
        updateReadingProgress(article.id, pct, currentId, scrollTop);
      }
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    computeScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [article, tocItems, updateReadingProgress]);

  const sources = useMemo(() => {
    if (!article) return [];
    return article.sourceIds
      .map((id) => getSourceById(id))
      .filter((s): s is SourceRecord => Boolean(s));
  }, [article]);

  const relatedEvents = useMemo(() => {
    if (!article) return [];
    return article.eventIds
      .map((id) => getEventById(id))
      .filter((e): e is EventRecord => Boolean(e));
  }, [article]);

  const relatedFigures = useMemo(() => {
    if (!article) return [];
    return article.figureIds
      .map((id) => getFigureById(id))
      .filter((f): f is FigureRecord => Boolean(f));
  }, [article]);

  const articleMedia = useMemo(() => {
    if (!article) return [];
    const ids = [article.periodId, ...article.eventIds, ...article.figureIds];
    const out: ReturnType<typeof getMediaFor>[number][] = [];
    const seen = new Set<string>();
    for (const id of ids) {
      for (const m of getMediaFor(id)) {
        if (seen.has(m.src)) continue;
        seen.add(m.src);
        out.push(m);
      }
    }
    return out.slice(0, 6);
  }, [article]);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const direct = article.relatedArticleIds
      .map((id) => getArticleById(id))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
    if (direct.length > 0) return direct;
    return ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);
  }, [article]);

  if (!article) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-2xl font-medium" style={{ color: 'var(--ink-primary)' }}>
          Không tìm thấy bài chuyên khảo
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Bài viết bạn tìm không có trong thư mục hiện tại.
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

  const bookmarked = isBookmarked(article.id);
  const favorited = isFavorite(article.id);
  const read = isRead(article.id);
  const articleNotes = getNotesByArticle(article.id);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileTocOpen(false);
    }
  };

  const handleResumeReading = () => {
    if (!resumePrompt) return;
    if (resumePrompt.sectionId) {
      const el = document.getElementById(resumePrompt.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setResumePrompt(null);
        return;
      }
    }
    if (typeof resumePrompt.scrollY === 'number') {
      window.scrollTo({ top: resumePrompt.scrollY, behavior: 'smooth' });
    }
    setResumePrompt(null);
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    await addNote(article.id, noteContent, noteSection || undefined);
    setNoteContent('');
    setNoteSection('');
  };

  const handleSaveEditNote = async (noteId: string) => {
    if (!editingText.trim()) return;
    await updateNote(noteId, editingText);
    setEditingNoteId(null);
    setEditingText('');
  };

  const getSectionLabel = (key?: ArticleSectionKey | 'references') => {
    if (!key) return null;
    if (key === 'references') return 'Mục 12: Tài liệu tham khảo';
    const found = tocItems.find((t) => t.key === key);
    return found ? `Mục ${found.number}: ${found.title}` : null;
  };

  return (
    <>
      {/* Fixed Top Reading Progress Bar */}
      <div
        role="progressbar"
        aria-label="Tiến độ đọc bài viết"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="fixed left-0 right-0 top-0 z-50 h-[3px]"
        style={{ backgroundColor: 'transparent' }}
      >
        <div
          className="h-full transition-[width] duration-150"
          style={{
            width: `${scrollProgress}%`,
            backgroundColor: 'var(--accent)',
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Đường dẫn bài viết"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs"
          style={{ color: 'var(--ink-muted)' }}
        >
          <Link to="/" className="no-underline hover:underline" style={{ color: 'var(--ink-secondary)' }}>
            Trang chủ
          </Link>
          <span>/</span>
          {period && (
            <>
              <Link
                to={`/giai-doan/${period.slug}`}
                className="no-underline hover:underline"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Chương {period.romanNumeral}: {period.shortTitle}
              </Link>
              <span>/</span>
            </>
          )}
          <span style={{ color: 'var(--ink-primary)' }}>Chuyên khảo</span>
        </nav>

        {/* Resume Previous Position Banner */}
        {resumePrompt && (
          <div
            className="mb-6 flex flex-wrap items-center justify-between gap-3 border px-4 py-3 text-xs"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
              color: 'var(--ink-primary)',
            }}
          >
            <span>
              Bạn đã đọc đến <strong className="font-catalog">{resumePrompt.percent}%</strong> chuyên khảo này ở phiên trước.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResumeReading}
                className="inline-flex cursor-pointer items-center gap-1 border px-2.5 py-1 font-medium"
                style={{
                  borderColor: 'var(--accent)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Trở lại vị trí đang đọc</span>
              </button>
              <button
                type="button"
                onClick={() => setResumePrompt(null)}
                className="cursor-pointer bg-transparent px-2 py-1 text-xs"
                style={{ color: 'var(--ink-muted)' }}
              >
                Bỏ qua
              </button>
            </div>
          </div>
        )}

        {/* Two-Column Reading Room Layout: Sticky Left TOC + Main Folio */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Desktop Sticky Table of Contents */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 space-y-5">
              <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                <span className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  Mục lục chuyên khảo
                </span>
                <span className="font-catalog text-xs" style={{ color: 'var(--accent)' }}>
                  {Math.round(scrollProgress)}%
                </span>
              </div>

              <nav aria-label="Mục lục bài viết">
                <ol className="m-0 list-none space-y-1 p-0">
                  {tocItems.map((item) => {
                    const active = activeSectionId === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          className="flex w-full cursor-pointer items-start gap-2 border-l-2 bg-transparent py-1.5 pl-3 text-left text-xs leading-snug transition-colors"
                          style={{
                            borderLeftColor: active ? 'var(--accent)' : 'var(--border)',
                            color: active ? 'var(--accent)' : 'var(--ink-muted)',
                            fontWeight: active ? 600 : 400,
                          }}
                        >
                          <span className="font-catalog w-5 shrink-0">{item.number}.</span>
                          <span>{item.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div className="border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                <button
                  type="button"
                  onClick={() => notesPanelRef.current?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex w-full cursor-pointer items-center justify-between border px-3 py-2 text-xs transition-colors hover:bg-[var(--bg-subtle)]"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <PenLine className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    <span>Ghi chú cá nhân</span>
                  </span>
                  <span className="font-catalog">{articleNotes.length}</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Main Reading Column */}
          <article ref={articleBodyRef} className="min-w-0 lg:col-span-9">
            {/* Mobile Collapsible TOC */}
            <div className="mb-6 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((o) => !o)}
                className="flex w-full cursor-pointer items-center justify-between border px-4 py-2.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <List className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <span>Mục lục bài viết ({tocItems.length} mục)</span>
                </span>
                <span className="font-catalog" style={{ color: 'var(--accent)' }}>
                  {Math.round(scrollProgress)}%
                </span>
              </button>
              {mobileTocOpen && (
                <ol
                  className="m-0 list-none border border-t-0 p-3 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border)',
                  }}
                >
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className="flex w-full cursor-pointer items-start gap-2 bg-transparent py-1.5 text-left"
                        style={{
                          color:
                            activeSectionId === item.id ? 'var(--accent)' : 'var(--ink-secondary)',
                          fontWeight: activeSectionId === item.id ? 600 : 400,
                        }}
                      >
                        <span className="font-catalog w-5 shrink-0">{item.number}.</span>
                        <span>{item.title}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {/* Article Header */}
            <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <EpistemicBadge kind={article.epistemicKind} />
                <EpistemicBadge status={article.verificationStatus} />
                {article.researchCutoff && (
                  <span
                    className="font-catalog rounded-sm border px-2 py-0.5 text-xs"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    Mốc cập nhật nghiên cứu: {article.researchCutoff}
                  </span>
                )}
              </div>

              <h1
                className="font-display m-0 text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-[2.5rem]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {article.title}
              </h1>

              <p
                className="font-display mt-3 text-lg italic leading-relaxed sm:text-xl"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {article.subtitle}
              </p>

              {/* Archival Metadata Grid */}
              <dl
                className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t pt-4 text-xs sm:grid-cols-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <div>
                  <dt style={{ color: 'var(--ink-muted)' }}>Niên đại</dt>
                  <dd className="font-catalog m-0 mt-0.5 font-medium" style={{ color: 'var(--ink-primary)' }}>
                    {article.timeframe}
                  </dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--ink-muted)' }}>Không gian địa lý</dt>
                  <dd className="m-0 mt-0.5 font-medium" style={{ color: 'var(--ink-primary)' }}>
                    {article.location}
                  </dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--ink-muted)' }}>Thời lượng & Độ dài</dt>
                  <dd className="font-catalog m-0 mt-0.5 font-medium" style={{ color: 'var(--ink-primary)' }}>
                    {article.readingTimeMinutes} phút / {article.wordCount.toLocaleString('vi-VN')} từ
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt style={{ color: 'var(--ink-muted)' }}>Lĩnh vực</dt>
                  <dd className="m-0 mt-1 flex flex-wrap gap-1.5">
                    {article.domains.map((domain) => (
                      <Link
                        key={domain}
                        to={`/tim-kiem?domain=${encodeURIComponent(domain)}`}
                        className="border px-2 py-0.5 text-[11px] no-underline hover:border-[var(--accent)]"
                        style={{
                          borderColor: 'var(--border)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {domain}
                      </Link>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--ink-muted)' }}>Cập nhật hồ sơ</dt>
                  <dd className="font-catalog m-0 mt-0.5 font-medium" style={{ color: 'var(--ink-primary)' }}>
                    {article.updatedAt}
                  </dd>
                </div>
              </dl>

              {/* Transparent Verification Note */}
              <p
                className="m-0 mt-4 border-l-2 pl-3 text-xs leading-relaxed"
                style={{
                  borderColor: 'var(--accent)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ink-primary)' }}>Ghi chú kiểm chứng:</strong>{' '}
                {article.verificationNote}
              </p>
            </header>

            <HistoricalMedia
              className="mt-6"
              media={articleMedia}
              entityLabel={`Tư liệu · ${article.title}`}
              variant="grid"
            />

            {/* Reader Action & Typography Bar */}
            <div
              className="mt-5 flex flex-wrap items-center justify-between gap-3 border px-3.5 py-2.5 text-xs"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleBookmark(article.id)}
                  aria-pressed={bookmarked}
                  className="inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 font-medium transition-colors"
                  style={{
                    borderColor: bookmarked ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: bookmarked ? 'var(--accent-soft)' : 'transparent',
                    color: bookmarked ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current' : ''}`} />
                  <span>{bookmarked ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavorite(article.id)}
                  aria-pressed={favorited}
                  className="inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 font-medium transition-colors"
                  style={{
                    borderColor: favorited ? 'var(--seal)' : 'var(--border)',
                    backgroundColor: favorited ? 'var(--seal-soft)' : 'transparent',
                    color: favorited ? 'var(--seal)' : 'var(--ink-secondary)',
                  }}
                >
                  <Heart className={`h-3.5 w-3.5 ${favorited ? 'fill-current' : ''}`} />
                  <span>{favorited ? 'Đã yêu thích' : 'Yêu thích'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleRead(article.id)}
                  aria-pressed={read}
                  className="inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 font-medium transition-colors"
                  style={{
                    borderColor: read ? 'var(--ep-fact-bd)' : 'var(--border)',
                    backgroundColor: read ? 'var(--ep-fact-bg)' : 'transparent',
                    color: read ? 'var(--ep-fact-fg)' : 'var(--ink-secondary)',
                  }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{read ? 'Đã đọc xong' : 'Đánh dấu đã đọc'}</span>
                </button>
              </div>

              {/* Font Size & Serif/Sans Controls */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1" role="group" aria-label="Cỡ chữ đọc">
                  <Type className="mr-1 h-3.5 w-3.5" style={{ color: 'var(--ink-muted)' }} />
                  {FONT_SIZE_OPTIONS.map((opt) => {
                    const active = state.fontSize === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setFontSize(opt.value)}
                        aria-pressed={active}
                        className="cursor-pointer border px-2 py-1 text-xs"
                        style={{
                          borderColor: active ? 'var(--accent)' : 'var(--border)',
                          backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                          color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setSerifBody(!state.serifBody)}
                  title="Chuyển kiểu chữ nội dung giữa Serif và Sans-serif"
                  className="cursor-pointer border px-2 py-1 text-xs"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'transparent',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {state.serifBody ? 'Chữ có chân' : 'Chữ không chân'}
                </button>
              </div>
            </div>

            {/* Editorial Archival Plate (NO fake stock photos!) */}
            <ArchivalPlateFigure plate={article.archivalPlate} />

            {/* Abstract / Lead */}
            <div
              className="article-prose mb-10 border-l-2 pl-5 italic"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}
            >
              <p className="m-0">{article.abstract}</p>
            </div>

            {/* Full 11 Structured Narrative Sections */}
            <div className="space-y-12">
              {article.sections.map((section, idx) => (
                <section
                  key={section.key}
                  id={`section-${section.key}`}
                  className="scroll-mt-24"
                >
                  <div className="mb-4 flex items-baseline gap-3 border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                    <span
                      className="font-catalog text-xs font-semibold"
                      style={{ color: 'var(--accent)' }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2
                      className="font-display m-0 text-2xl font-medium leading-snug"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {stripLeadingSectionNumber(section.title)}
                    </h2>
                  </div>

                  <div className="article-prose">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.keyPoints && section.keyPoints.length > 0 && (
                    <div
                      className="mt-5 max-w-[68ch] border px-5 py-4"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      <h3
                        className="m-0 mb-2 text-xs font-semibold"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        Điểm chốt cần lưu ý
                      </h3>
                      <ul
                        className="m-0 space-y-1.5 pl-4 text-sm leading-relaxed"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {section.keyPoints.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {section.epistemicCallout && (
                    <div className="max-w-[68ch]">
                      <EpistemicCalloutBox callout={section.epistemicCallout} />
                    </div>
                  )}
                </section>
              ))}

              {/* Section 12: Tài liệu tham khảo */}
              <section id="section-references" className="scroll-mt-24 pt-4">
                <div className="mb-5 flex items-baseline gap-3 border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                  <span
                    className="font-catalog text-xs font-semibold"
                    style={{ color: 'var(--accent)' }}
                  >
                    {String(article.sections.length + 1).padStart(2, '0')}
                  </span>
                  <h2
                    className="font-display m-0 text-2xl font-medium"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Tài liệu tham khảo & Kiểm chứng sử liệu
                  </h2>
                </div>
                <SourceList sources={sources} />
              </section>
            </div>

            {/* Inline Personal Notes Panel */}
            <section
              ref={notesPanelRef}
              aria-labelledby="article-notes-heading"
              className="mt-14 border p-5 sm:p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <PenLine className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <h2
                    id="article-notes-heading"
                    className="font-display m-0 text-xl font-medium"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Ghi chú nghiên cứu cá nhân ({articleNotes.length})
                  </h2>
                </div>
                <Link
                  to="/kho-ca-nhan"
                  className="text-xs no-underline hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  Quản lý toàn bộ ghi chú
                </Link>
              </div>

              <form onSubmit={handleAddNote} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="new-note-textarea" className="sr-only">
                      Nội dung ghi chú cá nhân
                    </label>
                    <textarea
                      id="new-note-textarea"
                      rows={3}
                      value={noteContent}
                      onChange={(e) => setNoteContent(e.target.value)}
                      placeholder="Ghi lại nhận xét, câu hỏi đối chiếu tư liệu gốc hoặc đoạn trích cần nhớ cho bài viết này..."
                      className="w-full resize-y border px-3 py-2 text-sm leading-relaxed"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border)',
                        color: 'var(--ink-primary)',
                      }}
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-2">
                    <div>
                      <label
                        htmlFor="note-section-select"
                        className="mb-1 block text-xs"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        Gắn với mục (tùy chọn)
                      </label>
                      <select
                        id="note-section-select"
                        value={noteSection}
                        onChange={(e) =>
                          setNoteSection(e.target.value as ArticleSectionKey | 'references' | '')
                        }
                        className="w-full border px-2.5 py-2 text-xs"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        <option value="">Toàn bài viết</option>
                        {tocItems.map((item) => (
                          <option key={item.key} value={item.key}>
                            {item.number}. {item.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="submit"
                      disabled={!noteContent.trim()}
                      className="inline-flex cursor-pointer items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Lưu ghi chú</span>
                    </button>
                  </div>
                </div>
              </form>

              {articleNotes.length > 0 && (
                <ul
                  className="m-0 mt-5 list-none divide-y border-t p-0"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {articleNotes.map((note) => {
                    const isEditing = editingNoteId === note.id;
                    const secLabel = getSectionLabel(note.sectionKey);
                    return (
                      <li key={note.id} className="py-4" style={{ borderColor: 'var(--border)' }}>
                        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-catalog" style={{ color: 'var(--ink-muted)' }}>
                              {new Date(note.updatedAt).toLocaleString('vi-VN')}
                            </span>
                            {secLabel && (
                              <span
                                className="border px-1.5 py-0.5 text-[11px]"
                                style={{
                                  borderColor: 'var(--border)',
                                  color: 'var(--accent)',
                                }}
                              >
                                {secLabel}
                              </span>
                            )}
                          </div>
                          {!isEditing && (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingNoteId(note.id);
                                  setEditingText(note.content);
                                }}
                                className="inline-flex cursor-pointer items-center gap-1 bg-transparent text-xs hover:underline"
                                style={{ color: 'var(--ink-secondary)' }}
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                                <span>Sửa</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteNote(note.id)}
                                className="inline-flex cursor-pointer items-center gap-1 bg-transparent text-xs hover:underline"
                                style={{ color: 'var(--seal)' }}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Xóa</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {isEditing ? (
                          <div className="space-y-2">
                            <textarea
                              rows={3}
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              className="w-full border px-3 py-2 text-sm"
                              style={{
                                backgroundColor: 'var(--bg-canvas)',
                                borderColor: 'var(--border-strong)',
                                color: 'var(--ink-primary)',
                              }}
                            />
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => handleSaveEditNote(note.id)}
                                className="cursor-pointer px-3 py-1.5 text-xs font-medium text-white"
                                style={{ backgroundColor: 'var(--accent)' }}
                              >
                                Cập nhật ghi chú
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingNoteId(null);
                                  setEditingText('');
                                }}
                                className="cursor-pointer border px-3 py-1.5 text-xs"
                                style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                              >
                                Hủy
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p
                            className="m-0 whitespace-pre-wrap text-sm leading-relaxed"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            {note.content}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            {/* Cross-Reference Connections: Events, Figures, Related Articles */}
            <section
              aria-label="Liên kết sự kiện, nhân vật và chuyên khảo liên quan"
              className="mt-14 space-y-10 border-t pt-10"
              style={{ borderColor: 'var(--border)' }}
            >
              {relatedEvents.length > 0 && (
                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <Calendar className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                    <h2
                      className="font-display m-0 text-xl font-medium"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Sự kiện lịch sử liên quan
                    </h2>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {relatedEvents.map((ev) => {
                      const discovered = isEntityDiscovered('event', ev.id);
                      return (
                        <div
                          key={ev.id}
                          className="border p-4"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border)',
                          }}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-catalog font-medium" style={{ color: 'var(--accent)' }}>
                              {ev.dateLabel}
                            </span>
                            <EpistemicBadge kind={ev.epistemicKind} compact />
                          </div>
                          <div
                            className="font-display mt-1 text-base font-medium"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            {ev.title}
                          </div>
                          <p className="m-0 mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                            {ev.summary}
                          </p>
                          <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px]">
                            <span className="inline-flex items-center gap-1" style={{ color: 'var(--ink-muted)' }}>
                              <MapPin className="h-3 w-3" />
                              <span>{ev.location}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => discoverEntity('event', ev.id, ev.periodId, ev.title)}
                              className="cursor-pointer border px-2 py-0.5 text-[11px]"
                              style={{
                                borderColor: discovered ? 'var(--ep-fact-bd)' : 'var(--border)',
                                backgroundColor: discovered ? 'var(--ep-fact-bg)' : 'transparent',
                                color: discovered ? 'var(--ep-fact-fg)' : 'var(--accent)',
                              }}
                            >
                              {discovered ? 'Đã khám phá' : 'Ghi nhận khám phá'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {relatedFigures.length > 0 && (
                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <Users className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                    <h2
                      className="font-display m-0 text-xl font-medium"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Nhân vật lịch sử trong chuyên khảo
                    </h2>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {relatedFigures.map((fig) => (
                      <Link
                        key={fig.id}
                        to={`/nhan-vat?q=${encodeURIComponent(fig.name)}`}
                        onClick={() => discoverEntity('figure', fig.id, fig.periodId, fig.name)}
                        className="block border p-4 no-underline transition-colors hover:border-[var(--accent)]"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-display text-base font-medium"
                            style={{ color: 'var(--ink-primary)' }}
                          >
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
                </div>
              )}

              {relatedArticles.length > 0 && (
                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <BookOpen className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                    <h2
                      className="font-display m-0 text-xl font-medium"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Đọc tiếp chuyên khảo liên quan
                    </h2>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {relatedArticles.map((rel) => {
                      const relPeriod = getPeriodById(rel.periodId);
                      return (
                        <Link
                          key={rel.id}
                          to={`/bai-viet/${rel.slug}`}
                          className="block border p-4 no-underline transition-colors hover:border-[var(--accent)]"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border)',
                          }}
                        >
                          {relPeriod && (
                            <div className="font-catalog text-xs" style={{ color: 'var(--accent)' }}>
                              Chương {relPeriod.romanNumeral} / {rel.timeframe}
                            </div>
                          )}
                          <div
                            className="font-display mt-1 text-base font-medium leading-snug"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            {rel.title}
                          </div>
                          <div className="mt-2 inline-flex items-center gap-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                            <Clock className="h-3 w-3" />
                            <span>{rel.readingTimeMinutes} phút đọc</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          </article>
        </div>
      </div>
    </>
  );
};
