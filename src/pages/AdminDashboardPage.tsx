import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Shield,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  adminApi,
  ApiError,
  type AdminMember,
  type MemberListParams,
} from '../services/api';

type VerifiedFilter = 'all' | 'verified' | 'unverified';
type RoleFilter = 'all' | 'member' | 'admin';

interface FormState {
  username: string;
  email: string;
  displayName: string;
  role: 'member' | 'admin';
  emailVerified: boolean;
  password: string;
}

const EMPTY_FORM: FormState = {
  username: '',
  email: '',
  displayName: '',
  role: 'member',
  emailVerified: true,
  password: '',
};

export const AdminDashboardPage: React.FC = () => {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [members, setMembers] = useState<AdminMember[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [verifiedFilter, setVerifiedFilter] = useState<VerifiedFilter>('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminMember | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<AdminMember | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 350);
    return () => clearTimeout(t);
  }, [query]);

  const load = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    setListError(null);
    const params: MemberListParams = {
      page,
      pageSize,
      verified: verifiedFilter,
    };
    if (debouncedQuery) params.q = debouncedQuery;
    if (roleFilter !== 'all') params.role = roleFilter;
    try {
      const res = await adminApi.listMembers(params);
      setMembers(res.members);
      setTotal(res.pagination.total);
    } catch (err) {
      setListError(err instanceof ApiError ? err.message : 'Không tải được danh sách thành viên.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin, page, pageSize, verifiedFilter, debouncedQuery, roleFilter]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, roleFilter, verifiedFilter]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const stats = useMemo(() => {
    const admins = members.filter((m) => m.role === 'admin').length;
    const verified = members.filter((m) => m.emailVerified).length;
    return { admins, verified, unverified: members.length - verified };
  }, [members]);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (m: AdminMember) => {
    setEditing(m);
    setForm({
      username: m.username,
      email: m.email,
      displayName: m.displayName,
      role: m.role,
      emailVerified: m.emailVerified,
      password: '',
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSaving(true);
    try {
      if (editing) {
        const payload: Parameters<typeof adminApi.updateMember>[1] = {
          username: form.username,
          email: form.email,
          displayName: form.displayName || form.username,
          role: form.role,
          emailVerified: form.emailVerified,
        };
        if (form.password) payload.password = form.password;
        await adminApi.updateMember(editing.id, payload);
        setNotice(`Đã cập nhật thành viên “${form.username}”.`);
      } else {
        if (!form.password) throw new Error('Mật khẩu là bắt buộc khi tạo thành viên mới.');
        await adminApi.createMember({
          username: form.username,
          email: form.email,
          password: form.password,
          role: form.role,
          emailVerified: form.emailVerified,
          displayName: form.displayName || form.username,
        });
        setNotice(`Đã tạo thành viên “${form.username}”.`);
      }
      setModalOpen(false);
      await load();
    } catch (err) {
      setFormError(
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : 'Không thể lưu thành viên.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminApi.deleteMember(deleteTarget.id);
      setNotice(`Đã xóa thành viên “${deleteTarget.username}”.`);
      setDeleteTarget(null);
      await load();
    } catch (err) {
      setListError(err instanceof ApiError ? err.message : 'Không thể xóa thành viên.');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const toggleRole = async (m: AdminMember) => {
    const next = m.role === 'admin' ? 'member' : 'admin';
    try {
      await adminApi.updateMember(m.id, { role: next });
      setNotice(`Đã đổi quyền của “${m.username}” thành ${next === 'admin' ? 'Quản trị' : 'Thành viên'}.`);
      await load();
    } catch (err) {
      setListError(err instanceof ApiError ? err.message : 'Không thể đổi quyền.');
    }
  };

  if (authLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <Loader2 className="h-6 w-6 animate-spin" style={{ color: 'var(--accent)' }} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Shell>
        <Notice tone="warn">Bạn cần đăng nhập bằng tài khoản quản trị để truy cập trang này.</Notice>
        <div className="mt-4">
          <Link to="/dang-nhap" className={btnPrimary}>Đăng nhập</Link>
        </div>
      </Shell>
    );
  }

  if (!isAdmin) {
    return (
      <Shell>
        <Notice tone="warn">
          Tài khoản của bạn không có quyền quản trị. Trang này chỉ dành cho quản trị viên.
        </Notice>
        <div className="mt-4">
          <Link to="/" className={btnPrimary}>Về trang chủ</Link>
        </div>
      </Shell>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <div className="mb-2 flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
          <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
          <span className="font-catalog">Bảng điều khiển Quản trị viên</span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display m-0 text-3xl font-medium" style={{ color: 'var(--text)' }}>
            Quản lý thành viên
          </h1>
          <button type="button" onClick={openCreate} className={btnPrimary}>
            <Plus className="h-4 w-4" />
            <span>Thêm thành viên</span>
          </button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <Stat label="Tổng thành viên" value={total} />
          <Stat label="Quản trị (trang này)" value={stats.admins} />
          <Stat label="Đã xác thực" value={stats.verified} />
          <Stat label="Chưa xác thực" value={stats.unverified} />
        </div>
      </header>

      {notice && (
        <div className="mt-5">
          <Notice tone="ok">{notice}</Notice>
        </div>
      )}

      {/* Toolbar */}
      <section className="mt-6 grid gap-3 border p-4 sm:grid-cols-12" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="relative sm:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên đăng nhập hoặc email…"
            className="w-full border py-2 pl-9 pr-3 text-sm"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as RoleFilter)}
          className="border px-3 py-2 text-sm sm:col-span-3"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          <option value="all">Mọi quyền</option>
          <option value="admin">Quản trị viên</option>
          <option value="member">Thành viên</option>
        </select>
        <select
          value={verifiedFilter}
          onChange={(e) => setVerifiedFilter(e.target.value as VerifiedFilter)}
          className="border px-3 py-2 text-sm sm:col-span-3"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          <option value="all">Mọi trạng thái email</option>
          <option value="verified">Đã xác thực</option>
          <option value="unverified">Chưa xác thực</option>
        </select>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 border px-3 py-2 text-sm sm:col-span-1"
          style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
          aria-label="Làm mới"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </section>

      {listError && (
        <div className="mt-4">
          <Notice tone="error">{listError}</Notice>
        </div>
      )}

      {/* Table */}
      <section className="mt-6 overflow-x-auto border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left" style={{ backgroundColor: 'var(--surface-elevated)', color: 'var(--muted)' }}>
              <Th>Thành viên</Th>
              <Th>Email</Th>
              <Th>Quyền</Th>
              <Th>Email</Th>
              <Th>Ngày tạo</Th>
              <Th>Đăng nhập cuối</Th>
              <Th className="text-right">Thao tác</Th>
            </tr>
          </thead>
          <tbody>
            {members.length === 0 && !loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center" style={{ color: 'var(--muted)' }}>
                  <Users className="mx-auto mb-2 h-6 w-6" />
                  Không có thành viên nào khớp bộ lọc.
                </td>
              </tr>
            ) : (
              members.map((m) => {
                const isSelf = m.id === user!.id;
                return (
                  <tr key={m.id} className="border-t" style={{ borderColor: 'var(--border)' }}>
                    <Td>
                      <div className="font-medium" style={{ color: 'var(--text)' }}>
                        {m.displayName || m.username}
                        {isSelf && <span className="ml-2 text-xs" style={{ color: 'var(--muted)' }}>(bạn)</span>}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--muted)' }}>@{m.username}</div>
                    </Td>
                    <Td style={{ color: 'var(--ink-secondary)' }}>{m.email}</Td>
                    <Td>
                      <button
                        type="button"
                        onClick={() => void toggleRole(m)}
                        disabled={isSelf}
                        className="inline-flex cursor-pointer items-center gap-1 border px-2 py-1 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-50"
                        style={
                          m.role === 'admin'
                            ? { borderColor: 'var(--accent)', color: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }
                            : { borderColor: 'var(--border)', color: 'var(--muted)' }
                        }
                        title={isSelf ? 'Không thể tự đổi quyền' : 'Đổi quyền'}
                      >
                        {m.role === 'admin' ? <ShieldCheck className="h-3.5 w-3.5" /> : <Shield className="h-3.5 w-3.5" />}
                        {m.role === 'admin' ? 'Quản trị' : 'Thành viên'}
                      </button>
                    </Td>
                    <Td>
                      {m.emailVerified ? (
                        <span className="inline-flex items-center gap-1 text-xs" style={{ color: 'var(--ep-fact-fg)' }}>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Đã xác thực
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs" style={{ color: 'var(--ep-deb-fg)' }}>
                          <AlertCircle className="h-3.5 w-3.5" /> Chưa xác thực
                        </span>
                      )}
                    </Td>
                    <Td style={{ color: 'var(--muted)' }}>{formatDate(m.createdAt)}</Td>
                    <Td style={{ color: 'var(--muted)' }}>{m.lastLoginAt ? formatDate(m.lastLoginAt) : '—'}</Td>
                    <Td className="text-right">
                      <div className="inline-flex gap-1.5">
                        <IconButton onClick={() => openEdit(m)} label="Sửa">
                          <Pencil className="h-3.5 w-3.5" />
                        </IconButton>
                        <IconButton onClick={() => setDeleteTarget(m)} label="Xóa" danger disabled={isSelf} title={isSelf ? 'Không thể xóa chính mình' : undefined}>
                          <Trash2 className="h-3.5 w-3.5" />
                        </IconButton>
                      </div>
                    </Td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </section>

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between text-xs" style={{ color: 'var(--muted)' }}>
        <span>Trang {page} / {totalPages} · {total} thành viên</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1 || loading} className={btnGhost}>Trước</button>
          <button type="button" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page >= totalPages || loading} className={btnGhost}>Sau</button>
        </div>
      </div>

      {/* Create / Edit modal */}
      {modalOpen && (
        <Overlay onClose={() => setModalOpen(false)}>
          <h2 className="font-display m-0 text-xl" style={{ color: 'var(--text)' }}>
            {editing ? 'Chỉnh sửa thành viên' : 'Thêm thành viên mới'}
          </h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <Field label="Tên đăng nhập">
              <input required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Email">
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Tên hiển thị">
              <input value={form.displayName} onChange={(e) => setForm({ ...form, displayName: e.target.value })} className={inputCls} placeholder={form.username} />
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Quyền">
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as 'member' | 'admin' })} className={inputCls}>
                  <option value="member">Thành viên</option>
                  <option value="admin">Quản trị viên</option>
                </select>
              </Field>
              <Field label="Xác thực email">
                <label className="flex items-center gap-2 text-sm" style={{ color: 'var(--text)' }}>
                  <input type="checkbox" checked={form.emailVerified} onChange={(e) => setForm({ ...form, emailVerified: e.target.checked })} />
                  Đã xác thực
                </label>
              </Field>
            </div>
            <Field label={editing ? 'Đặt lại mật khẩu (để trống nếu không đổi)' : 'Mật khẩu (tối thiểu 8 ký tự)'}>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className={inputCls}
                autoComplete="new-password"
                required={!editing}
              />
            </Field>
            {formError && <Notice tone="error">{formError}</Notice>}
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className={btnGhost}>Hủy</button>
              <button type="submit" disabled={saving} className={btnPrimary}>
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                {editing ? 'Lưu thay đổi' : 'Tạo thành viên'}
              </button>
            </div>
          </form>
        </Overlay>
      )}

      {/* Delete confirm */}
      {deleteTarget && (
        <Overlay onClose={() => setDeleteTarget(null)}>
          <h2 className="font-display m-0 text-xl" style={{ color: 'var(--text)' }}>Xóa thành viên?</h2>
          <p className="mt-3 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Hành động này không thể hoàn tác. Mọi dữ liệu (ghi chú, tiến độ đọc, phiên) của
            <strong style={{ color: 'var(--text)' }}> “{deleteTarget.username}” </strong>
            sẽ bị xóa vĩnh viễn.
          </p>
          {listError && <div className="mt-3"><Notice tone="error">{listError}</Notice></div>}
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" onClick={() => setDeleteTarget(null)} className={btnGhost}>Hủy</button>
            <button type="button" onClick={() => void handleDelete()} disabled={deleting} className={btnDanger}>
              {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
              Xóa vĩnh viễn
            </button>
          </div>
        </Overlay>
      )}
    </div>
  );
};

/* ---------- small presentational helpers ---------- */

const btnPrimary =
  'inline-flex cursor-pointer items-center justify-center gap-1.5 bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-50';
const btnGhost =
  'inline-flex cursor-pointer items-center justify-center gap-1.5 border px-3 py-1.5 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-40';
const btnDanger =
  'inline-flex cursor-pointer items-center justify-center gap-1.5 bg-[var(--ep-deb-fg)] px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50';
const inputCls =
  'w-full border px-3 py-2 text-sm';

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <div className="border p-8 text-center" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}>
        {children}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <span className="border px-3 py-1.5" style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
      <strong style={{ color: 'var(--text)' }}>{value}</strong> · {label}
    </span>
  );
}

