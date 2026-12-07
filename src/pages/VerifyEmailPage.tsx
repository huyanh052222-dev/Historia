import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, RefreshCw } from 'lucide-react';
import { ApiError, authApi } from '../services/api';

// Seconds to wait before auto-returning to the login page after a successful
// email verification.
const REDIRECT_SECONDS = 6;

// Deduplicate in-flight/settled verification per token so React 19 StrictMode
// double-mount fires POST /api/auth/verify-email strictly once while still
// delivering the settled result to the active mount.
const verificationRequestCache = new Map<
  string,
  Promise<{ verified: boolean; message: string }>
>();

function verifyTokenOnce(token: string) {
  const existing = verificationRequestCache.get(token);
  if (existing) return existing;
  const req = authApi.verifyEmail(token);
  verificationRequestCache.set(token, req);
  return req;
}

export const VerifyEmailPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token') ?? '';

  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>(() =>
    token ? 'verifying' : 'error'
  );
  const [message, setMessage] = useState<string>(() =>
    token
      ? 'Đang xác thực mã kích hoạt tài khoản...'
      : 'Thiếu mã xác thực trong đường dẫn. Vui lòng mở đúng liên kết từ email của bạn.'
  );
  const [resendEmail, setResendEmail] = useState('');
  const [resendResult, setResendResult] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [redirectIn, setRedirectIn] = useState(REDIRECT_SECONDS);
  const redirectedRef = useRef(false);

  const goLogin = React.useCallback(() => {
    if (redirectedRef.current) return;
    redirectedRef.current = true;
    navigate('/dang-nhap', { replace: true });
  }, [navigate]);

  // Once verified, count down and automatically return to the login page.
  useEffect(() => {
    if (status !== 'success') return;
    if (redirectIn <= 0) {
      goLogin();
      return;
    }
    const t = setTimeout(() => setRedirectIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [status, redirectIn, goLogin]);

  useEffect(() => {
    if (!token) return;

    let active = true;
    verifyTokenOnce(token)
      .then((res) => {
        if (!active) return;
        setStatus('success');
        setMessage(res.message || 'Xác thực email thành công. Bạn có thể đăng nhập ngay bây giờ.');
      })
      .catch((err) => {
        if (!active) return;
        setStatus('error');
        if (err instanceof ApiError) {
          setMessage(err.message);
        } else {
          setMessage('Không thể xác thực liên kết. Vui lòng thử lại hoặc yêu cầu gửi email mới.');
        }
      });

    return () => {
      active = false;
    };
  }, [token]);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resendEmail.trim()) return;
    setResending(true);
    setResendResult(null);
    try {
      const res = await authApi.resendVerification(resendEmail.trim());
      setResendResult(res.message);
    } catch (err) {
      setResendResult(err instanceof ApiError ? err.message : 'Không thể gửi lại email lúc này.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <div
        className="border p-6 sm:p-8"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
      >
        {status === 'verifying' && (
          <div className="flex flex-col items-center py-6 text-center">
            <Loader2 className="h-7 w-7 animate-spin" style={{ color: 'var(--accent)' }} />
            <h1 className="font-display mt-4 text-2xl font-medium" style={{ color: 'var(--text)' }}>
              Đang xác thực email
            </h1>
            <p className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {message}
            </p>
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5" style={{ color: 'var(--ep-fact-fg)' }}>
              <CheckCircle2 className="h-6 w-6 shrink-0" />
              <h1 className="font-display m-0 text-2xl font-medium" style={{ color: 'var(--text)' }}>
                Xác thực email thành công
              </h1>
            </div>
            <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {message}
            </p>
            <p
              className="m-0 text-xs"
              style={{ color: 'var(--ink-muted)' }}
              aria-live="polite"
            >
              Tự động chuyển về trang đăng nhập sau {redirectIn} giây…
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={goLogin}
                className="cursor-pointer px-5 py-2.5 text-sm font-medium text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Đăng nhập ngay
              </button>
              <Link
                to="/"
                className="text-xs no-underline hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                Về trang chủ
              </Link>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-5">
            <div className="flex items-center gap-2.5" style={{ color: 'var(--ep-deb-fg)' }}>
              <AlertCircle className="h-6 w-6 shrink-0" />
              <h1 className="font-display m-0 text-2xl font-medium" style={{ color: 'var(--text)' }}>
                Không thể xác thực liên kết
              </h1>
            </div>
            <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {message}
            </p>

            <form
              onSubmit={handleResend}
              className="space-y-3 border-t pt-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <label
                htmlFor="verify-resend-email"
                className="block text-xs font-medium"
                style={{ color: 'var(--text)' }}
              >
                Yêu cầu gửi lại email xác thực mới
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="verify-resend-email"
                  type="email"
                  required
                  value={resendEmail}
                  onChange={(e) => setResendEmail(e.target.value)}
                  placeholder="Nhập email đã đăng ký"
                  className="flex-1 border px-3 py-2 text-sm"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text)',
                  }}
                />
                <button
                  type="submit"
                  disabled={resending}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-white"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${resending ? 'animate-spin' : ''}`} />
                  <span>Gửi lại</span>
                </button>
              </div>
              {resendResult && (
                <p className="m-0 text-xs" style={{ color: 'var(--ep-fact-fg)' }}>
                  {resendResult}
                </p>
              )}
            </form>

            <div className="pt-1 text-xs">
              <Link
                to="/dang-nhap"
                className="font-medium no-underline hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                Quay lại trang Đăng nhập
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
