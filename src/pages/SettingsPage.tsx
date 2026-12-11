import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ExternalLink,
  Image,
  KeyRound,
  LogOut,
  Monitor,
  Moon,
  Palette,
  Save,
  Shield,
  Sun,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';
import { useChristmasSeason } from '../components/Noel/noelContext';
import { ApiError, authApi } from '../services/api';
import {
  HistoricalBannerArtwork,
  ResearcherAvatar,
} from '../components/ArchivalArtwork';
import {
  HISTORICAL_BACKGROUNDS,
  PRESET_AVATARS,
} from '../components/archivalPresets';
import { getBackgroundImage } from '../data/historicalBackgrounds';
import type {
  AvatarPresetId,
  FontSizePreset,
  SessionInfo,
  ThemeColor,
  ThemeMode,
} from '../types/library';

const THEME_PALETTES: {
  id: ThemeColor;
  name: string;
  desc: string;
  swatches: [string, string, string];
  seasonal?: boolean;
}[] = [
  {
    id: 'ivory',
    name: 'Classic Ivory',
    desc: 'Giấy cổ, kem ấm, nâu trầm thư tịch',
    swatches: ['#f8f4ec', '#5c4028', '#8b2e24'],
  },
  {
    id: 'heritage',
    name: 'Heritage Green',
    desc: 'Xanh di sản trầm, đá cổ và trung tính',
    swatches: ['#f4f6f2', '#214e3d', '#3a6b57'],
  },
  {
    id: 'burgundy',
    name: 'Royal Burgundy',
    desc: 'Đỏ rượu vang, đồng cũ và giấy kem nhẹ',
    swatches: ['#faf5f1', '#73232e', '#8f6232'],
  },
  {
    id: 'noel',
    name: 'Noel Đặc quyền',
    desc: 'Xanh băng mùa đông và vàng lễ hội — chỉ trong mùa Giáng sinh',
    swatches: ['#e5edf2', '#223341', '#d9b900'],
    seasonal: true,
  },
];

