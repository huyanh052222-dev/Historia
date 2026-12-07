import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Download,
  Edit3,
  Heart,
  History,
  Landmark,
  LogIn,
  PenLine,
  Plus,
  Trash2,
  Upload,
  Users,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { ARTICLES, EVENTS, FIGURES, PERIODS, getArticleById, getPeriodById } from '../data';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';
import type { ReadingStatus } from '../types/library';

type KnowledgeTab = 'map' | 'stats' | 'timeline' | 'collections' | 'notes' | 'backup';

const STATUS_BADGE_META: Record<
  ReadingStatus,
  { label: string; fg: string; bg: string; bd: string }
> = {
  unread: {
    label: 'Chưa khám phá',
    fg: 'var(--muted)',
    bg: 'var(--surface-elevated)',
    bd: 'var(--border)',
  },
  exploring: {
    label: 'Đang tìm hiểu',
    fg: 'var(--ep-leg-fg)',
    bg: 'var(--ep-leg-bg)',
    bd: 'var(--ep-leg-bd)',
  },
  read: {
    label: 'Đã đọc',
    fg: 'var(--ep-hyp-fg)',
    bg: 'var(--ep-hyp-bg)',
    bd: 'var(--ep-hyp-bd)',
  },
  completed: {
    label: 'Đã hoàn thành',
    fg: 'var(--ep-fact-fg)',
    bg: 'var(--ep-fact-bg)',
    bd: 'var(--ep-fact-bd)',
  },
};

const ACTION_LABELS: Record<string, string> = {
  article_opened: 'Mở đọc bài viết',
  article_read: 'Đọc sâu bài viết',
  article_completed: 'Hoàn thành bài viết',
  figure_discovered: 'Khám phá nhân vật',
  event_discovered: 'Khám phá sự kiện',
  period_explored: 'Tiếp cận giai đoạn',
  bookmark_added: 'Lưu đánh dấu',
  favorite_added: 'Thêm yêu thích',
  note_created: 'Tạo ghi chú nghiên cứu',
  note_updated: 'Cập nhật ghi chú',
};

