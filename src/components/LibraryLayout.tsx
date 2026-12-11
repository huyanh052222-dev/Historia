import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Check,
  ChevronDown,
  Compass,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Palette,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import { PERIODS } from '../data';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';
import { ResearcherAvatar } from './ArchivalArtwork';
import { MusicPlayer } from './Music/MusicPlayer';
import type { ThemeColor, ThemeMode } from '../types/library';

const PALETTE_OPTIONS: { id: ThemeColor; label: string; swatches: [string, string] }[] = [
  { id: 'ivory', label: 'Classic Ivory', swatches: ['#f8f4ec', '#5c4028'] },
  { id: 'heritage', label: 'Heritage Green', swatches: ['#f4f6f2', '#214e3d'] },
  { id: 'burgundy', label: 'Royal Burgundy', swatches: ['#faf5f1', '#73232e'] },
];

export const LibraryLayout: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const isAdmin = user?.role === 'admin';
  const { themeColor, themeMode, isOnline, setThemeColor, setThemeMode } = useLibrary();
  const location = useLocation();
  const navigate = useNavigate();

  const [periodsOpen, setPeriodsOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePeriodsOpen, setMobilePeriodsOpen] = useState(false);

  const periodsRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<HTMLDivElement | null>(null);
  const accountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setPeriodsOpen(false);
    setThemeMenuOpen(false);
    setAccountMenuOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (periodsRef.current && !periodsRef.current.contains(target)) setPeriodsOpen(false);
      if (themeRef.current && !themeRef.current.contains(target)) setThemeMenuOpen(false);
      if (accountRef.current && !accountRef.current.contains(target)) setAccountMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPeriodsOpen(false);
        setThemeMenuOpen(false);
        setAccountMenuOpen(false);
        setMobileMenuOpen(false);
        return;
      }
      const activeTag = document.activeElement?.tagName.toLowerCase();
      const isEditing =
        activeTag === 'input' ||
        activeTag === 'textarea' ||
        activeTag === 'select' ||
        (document.activeElement as HTMLElement | null)?.isContentEditable;

      if (
        !isEditing &&
        ((event.key === '/' && !event.metaKey && !event.ctrlKey) ||
          ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'))
      ) {
        event.preventDefault();
        navigate('/tim-kiem');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigate]);

  const isPeriodActive = location.pathname.startsWith('/giai-doan/');
  const isKnowledgeActive =
    location.pathname === '/tri-thuc' || location.pathname === '/kho-ca-nhan';

  const navLinkStyle = ({ isActive }: { isActive: boolean }) => ({
    color: isActive ? 'var(--accent)' : 'var(--ink-secondary)',
    borderBottomColor: isActive ? 'var(--accent)' : 'transparent',
  });

  const handleLogout = async () => {
    setAccountMenuOpen(false);
    await logout();
    navigate('/');
  };

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
    >
      {/* Top Archival Navigation — Single Crisp Horizontal Row */}
      <header
        className="noel-header sticky top-0 z-40 border-b backdrop-blur-sm"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg) 94%, transparent)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          {/* Masthead Brand */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 no-underline"
            style={{ color: 'var(--text)' }}
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center border text-xs font-semibold"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--seal)',
              }}
              aria-hidden="true"
            >
              <BookOpen className="h-4 w-4" />
            </span>
            <span className="font-display block whitespace-nowrap text-base font-semibold tracking-tight sm:text-[17px]">
              Thư viện Lịch sử Việt Nam
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            <NavLink
              to="/"
              end
              className="shrink-0 whitespace-nowrap border-b-2 px-2.5 py-2 text-[13px] font-medium no-underline transition-colors"
              style={navLinkStyle}
            >
              Trang chủ
            </NavLink>

            {/* 10 Giai đoạn popover */}
            <div className="relative shrink-0" ref={periodsRef}>
              <button
                type="button"
                onClick={() => setPeriodsOpen((o) => !o)}
                aria-expanded={periodsOpen}
                aria-haspopup="true"
                className="flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap border-b-2 bg-transparent px-2.5 py-2 text-[13px] font-medium transition-colors"
                style={{
                  color: isPeriodActive || periodsOpen ? 'var(--accent)' : 'var(--ink-secondary)',
                  borderBottomColor: isPeriodActive ? 'var(--accent)' : 'transparent',
                }}
              >
                <span>10 Giai đoạn</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform ${periodsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {periodsOpen && (
                <div
                  className="absolute left-0 top-full mt-2 w-[540px] border p-3"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border-strong)',
                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
                  }}
                >
                  <div
                    className="mb-2 flex items-center justify-between border-b pb-2 text-xs"
                    style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
                  >
                    <span>Mục lục 10 chương lịch sử (Tiền sử — Hiện đại)</span>
                    <span className="font-catalog">I – X</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {PERIODS.map((period) => (
                      <Link
                        key={period.id}
                        to={`/giai-doan/${period.slug}`}
                        className="group flex items-start gap-2.5 px-2.5 py-2 no-underline transition-colors hover:bg-[var(--hover)]"
                      >
                        <span
                          className="font-catalog mt-0.5 w-6 shrink-0 text-xs font-medium"
                          style={{ color: 'var(--accent)' }}
                        >
                          {period.romanNumeral}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-medium" style={{ color: 'var(--text)' }}>
                            {period.shortTitle}
                          </div>
                          <div className="font-catalog text-[11px]" style={{ color: 'var(--muted)' }}>
                            {period.timeframe}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/dong-thoi-gian"
              className="shrink-0 whitespace-nowrap border-b-2 px-2.5 py-2 text-[13px] font-medium no-underline transition-colors"
              style={navLinkStyle}
            >
              Dòng thời gian
            </NavLink>

            <NavLink
              to="/nhan-vat"
              className="shrink-0 whitespace-nowrap border-b-2 px-2.5 py-2 text-[13px] font-medium no-underline transition-colors"
              style={navLinkStyle}
            >
              Nhân vật
            </NavLink>

            <NavLink
              to="/nguon-tai-lieu"
              className="shrink-0 whitespace-nowrap border-b-2 px-2.5 py-2 text-[13px] font-medium no-underline transition-colors"
              style={navLinkStyle}
            >
              Nguồn tài liệu
            </NavLink>

            <NavLink
              to="/tri-thuc"
              className="shrink-0 whitespace-nowrap border-b-2 px-2.5 py-2 text-[13px] font-medium no-underline transition-colors"
              style={() => ({
                color: isKnowledgeActive ? 'var(--accent)' : 'var(--ink-secondary)',
                borderBottomColor: isKnowledgeActive ? 'var(--accent)' : 'transparent',
              })}
            >
              Tri thức
            </NavLink>
          </nav>

          {/* Right Utilities: Search + 6-Theme Selector + Account Menu */}
          <div className="flex shrink-0 items-center gap-2">
            {!isOnline && (
              <span
                title="Đang đọc ở chế độ ngoại tuyến (Offline)"
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap border px-2 py-1 text-xs"
                style={{
                  borderColor: 'var(--ep-leg-bd)',
                  backgroundColor: 'var(--ep-leg-bg)',
                  color: 'var(--ep-leg-fg)',
                }}
              >
                <WifiOff className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Ngoại tuyến</span>
              </span>
            )}

            <button
              type="button"
              onClick={() => navigate('/tim-kiem')}
              title="Tìm kiếm toàn thư viện (phím /)"
              aria-label="Tìm kiếm toàn thư viện"
              className="flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 text-xs transition-colors hover:bg-[var(--hover)]"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <kbd
                className="font-catalog hidden rounded-sm border px-1 text-[10px] xl:inline"
                style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
              >
                /
              </kbd>
            </button>

            {/* 6-Theme Popover Trigger */}
            <div className="relative hidden sm:block" ref={themeRef}>
              <button
                type="button"
                onClick={() => setThemeMenuOpen((o) => !o)}
                aria-expanded={themeMenuOpen}
                aria-haspopup="true"
                aria-label="Chọn bảng màu và chế độ đọc"
                title="Chọn bảng màu & chế độ sáng/tối"
                className="flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-[var(--hover)]"
                style={{
                  borderColor: themeMenuOpen ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Palette className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                {themeMode === 'dark' ? (
                  <Moon className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <Sun className="h-3.5 w-3.5 shrink-0" />
                )}
              </button>

              {themeMenuOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-64 border p-3"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border-strong)',
                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.14)',
                  }}
                >
                  <div className="mb-2 text-xs font-semibold" style={{ color: 'var(--text)' }}>
                    Bảng màu lưu trữ
                  </div>
                  <div className="space-y-1">
                    {PALETTE_OPTIONS.map((pal) => {
                      const active = themeColor === pal.id;
                      return (
                        <button
                          key={pal.id}
                          type="button"
                          onClick={() => setThemeColor(pal.id)}
                          aria-pressed={active}
                          className="flex w-full cursor-pointer items-center justify-between border px-2.5 py-1.5 text-xs transition-colors"
                          style={{
                            borderColor: active ? 'var(--accent)' : 'transparent',
                            backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                            color: 'var(--text)',
                          }}
                        >
                          <span className="flex items-center gap-2">
                            <span className="flex gap-0.5">
                              <span
                                className="h-3 w-3 border"
                                style={{ backgroundColor: pal.swatches[0], borderColor: 'var(--border-strong)' }}
                              />
                              <span
                                className="h-3 w-3 border"
                                style={{ backgroundColor: pal.swatches[1], borderColor: 'var(--border-strong)' }}
                              />
                            </span>
                            <span>{pal.label}</span>
                          </span>
                          {active && <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    className="mt-3 grid grid-cols-2 gap-1.5 border-t pt-3"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    {(
                      [
                        ['light', 'Sáng', Sun],
                        ['dark', 'Tối', Moon],
                      ] as [ThemeMode, string, React.ComponentType<{ className?: string }>][]
                    ).map(([mode, label, Icon]) => {
                      const active = themeMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setThemeMode(mode)}
                          aria-pressed={active}
                          className="flex cursor-pointer items-center justify-center gap-1 border py-1.5 text-xs font-medium"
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
              )}
            </div>

            {/* Account Menu / Login Button */}
            {isAuthenticated && user ? (
              <div className="relative hidden sm:block" ref={accountRef}>
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((o) => !o)}
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="true"
                  className="flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border py-1 pl-1.5 pr-2.5 text-xs font-medium transition-colors hover:bg-[var(--hover)]"
                  style={{
                    borderColor: accountMenuOpen ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--text)',
                  }}
                >
                  <ResearcherAvatar
                    avatarUrl={user.profile.avatarUrl}
                    presetAvatarId={user.profile.avatarPresetId}
                    displayName={user.profile.displayName || user.username}
                    size="sm"
                  />
                  <span className="max-w-[110px] truncate hidden xl:inline">
                    {user.profile.displayName || user.username}
                  </span>
                  <ChevronDown className="h-3 w-3 shrink-0" style={{ color: 'var(--muted)' }} />
                </button>

                {accountMenuOpen && (
                  <div
                    className="absolute right-0 top-full mt-2 w-56 border p-2 text-xs"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border-strong)',
                      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.14)',
                    }}
                  >
                    <div className="mb-1 border-b px-2.5 py-2" style={{ borderColor: 'var(--border)' }}>
                      <div className="truncate font-semibold" style={{ color: 'var(--text)' }}>
                        {user.profile.displayName || user.username}
                      </div>
                      <div className="font-catalog truncate text-[11px]" style={{ color: 'var(--muted)' }}>
                        @{user.username}
                      </div>
                    </div>
                    <Link
                      to="/ho-so"
                      className="flex items-center gap-2 px-2.5 py-2 no-underline hover:bg-[var(--hover)]"
                      style={{ color: 'var(--text)' }}
                    >
                      <User className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      <span>Hồ sơ nhà nghiên cứu</span>
                    </Link>
                    <Link
                      to="/tri-thuc"
                      className="flex items-center gap-2 px-2.5 py-2 no-underline hover:bg-[var(--hover)]"
                      style={{ color: 'var(--text)' }}
                    >
                      <Compass className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      <span>Tri thức đã khám phá</span>
                    </Link>
                    <Link
                      to="/cai-dat"
                      className="flex items-center gap-2 px-2.5 py-2 no-underline hover:bg-[var(--hover)]"
                      style={{ color: 'var(--text)' }}
                    >
                      <Settings className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      <span>Cài đặt & Giao diện</span>
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/quan-tri"
                        className="flex items-center gap-2 px-2.5 py-2 no-underline hover:bg-[var(--hover)]"
                        style={{ color: 'var(--text)' }}
                      >
                        <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                        <span>Quản trị thành viên</span>
                      </Link>
                    )}
                    <div className="mt-1 border-t pt-1" style={{ borderColor: 'var(--border)' }}>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full cursor-pointer items-center gap-2 bg-transparent px-2.5 py-2 text-left hover:bg-[var(--hover)]"
                        style={{ color: 'var(--ep-deb-fg)' }}
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>Đăng xuất</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/dang-nhap"
                className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-1.5 text-xs font-medium text-white no-underline transition-opacity hover:opacity-90 sm:inline-flex"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Đăng nhập</span>
              </Link>
            )}

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Đóng trình đơn' : 'Mở trình đơn'}
              aria-expanded={mobileMenuOpen}
              className="flex shrink-0 cursor-pointer items-center justify-center border p-2 lg:hidden"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text)',
              }}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className="border-t px-4 py-4 lg:hidden"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="flex flex-col gap-1">
              <NavLink
                to="/"
                end
                className="px-2 py-2 text-sm font-medium no-underline"
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--text)',
                })}
              >
                Trang chủ
              </NavLink>

              <div>
                <button
                  type="button"
                  onClick={() => setMobilePeriodsOpen((o) => !o)}
                  className="flex w-full cursor-pointer items-center justify-between bg-transparent px-2 py-2 text-left text-sm font-medium"
                  style={{ color: isPeriodActive ? 'var(--accent)' : 'var(--text)' }}
                >
                  <span>10 Giai đoạn lịch sử</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${mobilePeriodsOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobilePeriodsOpen && (
                  <div
                    className="mb-2 ml-2 space-y-1 border-l pl-3"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    {PERIODS.map((period) => (
                      <Link
                        key={period.id}
                        to={`/giai-doan/${period.slug}`}
                        className="flex items-baseline gap-2 py-1.5 text-xs no-underline"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        <span className="font-catalog w-6 shrink-0" style={{ color: 'var(--accent)' }}>
                          {period.romanNumeral}
                        </span>
                        <span>{period.shortTitle}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <NavLink
                to="/dong-thoi-gian"
                className="px-2 py-2 text-sm font-medium no-underline"
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--text)',
                })}
              >
                Dòng thời gian
              </NavLink>

              <NavLink
                to="/nhan-vat"
                className="px-2 py-2 text-sm font-medium no-underline"
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--text)',
                })}
              >
                Nhân vật lịch sử
              </NavLink>

              <NavLink
                to="/nguon-tai-lieu"
                className="px-2 py-2 text-sm font-medium no-underline"
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--text)',
                })}
              >
                Kho Nguồn tài liệu
              </NavLink>

              <NavLink
                to="/tim-kiem"
                className="px-2 py-2 text-sm font-medium no-underline"
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--text)',
                })}
              >
                Thư mục & Tìm kiếm
              </NavLink>

              <NavLink
                to="/tri-thuc"
                className="px-2 py-2 text-sm font-medium no-underline"
                style={() => ({
                  color: isKnowledgeActive ? 'var(--accent)' : 'var(--text)',
                })}
              >
                Tri thức đã khám phá
              </NavLink>
            </div>

            {/* Mobile Account & 6-Theme Controls */}
            <div
              className="mt-4 space-y-3 border-t pt-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex flex-wrap gap-1.5">
                {PALETTE_OPTIONS.map((pal) => {
                  const active = themeColor === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => setThemeColor(pal.id)}
                      className="cursor-pointer border px-2.5 py-1 text-xs"
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                        color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                      }}
                    >
                      {pal.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
                  className="inline-flex cursor-pointer items-center gap-1 border px-2.5 py-1 text-xs"
                  style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
                >
                  {themeMode === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                  <span>{themeMode === 'dark' ? 'Sáng' : 'Tối'}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/ho-so"
                      className="border px-3 py-1.5 text-xs font-medium no-underline"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                    >
                      Hồ sơ cá nhân
                    </Link>
                    <Link
                      to="/cai-dat"
                      className="border px-3 py-1.5 text-xs font-medium no-underline"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                    >
                      Cài đặt
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/quan-tri"
                        className="border px-3 py-1.5 text-xs font-medium no-underline"
                        style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                      >
                        Quản trị
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="cursor-pointer border px-3 py-1.5 text-xs font-medium"
                      style={{ borderColor: 'var(--ep-deb-bd)', color: 'var(--ep-deb-fg)' }}
                    >
                      Đăng xuất
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/dang-nhap"
                      className="px-3.5 py-1.5 text-xs font-medium text-white no-underline"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      Đăng nhập
                    </Link>
                    <Link
                      to="/dang-ky"
                      className="border px-3.5 py-1.5 text-xs font-medium no-underline"
                      style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                    >
                      Đăng ký
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Quiet Archival Footer */}
      <footer
        className="mt-20 border-t"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="space-y-1">
            <p className="font-display m-0 text-sm font-medium" style={{ color: 'var(--text)' }}>
              Thư viện Lịch sử Việt Nam — Không gian Lưu trữ & Nghiên cứu Số
            </p>
            <p className="m-0 max-w-xl leading-relaxed" style={{ color: 'var(--muted)' }}>
              Hệ thống đọc chuyên khảo, đối chiếu nguồn sử liệu và theo dõi bản đồ tri thức lịch sử cá nhân. Tôn trọng bản quyền tư liệu gốc và tính minh bạch sử học.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4" style={{ color: 'var(--ink-secondary)' }}>
            <Link to="/dong-thoi-gian" className="no-underline hover:underline" style={{ color: 'inherit' }}>
              Dòng thời gian
            </Link>
            <Link to="/nhan-vat" className="no-underline hover:underline" style={{ color: 'inherit' }}>
              Nhân vật
            </Link>
            <Link to="/nguon-tai-lieu" className="no-underline hover:underline" style={{ color: 'inherit' }}>
              Nguồn tài liệu
            </Link>
            <Link to="/tri-thuc" className="no-underline hover:underline" style={{ color: 'inherit' }}>
              Tri thức
            </Link>
            <Link to="/ho-so" className="no-underline hover:underline" style={{ color: 'inherit' }}>
              Hồ sơ
            </Link>
          </div>
        </div>
      </footer>

      {/* December-only Christmas music box, docked bottom-left */}
      <MusicPlayer />
    </div>
  );
};
