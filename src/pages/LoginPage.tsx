import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, BookOpen, CheckCircle2, KeyRound, Mail, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ApiError, authApi, devApi, type DevOutboxMessage } from '../services/api';

export const LoginPage: React.FC = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as { from?: string } | null)?.from || '/ho-so';

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [needsVerification, setNeedsVerification] = useState(false);

  // Resend verification state
  const [resendEmail, setResendEmail] = useState('');
  const [resending, setResending] = useState(false);
  const [resendMsg, setResendMsg] = useState<string | null>(null);
  const [devOutbox, setDevOutbox] = useState<DevOutboxMessage[]>([]);

  if (isAuthenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-medium" style={{ color: 'var(--text)' }}>
          Bạn đã đăng nhập
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Phiên làm việc của bạn đang hoạt động. Bạn có thể mở Hồ sơ nhà nghiên cứu hoặc tiếp tục đọc.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/ho-so"
            className="px-4 py-2 text-xs font-medium text-white no-underline"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            Mở Hồ sơ cá nhân
          </Link>
          <Link
            to="/tri-thuc"
            className="border px-4 py-2 text-xs font-medium no-underline"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
          >
            Tri thức đã khám phá
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setResendMsg(null);
    setNeedsVerification(false);
    setSubmitting(true);

    try {
      await login(identifier.trim(), password);
      navigate(fromPath, { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
        if (err.code === 'EMAIL_NOT_VERIFIED') {
          setNeedsVerification(true);
          if (identifier.includes('@')) {
            setResendEmail(identifier.trim());
          }
        }
      } else {
        setErrorMsg('Không thể kết nối tới máy chủ xác thực.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    const targetEmail = (resendEmail || identifier).trim();
    if (!targetEmail || !targetEmail.includes('@')) {
      setResendMsg('Vui lòng nhập địa chỉ email đã đăng ký để nhận lại liên kết xác thực.');
      return;
    }
    setResending(true);
    setResendMsg(null);
    try {
      const res = await authApi.resendVerification(targetEmail);
      setResendMsg(res.message);
      const msgs = await devApi.getOutbox(targetEmail);
      setDevOutbox(msgs.filter((m) => m.emailType === 'verification'));
    } catch (err) {
      setResendMsg(
        err instanceof ApiError ? err.message : 'Không thể gửi lại email xác thực lúc này.'
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6 sm:py-16">
      <div
        className="border p-6 sm:p-8"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
      >
        <div className="mb-6 border-b pb-5" style={{ borderColor: 'var(--border)' }}>
          <div className="mb-2 flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
            <BookOpen className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span className="font-catalog">Tài khoản Nhà nghiên cứu</span>
          </div>
          <h1
            className="font-display m-0 text-2xl font-medium sm:text-3xl"
            style={{ color: 'var(--text)' }}
          >
            Đăng nhập Thư viện
          </h1>
          <p className="m-0 mt-2 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Đồng bộ tiến độ đọc, bản đồ tri thức lịch sử, ghi chú cá nhân và thiết lập giao diện qua phiên đăng nhập an toàn (HttpOnly Cookie).
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-2.5 border px-3.5 py-3 text-xs leading-relaxed"
            style={{
              borderColor: 'var(--ep-deb-bd)',
              backgroundColor: 'var(--ep-deb-bg)',
              color: 'var(--ep-deb-fg)',
            }}
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="login-identifier"
              className="mb-1.5 block text-xs font-medium"
              style={{ color: 'var(--text)' }}
            >
              Email hoặc Tên đăng nhập
            </label>
            <input
              id="login-identifier"
              type="text"
              required
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="nguoi.doc@example.com hoặc tendangnhap"
              className="w-full border px-3 py-2.5 text-sm"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text)',
              }}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="text-xs font-medium"
                style={{ color: 'var(--text)' }}
              >
                Mật khẩu
              </label>
              <Link
                to="/quen-mat-khau"
                className="text-xs no-underline hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                Quên mật khẩu?
              </Link>
            </div>
            <input
              id="login-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border px-3 py-2.5 text-sm"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text)',
              }}
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white transition-opacity disabled:opacity-55"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <KeyRound className="h-4 w-4" />
            <span>{submitting ? 'Đang xác thực...' : 'Đăng nhập'}</span>
          </button>
        </form>

        {/* Resend Verification Panel (shown when unverified or on user click) */}
        {needsVerification && (
          <div
            className="mt-5 space-y-3 border p-4 text-xs"
            style={{
              backgroundColor: 'var(--surface-elevated)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--text)' }}>
              <Mail className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              <span>Chưa nhận được email xác thực?</span>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                value={resendEmail}
                onChange={(e) => setResendEmail(e.target.value)}
                placeholder="Nhập email đã đăng ký"
                className="flex-1 border px-2.5 py-2 text-xs"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              />
              <button
                type="button"
                onClick={handleResendVerification}
                disabled={resending}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 border px-3 py-2 text-xs font-medium"
                style={{
                  borderColor: 'var(--accent)',
                  color: 'var(--accent)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <RefreshCw className={`h-3.5 w-3.5 ${resending ? 'animate-spin' : ''}`} />
                <span>Gửi lại email xác thực</span>
              </button>
            </div>
            {resendMsg && (
              <p className="m-0 flex items-start gap-1.5" style={{ color: 'var(--ep-fact-fg)' }}>
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{resendMsg}</span>
              </p>
            )}
            {devOutbox.length > 0 && devOutbox[0].actionUrl && (
              <div
                className="border-t pt-2.5 text-xs"
                style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
              >
                <div>Hộp thư phát triển cục bộ (Dev Outbox):</div>
                <a
                  href={devOutbox[0].actionUrl}
                  className="mt-1 inline-block break-all font-medium underline"
                  style={{ color: 'var(--accent)' }}
                >
                  Mở liên kết xác thực email vừa gửi
                </a>
              </div>
            )}
          </div>
        )}

        <div
          className="mt-6 flex items-center justify-between border-t pt-4 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <span>Chưa có tài khoản nghiên cứu?</span>
          <Link
            to="/dang-ky"
            className="font-medium no-underline hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            Tạo tài khoản mới
          </Link>
        </div>
      </div>
    </div>
  );
};