function Th({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <th className={`px-4 py-2.5 font-catalog text-xs font-semibold ${className}`}>{children}</th>;
}

function Td({ children, className = '', style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return <td className={`px-4 py-3 align-middle ${className}`} style={style}>{children}</td>;
}

function IconButton({
  children,
  onClick,
  label,
  danger,
  disabled,
  title,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  danger?: boolean;
  disabled?: boolean;
  title?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={title ?? label}
      disabled={disabled}
      className="inline-flex cursor-pointer items-center justify-center border p-1.5 disabled:cursor-not-allowed disabled:opacity-40"
      style={{
        borderColor: danger ? 'var(--ep-deb-bd)' : 'var(--border)',
        color: danger ? 'var(--ep-deb-fg)' : 'var(--ink-secondary)',
      }}
    >
      {children}
    </button>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium" style={{ color: 'var(--text)' }}>{label}</span>
      {children}
    </label>
  );
}

function Notice({ tone, children }: { tone: 'ok' | 'warn' | 'error'; children: React.ReactNode }) {
  const map = {
    ok: { fg: 'var(--ep-fact-fg)', bg: 'var(--ep-fact-bg)', bd: 'var(--ep-fact-bd)' },
    warn: { fg: 'var(--ep-deb-fg)', bg: 'var(--ep-deb-bg)', bd: 'var(--ep-deb-bd)' },
    error: { fg: 'var(--ep-deb-fg)', bg: 'var(--ep-deb-bg)', bd: 'var(--ep-deb-bd)' },
  }[tone];
  return (
    <div className="flex items-start gap-2 border px-3 py-2 text-xs leading-relaxed" style={{ color: map.fg, backgroundColor: map.bg, borderColor: map.bd }}>
      {tone === 'ok' ? <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" /> : <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
      <span>{children}</span>
    </div>
  );
}

function Overlay({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg border p-6"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)', maxHeight: '90vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute right-3 top-3 cursor-pointer border p-1"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('vi-VN', { year: 'numeric', month: '2-digit', day: '2-digit' });
}
