import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  Heart,
  LogIn,
  Moon,
  Palette,
  PenLine,
  Settings,
  Sun,
  UserPlus,
  Users,
} from 'lucide-react';
import { PERIODS, getArticleById, getPeriodById } from '../data';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';
import {
  HistoricalBannerArtwork,
  ResearcherAvatar,
} from '../components/ArchivalArtwork';
import { getBackgroundPreset } from '../components/archivalPresets';
import type { ThemeColor, ThemeMode } from '../types/library';

const PALETTE_META: { id: ThemeColor; label: string; lightSwatch: string; darkSwatch: string }[] = [
  { id: 'ivory', label: 'Classic Ivory', lightSwatch: '#f8f4ec', darkSwatch: '#5c4028' },
  { id: 'heritage', label: 'Heritage Green', lightSwatch: '#f4f6f2', darkSwatch: '#214e3d' },
  { id: 'burgundy', label: 'Royal Burgundy', lightSwatch: '#faf5f1', darkSwatch: '#73232e' },
];

const ACTION_LABELS: Record<string, string> = {
  article_opened: 'Mở đọc chuyên khảo',
  article_read: 'Đọc sâu chuyên khảo',
  article_completed: 'Hoàn thành chuyên khảo',
  figure_discovered: 'Khám phá nhân vật',
  event_discovered: 'Khám phá sự kiện',
  period_explored: 'Tìm hiểu giai đoạn',
  bookmark_added: 'Đánh dấu bài viết',
  favorite_added: 'Thêm vào yêu thích',
  note_created: 'Tạo ghi chú mới',
  note_updated: 'Cập nhật ghi chú',
};