export const PersonalLibraryPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const {
    state,
    isOnline,
    swStatus,
    knowledgeStats,
    knowledgeTimeline,
    toggleBookmark,
    toggleFavorite,
    toggleRead,
    getArticleStatus,
    discoverEntity,
    isEntityDiscovered,
    addNote,
    updateNote,
    deleteNote,
    exportLibraryJson,
    importLibraryJson,
  } = useLibrary();

  const [activeTab, setActiveTab] = useState<KnowledgeTab>('map');
  const [expandedPeriodId, setExpandedPeriodId] = useState<string | null>(PERIODS[0]?.id ?? 'ch-01');
  const [statusFilter, setStatusFilter] = useState<'all' | ReadingStatus>('all');

  // Notes manager state
  const [newNoteArticleId, setNewNoteArticleId] = useState<string>(ARTICLES[0]?.id ?? '');
  const [newNoteText, setNewNoteText] = useState('');
  const [noteFilterArticleId, setNoteFilterArticleId] = useState<string>('all');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingNoteText, setEditingNoteText] = useState('');
  const [noteSaving, setNoteSaving] = useState(false);

  // Timeline filter
  const [timelinePeriodFilter, setTimelinePeriodFilter] = useState<string>('all');

  // Backup/Restore feedback
  const [importFeedback, setImportFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const bookmarkedArticles = useMemo(
    () =>
      state.bookmarks
        .map((id) => getArticleById(id))
        .filter((a): a is NonNullable<typeof a> => Boolean(a)),
    [state.bookmarks]
  );

  const favoriteArticles = useMemo(
    () =>
      state.favorites
        .map((id) => getArticleById(id))
        .filter((a): a is NonNullable<typeof a> => Boolean(a)),
    [state.favorites]
  );

  const filteredNotes = useMemo(() => {
    if (noteFilterArticleId === 'all') return state.notes;
    return state.notes.filter((n) => n.articleId === noteFilterArticleId);
  }, [state.notes, noteFilterArticleId]);

  const filteredTimeline = useMemo(() => {
    if (timelinePeriodFilter === 'all') return knowledgeTimeline;
    return knowledgeTimeline.filter((item) => item.periodId === timelinePeriodFilter);
  }, [knowledgeTimeline, timelinePeriodFilter]);

  const handleAddDeskNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteArticleId || !newNoteText.trim()) return;
    setNoteSaving(true);
    try {
      await addNote(newNoteArticleId, newNoteText);
      setNewNoteText('');
    } finally {
      setNoteSaving(false);
    }
  };

  const handleExportDownload = () => {
    const json = exportLibraryJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `thu-vien-lich-su-viet-nam-backup-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setImportFeedback({
      ok: true,
      message: `Đã xuất bản sao lưu JSON (${state.bookmarks.length} đánh dấu, ${state.notes.length} ghi chú và tiến độ đọc).`,
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = importLibraryJson(text);
      setImportFeedback(result);
    } catch {
      setImportFeedback({ ok: false, message: 'Không thể đọc tệp đã chọn.' });
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <header
        className="flex flex-col justify-between gap-5 border-b pb-6 lg:flex-row lg:items-end"
        style={{ borderColor: 'var(--border)' }}
      >
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
            <Compass className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span className="font-catalog">
              {isAuthenticated && user
                ? `Đồng bộ cơ sở dữ liệu — @${user.username}`
                : 'Xem trước cục bộ (Chưa đăng nhập)'}
            </span>
          </div>
          <h1
            className="font-display m-0 text-3xl font-medium tracking-tight sm:text-4xl"
            style={{ color: 'var(--text)' }}
          >
            Tri thức Lịch sử Đã Khám Phá
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Bản đồ nghiên cứu cá nhân theo 10 giai đoạn lịch sử Việt Nam — phân biệt rõ bài mới mở tìm hiểu với bài đã đọc và hoàn thành, kết hợp thống kê chi tiết, nhật ký khám phá và quản lý ghi chú.
          </p>
        </div>

        {/* Account Sync / Offline Indicator */}
        <div
          className="flex items-center gap-3 border px-4 py-3 text-xs"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          {isOnline ? (
            <Wifi className="h-4 w-4 shrink-0" style={{ color: 'var(--ep-fact-fg)' }} />
          ) : (
            <WifiOff className="h-4 w-4 shrink-0" style={{ color: 'var(--ep-leg-fg)' }} />
          )}
          <div>
            <div className="font-medium" style={{ color: 'var(--text)' }}>
              {isAuthenticated
                ? 'Đã kết nối & đồng bộ máy chủ'
                : 'Chế độ khách (Lưu tạm trình duyệt)'}
            </div>
            <div style={{ color: 'var(--muted)' }}>
              {swStatus === 'ready'
                ? 'Đọc ngoại tuyến (Service Worker) sẵn sàng.'
                : isOnline
                  ? 'Trực tuyến.'
                  : 'Đang ngoại tuyến.'}
            </div>
          </div>
          {!isAuthenticated && (
            <Link
              to="/dang-nhap"
              className="ml-2 inline-flex shrink-0 items-center gap-1 px-3 py-1.5 font-medium text-white no-underline"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Đăng nhập</span>
            </Link>
          )}
        </div>
      </header>

      {/* Summary Metrics Strip */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {[
          {
            label: 'Chuyên khảo hoàn thành',
            value: `${knowledgeStats.articlesCompleted}/${knowledgeStats.totalArticles}`,
          },
          {
            label: 'Đang tìm hiểu / Đã đọc',
            value: `${knowledgeStats.articlesExploring + Math.max(0, knowledgeStats.articlesRead - knowledgeStats.articlesCompleted)}`,
          },
          {
            label: 'Giai đoạn tiếp cận',
            value: `${knowledgeStats.periodsAccessed}/${knowledgeStats.totalPeriods}`,
          },
          {
            label: 'Nhân vật khám phá',
            value: `${knowledgeStats.figuresExplored}/${knowledgeStats.totalFigures}`,
          },
          {
            label: 'Sự kiện khám phá',
            value: `${knowledgeStats.eventsDiscovered}/${knowledgeStats.totalEvents}`,
          },
          {
            label: 'Ghi chú / Đánh dấu',
            value: `${knowledgeStats.notesCount} / ${knowledgeStats.bookmarksCount}`,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border px-3.5 py-3"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
              {stat.label}
            </div>
            <div className="font-catalog mt-1 text-lg font-medium" style={{ color: 'var(--text)' }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Các phân hệ Tri thức cá nhân"
        className="mt-8 flex min-w-0 flex-wrap gap-1 border-b pb-1"
        style={{ borderColor: 'var(--border)' }}
      >
        {(
          [
            ['map', 'Bản đồ Khám phá', Compass],
            ['stats', 'Thống kê', BarChart3],
            ['timeline', `Nhật ký (${knowledgeTimeline.length})`, History],
            ['collections', `Đã lưu (${bookmarkedArticles.length + favoriteArticles.length})`, Bookmark],
            ['notes', `Ghi chú (${state.notes.length})`, PenLine],
            ['backup', 'Sao lưu JSON', Download],
          ] as const
        ).map(([key, label, Icon]) => {
          const active = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(key)}
              className="flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border-b-2 bg-transparent px-3 py-2 text-xs font-medium transition-colors sm:text-[13px]"
              style={{
                borderBottomColor: active ? 'var(--accent)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {/* 1. HISTORICAL EXPLORATION MAP */}
        {activeTab === 'map' && (
          <div className="space-y-4">
            {/* Legend & Article State Filter */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border p-4 text-xs"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium" style={{ color: 'var(--muted)' }}>
                  Phân biệt trạng thái đọc:
                </span>
                {(['unread', 'exploring', 'read', 'completed'] as ReadingStatus[]).map((st) => {
                  const meta = STATUS_BADGE_META[st];
                  const active = statusFilter === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(active ? 'all' : st)}
                      className="cursor-pointer rounded-sm border px-2 py-0.5 font-medium"
                      style={{
                        color: meta.fg,
                        backgroundColor: meta.bg,
                        borderColor: active ? 'var(--accent)' : meta.bd,
                        outline: active ? '1px solid var(--accent)' : 'none',
                      }}
                    >
                      {meta.label}
                    </button>
                  );
                })}
                {statusFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setStatusFilter('all')}
                    className="cursor-pointer bg-transparent text-xs underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    Hiện tất cả
                  </button>
                )}
              </div>
              <span className="font-catalog" style={{ color: 'var(--muted)' }}>
                Chọn từng chương để mở rộng triều đại, sự kiện, nhân vật & bài viết
              </span>
            </div>

            {/* 10 Timeline-Grouped Chapters */}
            {PERIODS.map((period) => {
              const pArticles = ARTICLES.filter((a) => a.periodId === period.id);
              const filteredArticles =
                statusFilter === 'all'
                  ? pArticles
                  : pArticles.filter((a) => getArticleStatus(a.id) === statusFilter);
              const pEvents = EVENTS.filter((e) => e.periodId === period.id);
              const pFigures = FIGURES.filter((f) => f.periodId === period.id);
              const stat = knowledgeStats.byPeriod.find((s) => s.periodId === period.id);
              const isExpanded = expandedPeriodId === period.id;

              if (statusFilter !== 'all' && filteredArticles.length === 0) {
                return null;
              }

              return (
                <section
                  key={period.id}
                  className="border"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedPeriodId(isExpanded ? null : period.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent p-4 text-left transition-colors hover:bg-[var(--hover)] sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-catalog font-semibold" style={{ color: 'var(--accent)' }}>
                          Chương {period.romanNumeral}
                        </span>
                        <span className="font-catalog" style={{ color: 'var(--muted)' }}>
                          {period.timeframe}
                        </span>
                        <span
                          className="font-catalog border px-1.5 py-0.5 text-[11px]"
                          style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                        >
                          {stat?.completionPercent ?? 0}% khám phá
                        </span>
                      </div>
                      <h2
                        className="font-display m-0 mt-1 text-lg font-medium sm:text-xl"
                        style={{ color: 'var(--text)' }}
                      >
                        {period.title}
                      </h2>
                      <div className="mt-2 h-1 max-w-sm" style={{ backgroundColor: 'var(--surface-elevated)' }}>
                        <div
                          className="h-full"
                          style={{
                            width: `${stat?.completionPercent ?? 0}%`,
                            backgroundColor:
                              (stat?.completionPercent ?? 0) === 100
                                ? 'var(--ep-fact-fg)'
                                : 'var(--accent)',
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 text-xs" style={{ color: 'var(--muted)' }}>
                      <span className="hidden font-catalog sm:inline">
                        {pArticles.length} bài • {pEvents.length} sự kiện • {pFigures.length} nhân vật
                      </span>
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div
                      className="space-y-6 border-t p-5"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                    >
                      {/* Articles in this period */}
                      <div>
                        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text)' }}>
                          <BookOpen className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                          <span>Bài chuyên khảo ({filteredArticles.length})</span>
                        </div>
                        <div className="space-y-2">
                          {filteredArticles.map((art) => {
                            const status = getArticleStatus(art.id);
                            const badge = STATUS_BADGE_META[status];
                            const prog = state.readingProgress[art.id];
                            return (
                              <div
                                key={art.id}
                                className="flex flex-wrap items-center justify-between gap-3 border p-3.5"
                                style={{
                                  backgroundColor: 'var(--surface)',
                                  borderColor: 'var(--border)',
                                }}
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span
                                      className="rounded-sm border px-2 py-0.5 text-[11px] font-medium"
                                      style={{
                                        color: badge.fg,
                                        backgroundColor: badge.bg,
                                        borderColor: badge.bd,
                                      }}
                                    >
                                      {badge.label}
                                    </span>
                                    <span className="font-catalog text-xs" style={{ color: 'var(--muted)' }}>
                                      {prog?.progressPercent ?? 0}%
                                    </span>
                                  </div>
                                  <Link
                                    to={`/bai-viet/${art.slug}`}
                                    className="font-display mt-1 block text-base font-medium no-underline hover:underline"
                                    style={{ color: 'var(--text)' }}
                                  >
                                    {art.title}
                                  </Link>
                                </div>

                                <div className="flex shrink-0 items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => toggleRead(art.id)}
                                    className="cursor-pointer border px-2.5 py-1 text-xs"
                                    style={{
                                      borderColor: 'var(--border-strong)',
                                      backgroundColor: 'var(--bg)',
                                      color: 'var(--ink-secondary)',
                                    }}
                                  >
                                    {status === 'completed' ? 'Đặt lại đang tìm hiểu' : 'Đánh dấu hoàn thành'}
                                  </button>
                                  <Link
                                    to={`/bai-viet/${art.slug}`}
                                    className="px-3 py-1 text-xs font-medium text-white no-underline"
                                    style={{ backgroundColor: 'var(--accent)' }}
                                  >
                                    Đọc bài
                                  </Link>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Dynasties, Events, Figures Grid */}
                      <div className="grid gap-4 lg:grid-cols-3">
                        {/* Dynasties */}
                        <div
                          className="min-w-0 overflow-hidden border p-4"
                          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                        >
                          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text)' }}>
                            <Landmark className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                            <span>Triều đại & Thể chế ({period.dynasties.length})</span>
                          </div>
                          <ul className="m-0 list-none space-y-2 p-0 text-xs">
                            {period.dynasties.map((d) => {
                              const disc = isEntityDiscovered('dynasty', d.id);
                              return (
                                <li
                                  key={d.id}
                                  className="flex items-center justify-between gap-2 border-b pb-1.5 last:border-b-0"
                                  style={{ borderColor: 'var(--border)' }}
                                >
                                  <div>
                                    <div className="font-medium" style={{ color: 'var(--text)' }}>
                                      {d.name}
                                    </div>
                                    <div className="font-catalog text-[11px]" style={{ color: 'var(--muted)' }}>
                                      {d.timeframe}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      discoverEntity('dynasty', d.id, period.id, d.name)
                                    }
                                    className="shrink-0 cursor-pointer border px-2 py-0.5 text-[11px]"
                                    style={{
                                      borderColor: disc ? 'var(--ep-fact-bd)' : 'var(--border)',
                                      backgroundColor: disc ? 'var(--ep-fact-bg)' : 'transparent',
                                      color: disc ? 'var(--ep-fact-fg)' : 'var(--muted)',
                                    }}
                                  >
                                    {disc ? 'Đã tìm hiểu' : 'Ghi nhận'}
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Events */}
                        <div
                          className="min-w-0 overflow-hidden border p-4"
                          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                        >
                          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text)' }}>
                            <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                            <span>Sự kiện ({pEvents.length})</span>
                          </div>
                          <ul className="m-0 list-none space-y-2 p-0 text-xs">
                            {pEvents.map((ev) => {
                              const disc = isEntityDiscovered('event', ev.id);
                              return (
                                <li
                                  key={ev.id}
                                  className="flex items-center justify-between gap-2 border-b pb-1.5 last:border-b-0"
                                  style={{ borderColor: 'var(--border)' }}
                                >
                                  <div className="min-w-0">
                                    <div className="truncate font-medium" style={{ color: 'var(--text)' }}>
                                      {ev.title}
                                    </div>
                                    <div className="font-catalog text-[11px]" style={{ color: 'var(--muted)' }}>
                                      {ev.dateLabel}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      discoverEntity('event', ev.id, period.id, ev.title)
                                    }
                                    className="shrink-0 cursor-pointer border px-2 py-0.5 text-[11px]"
                                    style={{
                                      borderColor: disc ? 'var(--ep-fact-bd)' : 'var(--border)',
                                      backgroundColor: disc ? 'var(--ep-fact-bg)' : 'transparent',
                                      color: disc ? 'var(--ep-fact-fg)' : 'var(--muted)',
                                    }}
                                  >
                                    {disc ? 'Đã khám phá' : 'Ghi nhận'}
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Figures */}
                        <div
                          className="min-w-0 overflow-hidden border p-4"
                          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                        >
                          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text)' }}>
                            <Users className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                            <span>Nhân vật ({pFigures.length})</span>
                          </div>
                          <ul className="m-0 list-none space-y-2 p-0 text-xs">
                            {pFigures.map((fig) => {
                              const disc = isEntityDiscovered('figure', fig.id);
                              return (
                                <li
                                  key={fig.id}
                                  className="flex items-center justify-between gap-2 border-b pb-1.5 last:border-b-0"
                                  style={{ borderColor: 'var(--border)' }}
                                >
                                  <Link
                                    to={`/nhan-vat?q=${encodeURIComponent(fig.name)}`}
                                    onClick={() =>
                                      discoverEntity('figure', fig.id, period.id, fig.name)
                                    }
                                    className="min-w-0 flex-1 no-underline hover:underline"
                                    style={{ color: 'var(--text)' }}
                                  >
                                    <div className="truncate font-medium">{fig.name}</div>
                                    <div className="font-catalog text-[11px]" style={{ color: 'var(--muted)' }}>
                                      {fig.lifespan}
                                    </div>
                                  </Link>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      discoverEntity('figure', fig.id, period.id, fig.name)
                                    }
                                    className="shrink-0 cursor-pointer border px-2 py-0.5 text-[11px]"
                                    style={{
                                      borderColor: disc ? 'var(--ep-fact-bd)' : 'var(--border)',
                                      backgroundColor: disc ? 'var(--ep-fact-bg)' : 'transparent',
                                      color: disc ? 'var(--ep-fact-fg)' : 'var(--muted)',
                                    }}
                                  >
                                    {disc ? 'Đã khám phá' : 'Ghi nhận'}
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>

                      {/* Thematic domains for this period */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span style={{ color: 'var(--muted)' }}>Lĩnh vực:</span>
                          {period.thematicOverview.map((t) => (
                            <Link
                              key={t.domain}
                              to={`/tim-kiem?period=${period.id}&domain=${encodeURIComponent(t.domain)}`}
                              className="border px-2 py-0.5 text-[11px] no-underline hover:border-[var(--accent)]"
                              style={{
                                borderColor: 'var(--border)',
                                color: 'var(--ink-secondary)',
                              }}
                            >
                              {t.domain}
                            </Link>
                          ))}
                        </div>
                        <Link
                          to={`/giai-doan/${period.slug}`}
                          className="font-medium no-underline hover:underline"
                          style={{ color: 'var(--accent)' }}
                        >
                          Mở toàn bộ hồ sơ Chương {period.romanNumeral}
                        </Link>
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}

        {/* 2. KNOWLEDGE STATISTICS */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            <div
              className="border p-5 sm:p-6"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display m-0 text-xl font-medium" style={{ color: 'var(--text)' }}>
                  Tiến độ chi tiết theo từng thời kỳ lịch sử
                </h2>
                <span className="font-catalog text-xs" style={{ color: 'var(--accent)' }}>
                  Hoàn thành tổng thể: {knowledgeStats.overallProgressPercent}%
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b" style={{ borderColor: 'var(--border-strong)', color: 'var(--muted)' }}>
                      <th className="py-2.5 pr-4 font-medium">Giai đoạn</th>
                      <th className="px-3 py-2.5 font-medium">Đang tìm hiểu</th>
                      <th className="px-3 py-2.5 font-medium">Đã đọc / Hoàn thành</th>
                      <th className="px-3 py-2.5 font-medium">Nhân vật</th>
                      <th className="px-3 py-2.5 font-medium">Sự kiện</th>
                      <th className="py-2.5 pl-3 font-medium">Mức độ khám phá</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                    {PERIODS.map((p) => {
                      const stat = knowledgeStats.byPeriod.find((s) => s.periodId === p.id);
                      const pct = stat?.completionPercent ?? 0;
                      return (
                        <tr key={p.id} style={{ borderColor: 'var(--border)' }}>
                          <td className="py-3 pr-4">
                            <Link
                              to={`/giai-doan/${p.slug}`}
                              className="font-medium no-underline hover:underline"
                              style={{ color: 'var(--text)' }}
                            >
                              <span className="font-catalog mr-1.5" style={{ color: 'var(--accent)' }}>
                                {p.romanNumeral}
                              </span>
                              {p.shortTitle}
                            </Link>
                          </td>
                          <td className="font-catalog px-3 py-3" style={{ color: 'var(--ink-secondary)' }}>
                            {stat?.exploringArticles ?? 0}
                          </td>
                          <td className="font-catalog px-3 py-3" style={{ color: 'var(--ink-secondary)' }}>
                            {stat?.readArticles ?? 0} / {stat?.completedArticles ?? 0} ({stat?.totalArticles ?? 1})
                          </td>
                          <td className="font-catalog px-3 py-3" style={{ color: 'var(--ink-secondary)' }}>
                            {stat?.discoveredFigures ?? 0} / {stat?.totalFigures ?? 0}
                          </td>
                          <td className="font-catalog px-3 py-3" style={{ color: 'var(--ink-secondary)' }}>
                            {stat?.discoveredEvents ?? 0} / {stat?.totalEvents ?? 0}
                          </td>
                          <td className="py-3 pl-3">
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-24" style={{ backgroundColor: 'var(--surface-elevated)' }}>
                                <div
                                  className="h-full"
                                  style={{
                                    width: `${pct}%`,
                                    backgroundColor: pct === 100 ? 'var(--ep-fact-fg)' : 'var(--accent)',
                                  }}
                                />
                              </div>
                              <span className="font-catalog w-9 text-right" style={{ color: 'var(--muted)' }}>
                                {pct}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. PERSONAL KNOWLEDGE TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs">
                <label htmlFor="timeline-period-select" style={{ color: 'var(--muted)' }}>
                  Lọc theo giai đoạn:
                </label>
                <select
                  id="timeline-period-select"
                  value={timelinePeriodFilter}
                  onChange={(e) => setTimelinePeriodFilter(e.target.value)}
                  className="border px-2.5 py-1.5 text-xs"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <option value="all">Tất cả giai đoạn</option>
                  {PERIODS.map((p) => (
                    <option key={p.id} value={p.id}>
                      Chương {p.romanNumeral}: {p.shortTitle}
                    </option>
                  ))}
                </select>
              </div>
              <span className="font-catalog text-xs" style={{ color: 'var(--muted)' }}>
                {filteredTimeline.length} mốc hoạt động
              </span>
            </div>

            {!isAuthenticated ? (
              <div
                className="border p-8 text-center"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  Dòng thời gian Tri thức cá nhân được ghi nhận theo thời gian thực khi bạn đăng nhập tài khoản nhà nghiên cứu.
                </p>
                <Link
                  to="/dang-nhap"
                  className="mt-4 inline-block px-4 py-2 text-xs font-medium text-white no-underline"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  Đăng nhập ngay
                </Link>
              </div>
            ) : filteredTimeline.length === 0 ? (
              <div
                className="border p-8 text-center"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  Chưa có hoạt động nào trong bộ lọc này. Hãy đọc một chuyên khảo hoặc nhấn ghi nhận khám phá một sự kiện/nhân vật.
                </p>
              </div>
            ) : (
              <ol
                className="m-0 list-none space-y-3 border-l pl-6"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                {filteredTimeline.map((item) => {
                  const p = item.periodId ? getPeriodById(item.periodId) : undefined;
                  return (
                    <li
                      key={item.id}
                      className="border p-4"
                      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                          {ACTION_LABELS[item.actionType] ?? item.actionType}
                        </span>
                        <span className="font-catalog" style={{ color: 'var(--muted)' }}>
                          {new Date(item.createdAt).toLocaleString('vi-VN')}
                        </span>
                      </div>
                      <div className="font-display mt-1 text-base font-medium" style={{ color: 'var(--text)' }}>
                        {item.entityTitle}
                      </div>
                      {p && (
                        <Link
                          to={`/giai-doan/${p.slug}`}
                          className="font-catalog mt-1 inline-block text-xs no-underline hover:underline"
                          style={{ color: 'var(--muted)' }}
                        >
                          Chương {p.romanNumeral}: {p.shortTitle}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        )}

        {/* 4. SAVED COLLECTIONS (Bookmarks + Favorites) */}
        {activeTab === 'collections' && (
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Bookmarks */}
            <section
              className="border p-5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="mb-4 flex items-center gap-2">
                <Bookmark className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <h2 className="font-display m-0 text-xl font-medium" style={{ color: 'var(--text)' }}>
                  Bài viết Đánh dấu ({bookmarkedArticles.length})
                </h2>
              </div>
              {bookmarkedArticles.length === 0 ? (
                <p className="m-0 text-xs" style={{ color: 'var(--muted)' }}>
                  Chưa có bài viết nào được đánh dấu.
                </p>
              ) : (
                <div className="space-y-3">
                  {bookmarkedArticles.map((art) => (
                    <div
                      key={art.id}
                      className="flex items-center justify-between gap-3 border p-3.5"
                      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/bai-viet/${art.slug}`}
                          className="font-display block truncate text-base font-medium no-underline hover:underline"
                          style={{ color: 'var(--text)' }}
                        >
                          {art.title}
                        </Link>
                        <div className="mt-0.5 inline-flex items-center gap-1 text-xs" style={{ color: 'var(--muted)' }}>
                          <Clock className="h-3 w-3" />
                          <span>{art.readingTimeMinutes} phút</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(art.id)}
                        className="shrink-0 cursor-pointer border px-2.5 py-1 text-xs"
                        style={{ borderColor: 'var(--border)', color: 'var(--seal)' }}
                      >
                        Bỏ lưu
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Favorites */}
            <section
              className="border p-5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="mb-4 flex items-center gap-2">
                <Heart className="h-4 w-4" style={{ color: 'var(--seal)' }} />
                <h2 className="font-display m-0 text-xl font-medium" style={{ color: 'var(--text)' }}>
                  Bài viết Yêu thích ({favoriteArticles.length})
                </h2>
              </div>
              {favoriteArticles.length === 0 ? (
                <p className="m-0 text-xs" style={{ color: 'var(--muted)' }}>
                  Chưa có bài viết nào trong danh sách yêu thích.
                </p>
              ) : (
                <div className="space-y-3">
                  {favoriteArticles.map((art) => (
                    <div
                      key={art.id}
                      className="flex items-center justify-between gap-3 border p-3.5"
                      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/bai-viet/${art.slug}`}
                          className="font-display block truncate text-base font-medium no-underline hover:underline"
                          style={{ color: 'var(--text)' }}
                        >
                          {art.title}
                        </Link>
                        <div className="font-catalog mt-0.5 text-xs" style={{ color: 'var(--muted)' }}>
                          {art.timeframe}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(art.id)}
                        className="shrink-0 cursor-pointer border px-2.5 py-1 text-xs"
                        style={{ borderColor: 'var(--border)', color: 'var(--seal)' }}
                      >
                        Bỏ thích
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* 5. PERSONAL NOTES MANAGER (CRUD — Backend Synced when Authenticated) */}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddDeskNote}
              className="space-y-3 border p-5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
            >
              <h2 className="font-display m-0 text-lg font-medium" style={{ color: 'var(--text)' }}>
                Thêm ghi chú nghiên cứu mới
              </h2>
              <div className="grid gap-3 md:grid-cols-3">
                <div>
                  <label
                    htmlFor="desk-note-article"
                    className="mb-1 block text-xs"
                    style={{ color: 'var(--muted)' }}
                  >
                    Gắn với chuyên khảo
                  </label>
                  <select
                    id="desk-note-article"
                    value={newNoteArticleId}
                    onChange={(e) => setNewNoteArticleId(e.target.value)}
                    className="w-full border px-2.5 py-2 text-xs"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    {ARTICLES.map((art) => (
                      <option key={art.id} value={art.id}>
                        {art.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label
                    htmlFor="desk-note-content"
                    className="mb-1 block text-xs"
                    style={{ color: 'var(--muted)' }}
                  >
                    Nội dung ghi chú
                  </label>
                  <textarea
                    id="desk-note-content"
                    rows={3}
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Viết ghi chú đối chiếu, câu hỏi sử liệu hoặc tóm tắt cá nhân..."
                    className="w-full resize-y border px-3 py-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!newNoteText.trim() || noteSaving}
                  className="inline-flex cursor-pointer items-center gap-1.5 px-4 py-2 text-xs font-medium text-white disabled:cursor-not-allowed disabled:opacity-45"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{noteSaving ? 'Đang lưu...' : 'Lưu ghi chú'}</span>
                </button>
              </div>
            </form>

            <div className="flex items-center gap-2 text-xs">
              <label htmlFor="filter-notes-article" style={{ color: 'var(--muted)' }}>
                Lọc theo bài viết:
              </label>
              <select
                id="filter-notes-article"
                value={noteFilterArticleId}
                onChange={(e) => setNoteFilterArticleId(e.target.value)}
                className="border px-2.5 py-1.5 text-xs"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <option value="all">Tất cả ghi chú ({state.notes.length})</option>
                {ARTICLES.map((art) => (
                  <option key={art.id} value={art.id}>
                    {art.title}
                  </option>
                ))}
              </select>
            </div>

            {filteredNotes.length === 0 ? (
              <div
                className="border p-8 text-center"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  Chưa có ghi chú cá nhân nào.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredNotes.map((note) => {
                  const art = getArticleById(note.articleId);
                  const isEditing = editingNoteId === note.id;
                  return (
                    <article
                      key={note.id}
                      className="border p-5"
                      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div>
                          {art ? (
                            <Link
                              to={`/bai-viet/${art.slug}`}
                              className="font-display text-sm font-medium no-underline hover:underline"
                              style={{ color: 'var(--accent)' }}
                            >
                              {art.title}
                            </Link>
                          ) : (
                            <span style={{ color: 'var(--muted)' }}>Bài viết đã lưu trữ</span>
                          )}
                          <span className="font-catalog ml-3" style={{ color: 'var(--muted)' }}>
                            {new Date(note.updatedAt).toLocaleString('vi-VN')}
                          </span>
                        </div>
                        {!isEditing && (
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNoteId(note.id);
                                setEditingNoteText(note.content);
                              }}
                              className="inline-flex cursor-pointer items-center gap-1 bg-transparent text-xs hover:underline"
                              style={{ color: 'var(--ink-secondary)' }}
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              <span>Sửa</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => void deleteNote(note.id)}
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
                            value={editingNoteText}
                            onChange={(e) => setEditingNoteText(e.target.value)}
                            className="w-full border px-3 py-2 text-sm"
                            style={{
                              backgroundColor: 'var(--bg)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--text)',
                            }}
                          />
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={async () => {
                                await updateNote(note.id, editingNoteText);
                                setEditingNoteId(null);
                                setEditingNoteText('');
                              }}
                              className="cursor-pointer px-3 py-1.5 text-xs font-medium text-white"
                              style={{ backgroundColor: 'var(--accent)' }}
                            >
                              Lưu thay đổi
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNoteId(null);
                                setEditingNoteText('');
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
                          style={{ color: 'var(--text)' }}
                        >
                          {note.content}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 6. JSON BACKUP & RESTORE */}
        {activeTab === 'backup' && (
          <div className="grid gap-6 md:grid-cols-2">
            <section
              className="border p-6"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
            >
              <div className="mb-3 flex items-center gap-2">
                <Download className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <h2 className="font-display m-0 text-xl font-medium" style={{ color: 'var(--text)' }}>
                  Xuất bản sao lưu JSON
                </h2>
              </div>
              <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Tải xuống toàn bộ đánh dấu, yêu thích, tiến độ đọc và ghi chú cá nhân dưới dạng tệp JSON chuẩn để lưu giữ dự phòng.
              </p>
              <button
                type="button"
                onClick={handleExportDownload}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 text-xs font-medium text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Download className="h-4 w-4" />
                <span>Tải tệp sao lưu (.json)</span>
              </button>
            </section>

            <section
              className="border p-6"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
            >
              <div className="mb-3 flex items-center gap-2">
                <Upload className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <h2 className="font-display m-0 text-xl font-medium" style={{ color: 'var(--text)' }}>
                  Khôi phục bản sao lưu cục bộ
                </h2>
              </div>
              <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Chọn tệp `.json` đã xuất từ Thư viện Lịch sử Việt Nam để khôi phục dữ liệu cục bộ.
              </p>
              <div className="mt-5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFile}
                  aria-label="Chọn tệp JSON bản sao lưu"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-xs font-medium hover:bg-[var(--hover)]"
                  style={{
                    borderColor: 'var(--accent)',
                    color: 'var(--accent)',
                    backgroundColor: 'var(--bg)',
                  }}
                >
                  <Upload className="h-4 w-4" />
                  <span>Chọn tệp JSON để khôi phục</span>
                </button>
              </div>
            </section>

            {importFeedback && (
              <div
                role="status"
                className="border px-4 py-3 text-xs md:col-span-2"
                style={{
                  borderColor: importFeedback.ok ? 'var(--ep-fact-bd)' : 'var(--ep-deb-bd)',
                  backgroundColor: importFeedback.ok ? 'var(--ep-fact-bg)' : 'var(--ep-deb-bg)',
                  color: importFeedback.ok ? 'var(--ep-fact-fg)' : 'var(--ep-deb-fg)',
                }}
              >
                <CheckCircle2 className="mr-1.5 inline h-3.5 w-3.5" />
                {importFeedback.message}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