export const SettingsPage: React.FC = () => {
  const {
    user,
    isAuthenticated,
    updateProfile,
    setPresetAvatar,
    uploadAvatarFile,
    logout,
    logoutAll,
  } = useAuth();
  const {
    state,
    themeColor,
    themeMode,
    backgroundId,
    setThemeColor,
    setThemeMode,
    setBackgroundId,
    setFontSize,
    setSerifBody,
  } = useLibrary();
  const isNoelSeason = useChristmasSeason();
  const visiblePalettes = THEME_PALETTES.filter(
    (pal) => !pal.seasonal || isNoelSeason
  );
  const navigate = useNavigate();

  // Profile form state
  const [displayName, setDisplayName] = useState(user?.profile.displayName ?? '');
  const [username, setUsername] = useState(user?.username ?? '');
  const [researchFocus, setResearchFocus] = useState(user?.profile.researchFocus ?? '');
  const [bio, setBio] = useState(user?.profile.bio ?? '');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Avatar upload state
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarBusy, setAvatarBusy] = useState(false);
  const [avatarFeedback, setAvatarFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [avatarDragOver, setAvatarDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Background preview & save state
  const [selectedBg, setSelectedBg] = useState<string>(user?.profile.backgroundId || backgroundId);
  const [bgFeedback, setBgFeedback] = useState<string | null>(null);

  // Change password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwSaving, setPwSaving] = useState(false);
  const [pwFeedback, setPwFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Sessions state
  const [sessions, setSessions] = useState<SessionInfo[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [sessionFeedback, setSessionFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setDisplayName(user.profile.displayName ?? '');
      setUsername(user.username ?? '');
      setResearchFocus(user.profile.researchFocus ?? '');
      setBio(user.profile.bio ?? '');
      setSelectedBg(user.profile.backgroundId || 'dong-ho-painting');
    }
  }, [user]);

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    setSessionsLoading(true);
    authApi
      .getSessions()
      .then((res) => {
        if (active) setSessions(res.sessions);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setSessionsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) return;
    setProfileSaving(true);
    setProfileFeedback(null);
    try {
      await updateProfile({
        displayName: displayName.trim(),
        username: username.trim(),
        researchFocus: researchFocus.trim(),
        bio: bio.trim(),
      });
      setProfileFeedback({ ok: true, msg: 'Đã lưu thông tin hồ sơ lên cơ sở dữ liệu.' });
    } catch (err) {
      setProfileFeedback({
        ok: false,
        msg: err instanceof ApiError ? err.message : 'Không thể cập nhật thông tin hồ sơ.',
      });
    } finally {
      setProfileSaving(false);
    }
  };

  const handleSelectPresetAvatar = async (presetId: AvatarPresetId) => {
    if (!isAuthenticated) return;
    setAvatarBusy(true);
    setAvatarFeedback(null);
    setAvatarPreview(null);
    try {
      await setPresetAvatar(presetId);
      setAvatarFeedback({ ok: true, msg: 'Đã cập nhật biểu tượng đại diện lưu trữ.' });
    } catch (err) {
      setAvatarFeedback({
        ok: false,
        msg: err instanceof ApiError ? err.message : 'Không thể đổi ảnh đại diện.',
      });
    } finally {
      setAvatarBusy(false);
    }
  };

  const ACCEPTED_AVATAR_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
  const MAX_AVATAR_INPUT_BYTES = 24 * 1024 * 1024; // original photo; re-encoded square is well under the 2MB server cap

  const encodeSquareAvatar = async (file: File, size = 512): Promise<Blob> => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas-unavailable');
    const drawSquare = (
      drawable: CanvasImageSource,
      w: number,
      h: number,
    ) => {
      const side = Math.min(w, h);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(drawable, (w - side) / 2, (h - side) / 2, side, side, 0, 0, size, size);
    };
    if (typeof createImageBitmap === 'function') {
      const bitmap = await createImageBitmap(file);
      try {
        drawSquare(bitmap, bitmap.width, bitmap.height);
      } finally {
        bitmap.close?.();
      }
    } else {
      const url = URL.createObjectURL(file);
      try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new window.Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error('decode-failed'));
          el.src = url;
        });
        drawSquare(img, img.naturalWidth, img.naturalHeight);
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode-failed'))), 'image/jpeg', 0.9);
    });
  };

  const processAndUploadAvatar = async (file: File) => {
    if (!isAuthenticated) return;
    if (!ACCEPTED_AVATAR_TYPES.includes(file.type)) {
      setAvatarFeedback({ ok: false, msg: 'Chỉ chấp nhận ảnh PNG, JPEG hoặc WebP.' });
      return;
    }
    if (file.size > MAX_AVATAR_INPUT_BYTES) {
      setAvatarFeedback({ ok: false, msg: 'Ảnh quá lớn (tối đa 24MB). Vui lòng chọn ảnh nhỏ hơn.' });
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    setAvatarPreview(objectUrl);
    setAvatarBusy(true);
    setAvatarFeedback(null);
    try {
      let payload: Blob;
      try {
        payload = await encodeSquareAvatar(file);
      } catch {
        payload = file; // fall back to original bytes if client-side resize is unsupported
      }
      const toSend = new File([payload], 'avatar.jpg', {
        type: payload.type || 'image/jpeg',
        lastModified: Date.now(),
      });
      await uploadAvatarFile(toSend);
      URL.revokeObjectURL(objectUrl);
      setAvatarPreview(null);
      setAvatarFeedback({
        ok: true,
        msg: payload === file
          ? 'Đã tải ảnh đại diện lên (PNG/JPEG/WebP, tối đa 2MB).'
          : 'Đã cắt vuông, tối ưu và tải ảnh đại diện lên thành công.',
      });
    } catch (err) {
      setAvatarPreview(null);
      setAvatarFeedback({
        ok: false,
        msg:
          err instanceof ApiError
            ? err.message
            : 'Không thể tải ảnh lên (chỉ chấp nhận PNG, JPEG hoặc WebP tối đa 2MB).',
      });
    } finally {
      setAvatarBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void processAndUploadAvatar(file);
  };

  const handleAvatarDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setAvatarDragOver(false);
    if (!isAuthenticated || avatarBusy) return;
    const file = Array.from(e.dataTransfer.files || [])[0];
    if (file) void processAndUploadAvatar(file);
  };

  const handleRemoveAvatar = async () => {
    if (!isAuthenticated || avatarBusy) return;
    const presetId = (user?.profile.avatarPresetId ?? 'lotus-seal') as AvatarPresetId;
    await handleSelectPresetAvatar(presetId);
    setAvatarFeedback({ ok: true, msg: 'Đã gỡ ảnh tự tải và chuyển về biểu tượng lưu trữ.' });
  };

  const handleSaveBackground = () => {
    setBackgroundId(selectedBg);
    setBgFeedback(
      isAuthenticated
        ? 'Đã lưu nền lịch sử cho hồ sơ tài khoản.'
        : 'Đã lưu nền lịch sử cục bộ trên trình duyệt.'
    );
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPwFeedback({ ok: false, msg: 'Mật khẩu xác nhận không trùng khớp.' });
      return;
    }
    setPwSaving(true);
    setPwFeedback(null);
    try {
      const res = await authApi.changePassword({ currentPassword, newPassword });
      setPwFeedback({ ok: true, msg: res.message || 'Đổi mật khẩu thành công.' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setPwFeedback({
        ok: false,
        msg: err instanceof ApiError ? err.message : 'Không thể đổi mật khẩu.',
      });
    } finally {
      setPwSaving(false);
    }
  };

  const handleRevokeSession = async (sessionId: string) => {
    setSessionFeedback(null);
    try {
      await authApi.revokeSession(sessionId);
      setSessions((prev) => prev.filter((s) => s.id !== sessionId));
      setSessionFeedback('Đã thu hồi phiên đăng nhập.');
    } catch (err) {
      setSessionFeedback(err instanceof ApiError ? err.message : 'Không thể thu hồi phiên.');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleLogoutAll = async () => {
    await logoutAll();
    navigate('/dang-nhap');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border)' }}>
        <div>
          <div className="mb-1.5 font-catalog text-xs" style={{ color: 'var(--muted)' }}>
            Cá nhân hóa & Bảo mật
          </div>
          <h1 className="font-display m-0 text-3xl font-medium" style={{ color: 'var(--text)' }}>
            Cài đặt Tài khoản & Giao diện
          </h1>
        </div>
        <Link
          to="/ho-so"
          className="border px-3.5 py-2 text-xs font-medium no-underline hover:bg-[var(--hover)]"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
        >
          Xem Hồ sơ cá nhân
        </Link>
      </header>

      <div className="space-y-8">
        {/* 1. 6-Theme Selector (3 Palettes x Light/Dark) + Reading Typography */}
        <section
          aria-labelledby="settings-theme-heading"
          className="border p-5 sm:p-6"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
        >
          <div className="mb-4 flex items-center gap-2">
            <Palette className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h2
              id="settings-theme-heading"
              className="font-display m-0 text-xl font-medium"
              style={{ color: 'var(--text)' }}
            >
              Hệ thống {visiblePalettes.length * 2} Giao diện đọc ({visiblePalettes.length} Bảng
              màu × Sáng / Tối)
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {visiblePalettes.map((pal) => {
              const active = themeColor === pal.id;
              return (
                <button
                  key={pal.id}
                  type="button"
                  onClick={() => setThemeColor(pal.id)}
                  aria-pressed={active}
                  className="flex cursor-pointer flex-col justify-between border p-4 text-left transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg)',
                  }}
                >
                  <div>
                    <div className="mb-2.5 flex items-center justify-between">
                      <div className="flex gap-1.5">
                        {pal.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="h-4 w-4 border"
                            style={{ backgroundColor: hex, borderColor: 'var(--border-strong)' }}
                          />
                        ))}
                      </div>
                      {active && <Check className="h-4 w-4" style={{ color: 'var(--accent)' }} />}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="font-display text-base font-medium" style={{ color: 'var(--text)' }}>
                        {pal.name}
                      </div>
                      {pal.seasonal && (
                        <span
                          className="shrink-0 border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide"
                          style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                        >
                          Mùa Noel
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {pal.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className="mt-5 grid gap-4 border-t pt-5 sm:grid-cols-3"
            style={{ borderColor: 'var(--border)' }}
          >
            {/* Light / Dark Mode */}
            <div>
              <div className="mb-2 text-xs font-medium" style={{ color: 'var(--muted)' }}>
                Chế độ ánh sáng
              </div>
              <div className="grid grid-cols-2 gap-1.5">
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

            {/* Font Size */}
            <div>
              <div className="mb-2 text-xs font-medium" style={{ color: 'var(--muted)' }}>
                Cỡ chữ đọc bài
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    ['small', 'Nhỏ'],
                    ['medium', 'Vừa'],
                    ['large', 'Lớn'],
                  ] as [FontSizePreset, string][]
                ).map(([size, label]) => {
                  const active = state.fontSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setFontSize(size)}
                      aria-pressed={active}
                      className="cursor-pointer border py-2 text-xs font-medium"
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg)',
                        color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prose Typography */}
            <div>
              <div className="mb-2 text-xs font-medium" style={{ color: 'var(--muted)' }}>
                Kiểu chữ văn bản
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setSerifBody(true)}
                  aria-pressed={state.serifBody}
                  className="cursor-pointer border py-2 text-xs font-medium"
                  style={{
                    borderColor: state.serifBody ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: state.serifBody ? 'var(--accent-soft)' : 'var(--bg)',
                    color: state.serifBody ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  Có chân (Serif)
                </button>
                <button
                  type="button"
                  onClick={() => setSerifBody(false)}
                  aria-pressed={!state.serifBody}
                  className="cursor-pointer border py-2 text-xs font-medium"
                  style={{
                    borderColor: !state.serifBody ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: !state.serifBody ? 'var(--accent-soft)' : 'var(--bg)',
                    color: !state.serifBody ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  Không chân
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Historical Background Gallery with Live Preview */}
        <section
          aria-labelledby="settings-bg-heading"
          className="border p-5 sm:p-6"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Image className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <h2
                id="settings-bg-heading"
                className="font-display m-0 text-xl font-medium"
                style={{ color: 'var(--text)' }}
              >
                Nền Lịch sử Hồ sơ (10 Họa bản chọn lọc)
              </h2>
            </div>
            <button
              type="button"
              onClick={handleSaveBackground}
              className="inline-flex cursor-pointer items-center gap-1.5 px-4 py-2 text-xs font-medium text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Save className="h-3.5 w-3.5" />
              <span>Lưu nền lịch sử</span>
            </button>
          </div>

          {/* Live Preview */}
          <div className="mb-1 overflow-hidden border" style={{ borderColor: 'var(--border)' }}>
            <HistoricalBannerArtwork backgroundId={selectedBg} className="h-32 w-full sm:h-36" showAttribution />
          </div>
          {(() => {
            const m = getBackgroundImage(selectedBg);
            return m ? (
              <p className="mb-4 mt-0 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]" style={{ color: 'var(--muted)' }}>
                <span className="font-catalog border px-1.5 py-0.5" style={{ borderColor: 'var(--border)', color: 'var(--text)' }}>{m.license}</span>
                <span>Ảnh thật · Wikimedia Commons{m.author && m.author !== '—' ? ` · ${m.author}` : ''}</span>
                <a href={m.page} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 underline" style={{ color: 'var(--accent)' }}>
                  Nguồn <ExternalLink className="h-3 w-3" />
                </a>
              </p>
            ) : (
              <p className="mb-4 mt-0 text-[11px]" style={{ color: 'var(--muted)' }}>Họa bản vẽ phỏng theo motif di sản thật.</p>
            );
          })()}

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {HISTORICAL_BACKGROUNDS.map((bg) => {
              const active = selectedBg === bg.id;
              const m = getBackgroundImage(bg.id);
              return (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() => {
                    setSelectedBg(bg.id);
                    setBgFeedback(null);
                  }}
                  aria-pressed={active}
                  className="cursor-pointer overflow-hidden border p-0 text-left transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg)',
                  }}
                >
                  <div className="relative h-16 w-full overflow-hidden" style={{ backgroundColor: 'var(--surface)' }}>
                    <HistoricalBannerArtwork backgroundId={bg.id} className="h-full w-full" />
                    {m && (
                      <span className="font-catalog absolute left-1 top-1 rounded bg-black/45 px-1 py-0.5 text-[8px] text-white/90 backdrop-blur-sm">
                        {m.license}
                      </span>
                    )}
                    {active && (
                      <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--accent)' }}>
                        <Check className="h-3 w-3 text-white" />
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                      {bg.name}
                    </span>
                    <div className="mt-1 text-[11px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {bg.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {bgFeedback && (
            <p className="m-0 mt-3 flex items-center gap-1.5 text-xs" style={{ color: 'var(--ep-fact-fg)' }}>
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{bgFeedback}</span>
            </p>
          )}
        </section>

        {/* Auth-only Account Management Sections */}
        {!isAuthenticated ? (
          <section
            className="border p-6 text-center"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <h2 className="font-display m-0 text-xl font-medium" style={{ color: 'var(--text)' }}>
              Đăng nhập để quản lý Ảnh đại diện, Hồ sơ, Mật khẩu và Phiên đăng nhập
            </h2>
            <p className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Tùy chỉnh bảng màu và nền đọc phía trên đã được lưu cục bộ trên trình duyệt của bạn.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <Link
                to="/dang-nhap"
                className="px-4 py-2 text-xs font-medium text-white no-underline"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Đăng nhập
              </Link>
              <Link
                to="/dang-ky"
                className="border px-4 py-2 text-xs font-medium no-underline"
                style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
              >
                Đăng ký tài khoản
              </Link>
            </div>
          </section>
        ) : (
          <>
            {/* 3. Avatar Gallery + Multipart Upload */}
            <section
              aria-labelledby="settings-avatar-heading"
              className="border p-5 sm:p-6"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
            >
              <div className="mb-4 flex items-center gap-2">
                <User className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <h2
                  id="settings-avatar-heading"
                  className="font-display m-0 text-xl font-medium"
                  style={{ color: 'var(--text)' }}
                >
                  Ảnh đại diện Nhà nghiên cứu
                </h2>
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  if (isAuthenticated && !avatarBusy) setAvatarDragOver(true);
                }}
                onDragLeave={() => setAvatarDragOver(false)}
                onDrop={handleAvatarDrop}
                className="flex flex-col gap-6 rounded-sm border border-dashed p-4 transition-colors sm:flex-row sm:items-center"
                style={{
                  borderColor: avatarDragOver ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: avatarDragOver ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                <ResearcherAvatar
                  avatarUrl={avatarPreview || user?.profile.avatarUrl}
                  presetAvatarId={user?.profile.avatarPresetId}
                  displayName={user?.profile.displayName || user?.username}
                  size="xl"
                />

                <div className="space-y-2.5">
                  <p className="m-0 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    Kéo-thả hoặc chọn ảnh chân dung (PNG/JPEG/WebP, tối đa 24MB). Ảnh được tự động cắt vuông, thu về 512×512 và loại bỏ dữ liệu ẩn (EXIF) trước khi tải lên. Máy chủ vẫn kiểm tra chữ ký nhị phân và giới hạn 2MB.
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleAvatarFileChange}
                    aria-label="Tải lên ảnh đại diện"
                    className="hidden"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={avatarBusy}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 text-xs font-medium hover:bg-[var(--hover)] disabled:opacity-50"
                      style={{
                        borderColor: 'var(--accent)',
                        color: 'var(--accent)',
                        backgroundColor: 'var(--bg)',
                      }}
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{avatarBusy ? 'Đang xử lý ảnh...' : 'Tải ảnh từ máy tính'}</span>
                    </button>
                    {user?.profile.avatarType === 'upload' && !avatarPreview && (
                      <button
                        type="button"
                        disabled={avatarBusy}
                        onClick={() => void handleRemoveAvatar()}
                        className="inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 text-xs font-medium hover:bg-[var(--hover)] disabled:opacity-50"
                        style={{ borderColor: 'var(--border-strong)', color: 'var(--muted)' }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Gỡ ảnh</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PRESET_AVATARS.map((preset) => {
                  const active =
                    user?.profile.avatarType === 'preset' &&
                    user?.profile.avatarPresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      disabled={avatarBusy}
                      onClick={() => handleSelectPresetAvatar(preset.id)}
                      className="flex cursor-pointer items-center gap-2.5 border p-2.5 text-left transition-colors"
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg)',
                      }}
                    >
                      <ResearcherAvatar presetAvatarId={preset.id} size="sm" />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-medium" style={{ color: 'var(--text)' }}>
                          {preset.label}
                        </div>
                        <div className="truncate text-[11px]" style={{ color: 'var(--muted)' }}>
                          {preset.roleHint}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {avatarFeedback && (
                <p
                  role="status"
                  className="m-0 mt-3 flex items-center gap-1.5 text-xs"
                  style={{
                    color: avatarFeedback.ok ? 'var(--ep-fact-fg)' : 'var(--ep-deb-fg)',
                  }}
                >
                  {avatarFeedback.ok ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <AlertCircle className="h-3.5 w-3.5" />
                  )}
                  <span>{avatarFeedback.msg}</span>
                </p>
              )}
            </section>

            {/* 4. Edit Profile Information */}
            <section
              aria-labelledby="settings-profile-heading"
              className="border p-5 sm:p-6"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
            >
              <h2
                id="settings-profile-heading"
                className="font-display m-0 mb-4 text-xl font-medium"
                style={{ color: 'var(--text)' }}
              >
                Thông tin Hồ sơ Cá nhân
              </h2>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="set-displayname"
                      className="mb-1 block text-xs font-medium"
                      style={{ color: 'var(--text)' }}
                    >
                      Tên hiển thị
                    </label>
                    <input
                      id="set-displayname"
                      type="text"
                      maxLength={80}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full border px-3 py-2 text-sm"
                      style={{
                        backgroundColor: 'var(--bg)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--text)',
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="set-username"
                      className="mb-1 block text-xs font-medium"
                      style={{ color: 'var(--text)' }}
                    >
                      Tên đăng nhập (Username)
                    </label>
                    <input
                      id="set-username"
                      type="text"
                      minLength={3}
                      maxLength={32}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full border px-3 py-2 text-sm"
                      style={{
                        backgroundColor: 'var(--bg)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--text)',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="set-focus"
                    className="mb-1 block text-xs font-medium"
                    style={{ color: 'var(--text)' }}
                  >
                    Giai đoạn / Lĩnh vực nghiên cứu quan tâm
                  </label>
                  <input
                    id="set-focus"
                    type="text"
                    maxLength={120}
                    value={researchFocus}
                    onChange={(e) => setResearchFocus(e.target.value)}
                    placeholder="Ví dụ: Pháp chế thời Lê Sơ, Khảo cổ học Đông Sơn..."
                    className="w-full border px-3 py-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text)',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="set-bio"
                    className="mb-1 block text-xs font-medium"
                    style={{ color: 'var(--text)' }}
                  >
                    Giới thiệu ngắn
                  </label>
                  <textarea
                    id="set-bio"
                    rows={3}
                    maxLength={400}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Ghi chú ngắn về mục tiêu đọc và nghiên cứu lịch sử của bạn..."
                    className="w-full resize-y border px-3 py-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text)',
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={profileSaving}
                    className="inline-flex cursor-pointer items-center gap-1.5 px-4 py-2 text-xs font-medium text-white disabled:opacity-50"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{profileSaving ? 'Đang lưu...' : 'Lưu thông tin hồ sơ'}</span>
                  </button>

                  {profileFeedback && (
                    <span
                      className="text-xs"
                      style={{
                        color: profileFeedback.ok ? 'var(--ep-fact-fg)' : 'var(--ep-deb-fg)',
                      }}
                    >
                      {profileFeedback.msg}
                    </span>
                  )}
                </div>
              </form>
            </section>

            {/* 5. Change Password */}
            <section
              aria-labelledby="settings-pw-heading"
              className="border p-5 sm:p-6"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
            >
              <div className="mb-4 flex items-center gap-2">
                <KeyRound className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <h2
                  id="settings-pw-heading"
                  className="font-display m-0 text-xl font-medium"
                  style={{ color: 'var(--text)' }}
                >
                  Đổi mật khẩu
                </h2>
              </div>

              <form onSubmit={handleChangePassword} className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="pw-current"
                    className="mb-1 block text-xs font-medium"
                    style={{ color: 'var(--text)' }}
                  >
                    Mật khẩu hiện tại
                  </label>
                  <input
                    id="pw-current"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full border px-3 py-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text)',
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="pw-new"
                    className="mb-1 block text-xs font-medium"
                    style={{ color: 'var(--text)' }}
                  >
                    Mật khẩu mới (≥10 ký tự)
                  </label>
                  <input
                    id="pw-new"
                    type="password"
                    required
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full border px-3 py-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text)',
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="pw-confirm"
                    className="mb-1 block text-xs font-medium"
                    style={{ color: 'var(--text)' }}
                  >
                    Xác nhận mật khẩu mới
                  </label>
                  <input
                    id="pw-confirm"
                    type="password"
                    required
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full border px-3 py-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text)',
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-3">
                  <button
                    type="submit"
                    disabled={pwSaving}
                    className="cursor-pointer border px-4 py-2 text-xs font-medium"
                    style={{
                      borderColor: 'var(--accent)',
                      color: 'var(--accent)',
                      backgroundColor: 'var(--bg)',
                    }}
                  >
                    {pwSaving ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}
                  </button>

                  {pwFeedback && (
                    <span
                      className="text-xs"
                      style={{ color: pwFeedback.ok ? 'var(--ep-fact-fg)' : 'var(--ep-deb-fg)' }}
                    >
                      {pwFeedback.msg}
                    </span>
                  )}
                </div>
              </form>
            </section>

            {/* 6. Active Sessions & Logout Controls */}
            <section
              aria-labelledby="settings-sessions-heading"
              className="border p-5 sm:p-6"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <h2
                    id="settings-sessions-heading"
                    className="font-display m-0 text-xl font-medium"
                    style={{ color: 'var(--text)' }}
                  >
                    Phiên đăng nhập đang hoạt động
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-medium"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--text)',
                    }}
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Đăng xuất</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogoutAll}
                    className="inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-medium"
                    style={{
                      borderColor: 'var(--ep-deb-bd)',
                      backgroundColor: 'var(--ep-deb-bg)',
                      color: 'var(--ep-deb-fg)',
                    }}
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Đăng xuất tất cả thiết bị</span>
                  </button>
                </div>
              </div>

              {sessionsLoading ? (
                <p className="m-0 text-xs" style={{ color: 'var(--muted)' }}>
                  Đang tải danh sách phiên...
                </p>
              ) : sessions.length === 0 ? (
                <p className="m-0 text-xs" style={{ color: 'var(--muted)' }}>
                  Không có phiên hoạt động nào khác.
                </p>
              ) : (
                <ul
                  className="m-0 list-none divide-y border-t p-0"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {sessions.map((sess) => (
                    <li
                      key={sess.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <div className="flex items-start gap-2.5">
                        <Monitor className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--muted)' }} />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium" style={{ color: 'var(--text)' }}>
                              {sess.userAgent.slice(0, 72) || 'Trình duyệt web'}
                            </span>
                            {sess.isCurrent && (
                              <span
                                className="rounded-sm border px-1.5 py-0.5 text-[10px] font-medium"
                                style={{
                                  borderColor: 'var(--ep-fact-bd)',
                                  backgroundColor: 'var(--ep-fact-bg)',
                                  color: 'var(--ep-fact-fg)',
                                }}
                              >
                                Phiên hiện tại
                              </span>
                            )}
                          </div>
                          <div className="font-catalog mt-0.5 text-[11px]" style={{ color: 'var(--muted)' }}>
                            IP: {sess.ipAddress} • Hoạt động gần nhất:{' '}
                            {new Date(sess.lastSeenAt).toLocaleString('vi-VN')}
                          </div>
                        </div>
                      </div>

                      {!sess.isCurrent && (
                        <button
                          type="button"
                          onClick={() => handleRevokeSession(sess.id)}
                          className="inline-flex cursor-pointer items-center gap-1 border px-2.5 py-1 text-xs"
                          style={{
                            borderColor: 'var(--border)',
                            color: 'var(--ep-deb-fg)',
                          }}
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Thu hồi</span>
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {sessionFeedback && (
                <p className="m-0 mt-3 text-xs" style={{ color: 'var(--ep-fact-fg)' }}>
                  {sessionFeedback}
                </p>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
};