export const ProfilePage: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const {
    state,
    themeColor,
    themeMode,
    backgroundId,
    setThemeColor,
    setThemeMode,
    knowledgeStats,
    knowledgeTimeline,
  } = useLibrary();

  const activeBgId = user?.profile.backgroundId || backgroundId;
  const activeBgPreset = getBackgroundPreset(activeBgId);

  const bookmarkedArticles = state.bookmarks
    .map((id) => getArticleById(id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .slice(0, 4);

  const favoriteArticles = state.favorites
    .map((id) => getArticleById(id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Researcher Identity Banner with Historical Background Artwork */}
      <section
        aria-label="Hồ sơ nhà nghiên cứu"
        className="overflow-hidden border"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
      >
        <div className="relative h-40 border-b sm:h-48" style={{ borderColor: 'var(--border)' }}>
          <HistoricalBannerArtwork backgroundId={activeBgId} className="h-full w-full" showAttribution />
          <div
            className="absolute bottom-3 right-4 border px-2.5 py-1 text-[11px]"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--surface) 90%, transparent)',
              borderColor: 'var(--border)',
              color: 'var(--muted)',
            }}
          >
            Nền lịch sử: <strong style={{ color: 'var(--text)' }}>{activeBgPreset.name}</strong>
          </div>
        </div>

        <div className="px-5 pb-6 sm:px-8">
          <div className="-mt-10 flex flex-col justify-between gap-4 sm:-mt-12 sm:flex-row sm:items-end">
            <div className="flex items-end gap-4">
              <div className="relative z-10 p-1" style={{ backgroundColor: 'var(--surface)' }}>
                <ResearcherAvatar
                  avatarUrl={user?.profile.avatarUrl}
                  presetAvatarId={user?.profile.avatarPresetId}
                  displayName={user?.profile.displayName || user?.username || 'Độc giả khách'}
                  size="xl"
                />
              </div>

              <div className="pb-1">
                {isLoading ? (
                  <div className="text-sm" style={{ color: 'var(--muted)' }}>
                    Đang tải hồ sơ...
                  </div>
                ) : isAuthenticated && user ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2">
                      <h1
                        className="font-display m-0 text-2xl font-medium sm:text-3xl"
                        style={{ color: 'var(--text)' }}
                      >
                        {user.profile.displayName || user.username}
                      </h1>
                      {user.emailVerified && (
                        <span
                          className="inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-medium"
                          style={{
                            borderColor: 'var(--ep-fact-bd)',
                            backgroundColor: 'var(--ep-fact-bg)',
                            color: 'var(--ep-fact-fg)',
                          }}
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          Đã xác thực email
                        </span>
                      )}
                    </div>
                    <div
                      className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
                      style={{ color: 'var(--muted)' }}
                    >
                      <span className="font-catalog">@{user.username}</span>
                      <span>{user.email}</span>
                      <span className="font-catalog">
                        Tham gia: {new Date(user.createdAt).toLocaleDateString('vi-VN')}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <h1
                      className="font-display m-0 text-2xl font-medium sm:text-3xl"
                      style={{ color: 'var(--text)' }}
                    >
                      Không gian Độc giả (Chế độ khách)
                    </h1>
                    <p className="m-0 mt-1 text-xs" style={{ color: 'var(--muted)' }}>
                      Dữ liệu hiện lưu tạm trên trình duyệt. Đăng nhập để đồng bộ hồ sơ, ảnh đại diện, nền lịch sử và tri thức trên cơ sở dữ liệu.
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/cai-dat"
                    className="inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-medium no-underline transition-colors hover:bg-[var(--hover)]"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--text)',
                    }}
                  >
                    <Settings className="h-3.5 w-3.5" />
                    <span>Tùy biến & Cài đặt</span>
                  </Link>
                  <Link
                    to="/tri-thuc"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white no-underline"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    <span>Bản đồ Tri thức</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/dang-nhap"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white no-underline"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>Đăng nhập</span>
                  </Link>
                  <Link
                    to="/dang-ky"
                    className="inline-flex items-center gap-1.5 border px-4 py-2 text-xs font-medium no-underline"
                    style={{
                      borderColor: 'var(--accent)',
                      color: 'var(--accent)',
                    }}
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    <span>Đăng ký tài khoản</span>
                  </Link>
                </>
              )}
            </div>
          </div>

          {isAuthenticated && user && (user.profile.researchFocus || user.profile.bio) && (
            <div
              className="mt-5 grid gap-4 border-t pt-4 text-sm sm:grid-cols-12"
              style={{ borderColor: 'var(--border)' }}
            >
              {user.profile.researchFocus && (
                <div className="sm:col-span-4">
                  <div className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
                    Hướng nghiên cứu quan tâm
                  </div>
                  <div className="mt-1 font-medium" style={{ color: 'var(--accent)' }}>
                    {user.profile.researchFocus}
                  </div>
                </div>
              )}
              {user.profile.bio && (
                <div className="sm:col-span-8">
                  <div className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
                    Giới thiệu
                  </div>
                  <p className="m-0 mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {user.profile.bio}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Knowledge Statistics Overview */}
      <section aria-labelledby="profile-stats-heading" className="mt-8">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="profile-stats-heading"
            className="font-display m-0 text-2xl font-medium"
            style={{ color: 'var(--text)' }}
          >
            Thống kê Tri thức Lịch sử
          </h2>
          <Link
            to="/tri-thuc"
            className="text-xs font-medium no-underline hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            Mở Bản đồ Khám phá đầy đủ
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            {
              label: 'Hoàn thành',
              value: `${knowledgeStats.articlesCompleted}/${knowledgeStats.totalArticles}`,
              sub: 'chuyên khảo',
              Icon: CheckCircle2,
            },
            {
              label: 'Đã mở / đọc',
              value: `${knowledgeStats.articlesRead + knowledgeStats.articlesExploring}`,
              sub: 'bài đang theo dõi',
              Icon: BookOpen,
            },
            {
              label: 'Giai đoạn',
              value: `${knowledgeStats.periodsAccessed}/${knowledgeStats.totalPeriods}`,
              sub: 'chương tiếp cận',
              Icon: Compass,
            },
            {
              label: 'Nhân vật',
              value: `${knowledgeStats.figuresExplored}/${knowledgeStats.totalFigures}`,
              sub: 'hồ sơ khám phá',
              Icon: Users,
            },
            {
              label: 'Sự kiện',
              value: `${knowledgeStats.eventsDiscovered}/${knowledgeStats.totalEvents}`,
              sub: 'mốc đã tìm hiểu',
              Icon: Calendar,
            },
            {
              label: 'Ghi chú',
              value: String(knowledgeStats.notesCount),
              sub: `${knowledgeStats.bookmarksCount} đánh dấu`,
              Icon: PenLine,
            },
          ].map(({ label, value, sub, Icon }) => (
            <div
              key={label}
              className="border p-4"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-center justify-between text-xs" style={{ color: 'var(--muted)' }}>
                <span>{label}</span>
                <Icon className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              </div>
              <div className="font-catalog mt-1.5 text-xl font-medium" style={{ color: 'var(--text)' }}>
                {value}
              </div>
              <div className="mt-0.5 text-[11px]" style={{ color: 'var(--muted)' }}>
                {sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Two-Column Content: Discovery Progress + Quick Theme & Timeline */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: 10-Period Discovery Progress & Saved Collections */}
        <div className="space-y-8 lg:col-span-7">
          <section
            aria-labelledby="period-progress-heading"
            className="border p-5 sm:p-6"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2
                id="period-progress-heading"
                className="font-display m-0 text-xl font-medium"
                style={{ color: 'var(--text)' }}
              >
                Tiến độ khám phá qua 10 giai đoạn
              </h2>
              <span className="font-catalog text-xs font-medium" style={{ color: 'var(--accent)' }}>
                Tổng quan {knowledgeStats.overallProgressPercent}%
              </span>
            </div>

            <div className="space-y-3">
              {PERIODS.map((period) => {
                const stat = knowledgeStats.byPeriod.find((s) => s.periodId === period.id);
                const pct = stat?.completionPercent ?? 0;
                return (
                  <div key={period.id} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <Link
                        to={`/giai-doan/${period.slug}`}
                        className="truncate font-medium no-underline hover:underline"
                        style={{ color: 'var(--text)' }}
                      >
                        <span className="font-catalog mr-1.5" style={{ color: 'var(--accent)' }}>
                          {period.romanNumeral}
                        </span>
                        {period.shortTitle}
                      </Link>
                      <span className="font-catalog shrink-0" style={{ color: 'var(--muted)' }}>
                        {stat?.completedArticles ?? 0}/{stat?.totalArticles ?? 1} bài • {pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full" style={{ backgroundColor: 'var(--surface-elevated)' }}>
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: pct === 100 ? 'var(--ep-fact-fg)' : 'var(--accent)',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Saved Collections Snapshot */}
          <section
            aria-labelledby="saved-collections-heading"
            className="border p-5 sm:p-6"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2
                id="saved-collections-heading"
                className="font-display m-0 text-xl font-medium"
                style={{ color: 'var(--text)' }}
              >
                Bộ sưu tập đã lưu
              </h2>
              <Link
                to="/tri-thuc"
                className="text-xs no-underline hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                Quản lý tất cả
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text)' }}>
                  <Bookmark className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span>Đánh dấu ({state.bookmarks.length})</span>
                </div>
                {bookmarkedArticles.length === 0 ? (
                  <p className="m-0 text-xs" style={{ color: 'var(--muted)' }}>
                    Chưa có bài viết đánh dấu.
                  </p>
                ) : (
                  <ul className="m-0 list-none space-y-2 p-0 text-xs">
                    {bookmarkedArticles.map((art) => (
                      <li key={art.id}>
                        <Link
                          to={`/bai-viet/${art.slug}`}
                          className="line-clamp-1 no-underline hover:underline"
                          style={{ color: 'var(--accent)' }}
                        >
                          {art.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text)' }}>
                  <Heart className="h-3.5 w-3.5" style={{ color: 'var(--seal)' }} />
                  <span>Yêu thích ({state.favorites.length})</span>
                </div>
                {favoriteArticles.length === 0 ? (
                  <p className="m-0 text-xs" style={{ color: 'var(--muted)' }}>
                    Chưa có bài viết yêu thích.
                  </p>
                ) : (
                  <ul className="m-0 list-none space-y-2 p-0 text-xs">
                    {favoriteArticles.map((art) => (
                      <li key={art.id}>
                        <Link
                          to={`/bai-viet/${art.slug}`}
                          className="line-clamp-1 no-underline hover:underline"
                          style={{ color: 'var(--accent)' }}
                        >
                          {art.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Right: Quick 6-Theme Personalization + Personal Knowledge Timeline */}
        <div className="space-y-8 lg:col-span-5">
          {/* Quick 6-Theme Access */}
          <section
            aria-labelledby="quick-theme-heading"
            className="border p-5"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <h2
                  id="quick-theme-heading"
                  className="font-display m-0 text-lg font-medium"
                  style={{ color: 'var(--text)' }}
                >
                  Bảng màu & Chế độ đọc
                </h2>
              </div>
              <Link
                to="/cai-dat"
                className="text-xs no-underline hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                Đổi nền & ảnh
              </Link>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {PALETTE_META.map((p) => {
                  const active = themeColor === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setThemeColor(p.id)}
                      aria-pressed={active}
                      className="cursor-pointer border p-2.5 text-left transition-colors"
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg)',
                      }}
                    >
                      <div className="mb-1.5 flex items-center gap-1">
                        <span
                          className="h-3.5 w-3.5 border"
                          style={{ backgroundColor: p.lightSwatch, borderColor: 'var(--border-strong)' }}
                        />
                        <span
                          className="h-3.5 w-3.5 border"
                          style={{ backgroundColor: p.darkSwatch, borderColor: 'var(--border-strong)' }}
                        />
                      </div>
                      <span className="block text-[11px] font-medium" style={{ color: 'var(--text)' }}>
                        {p.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['light', 'Chế độ Sáng', Sun],
                    ['dark', 'Chế độ Tối', Moon],
                  ] as [ThemeMode, string, React.ComponentType<{ className?: string }>][]
                ).map(([mode, label, Icon]) => {
                  const active = themeMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setThemeMode(mode)}
                      aria-pressed={active}
                      className="flex cursor-pointer items-center justify-center gap-1.5 border py-2 text-xs font-medium"
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg)',
                        color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Personal Knowledge Timeline */}
          <section
            aria-labelledby="profile-timeline-heading"
            className="border p-5"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2
                id="profile-timeline-heading"
                className="font-display m-0 text-lg font-medium"
                style={{ color: 'var(--text)' }}
              >
                Nhật ký khám phá gần đây
              </h2>
              <Link
                to="/tri-thuc"
                className="text-xs no-underline hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                Xem đầy đủ
              </Link>
            </div>

            {!isAuthenticated ? (
              <p className="m-0 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                Đăng nhập tài khoản để hệ thống tự động ghi nhận Dòng thời gian Tri thức cá nhân theo từng lần đọc bài, khám phá nhân vật, sự kiện và ghi chú.
              </p>
            ) : knowledgeTimeline.length === 0 ? (
              <p className="m-0 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                Chưa có hoạt động nghiên cứu nào được ghi nhận. Hãy mở một bài chuyên khảo hoặc khám phá một nhân vật lịch sử để bắt đầu.
              </p>
            ) : (
              <ol
                className="m-0 list-none space-y-3 border-l pl-4"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                {knowledgeTimeline.slice(0, 8).map((item) => {
                  const p = item.periodId ? getPeriodById(item.periodId) : undefined;
                  return (
                    <li key={item.id} className="text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium" style={{ color: 'var(--accent)' }}>
                          {ACTION_LABELS[item.actionType] ?? item.actionType}
                        </span>
                        <span className="font-catalog text-[11px]" style={{ color: 'var(--muted)' }}>
                          {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                      <div className="mt-0.5 font-medium" style={{ color: 'var(--text)' }}>
                        {item.entityTitle}
                      </div>
                      {p && (
                        <div className="font-catalog text-[11px]" style={{ color: 'var(--muted)' }}>
                          Chương {p.romanNumeral}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
