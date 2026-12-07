import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail } from 'lucide-react';
import { ApiError, authApi, devApi, type DevOutboxMessage } from '../services/api';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [responseMsg, setResponseMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [devResetMsg, setDevResetMsg] = useState<DevOutboxMessage | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setResponseMsg(null);
    setDevResetMsg(null);

    try {
      const normalized = email.trim().toLowerCase();
      const res = await authApi.forgotPassword(normalized);
      setResponseMsg(res.message);

      const msgs = await devApi.getOutbox(normalized);
      const resetMail = msgs.find((m) => m.emailType === 'password_reset');
      if (resetMail) setDevResetMsg(resetMail);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Không thể xử lý yêu cầu đặt lại mật khẩu lúc này.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6 sm:py-16">
      <div
        className="border p-6 sm:p-8"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
      >
        <div className="mb-5 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
          <div className="mb-2 flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
            <Mail className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span className="font-catalog">Khôi phục quyền truy cập</span>
          </div>
          <h1 className="font-display m-0 text-2xl font-medium sm:text-3xl" style={{ color: 'var(--text)' }}>
            Quên mật khẩu
          </h1>
          <p className="m-0 mt-2 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Nhập địa chỉ email tài khoản của bạn. Nếu tài khoản tồn tại, hệ thống sẽ gửi một liên kết đặt lại mật khẩu dùng một lần có thời hạn.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-4 border px-3.5 py-2.5 text-xs"
            style={{
              borderColor: 'var(--ep-deb-bd)',
              backgroundColor: 'var(--ep-deb-bg)',
              color: 'var(--ep-deb-fg)',
            }}
          >
            {errorMsg}
          </div>
        )}

        {responseMsg ? (
          <div className="space-y-4">
            <div
              className="flex items-start gap-2.5 border px-4 py-3 text-sm leading-relaxed"
              style={{
                borderColor: 'var(--ep-fact-bd)',
                backgroundColor: 'var(--ep-fact-bg)',
                color: 'var(--ep-fact-fg)',
              }}
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{responseMsg}</span>
            </div>

            {devResetMsg && devResetMsg.actionUrl && (
              <div
                className="space-y-2 border p-4 text-xs"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent-border)',
                }}
              >
                <div className="font-semibold" style={{ color: 'var(--accent)' }}>
                  Hộp thư phát triển cục bộ (Dev Outbox)
                </div>
                <a
                  href={devResetMsg.actionUrl}
                  className="inline-block px-3.5 py-2 font-medium text-white no-underline"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  Mở liên kết đặt lại mật khẩu
                </a>
              </div>
            )}

            <Link
              to="/dang-nhap"
              className="inline-block text-xs font-medium no-underline hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              Quay về trang Đăng nhập
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="forgot-email"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: 'var(--text)' }}
              >
                Địa chỉ email
              </label>
              <input
                id="forgot-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="researcher@example.com"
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
              className="w-full cursor-pointer px-4 py-2.5 text-sm font-medium text-white disabled:opacity-55"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {submitting ? 'Đang gửi yêu cầu...' : 'Gửi liên kết đặt lại mật khẩu'}
            </button>

            <div className="pt-2 text-center text-xs">
              <Link
                to="/dang-nhap"
                className="no-underline hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                Quay lại Đăng nhập
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
