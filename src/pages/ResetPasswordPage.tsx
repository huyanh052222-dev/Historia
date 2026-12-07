import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, Check, CheckCircle2, KeyRound } from 'lucide-react';
import { ApiError, authApi } from '../services/api';

function evaluatePasswordRules(password: string) {
  return [
    { key: 'length', label: 'Tối thiểu 10 ký tự', ok: password.length >= 10 },
    { key: 'upper', label: 'Có ít nhất 1 chữ hoa (A–Z)', ok: /[A-Z]/.test(password) },
    { key: 'lower', label: 'Có ít nhất 1 chữ thường (a–z)', ok: /[a-z]/.test(password) },
    { key: 'digit', label: 'Có ít nhất 1 chữ số (0–9)', ok: /[0-9]/.test(password) },
    {
      key: 'special',
      label: 'Có ít nhất 1 ký tự đặc biệt (!@#$%^&*...)',
      ok: /[^A-Za-z0-9]/.test(password),
    },
  ];
}

export const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') ?? '';

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const rules = useMemo(() => evaluatePasswordRules(newPassword), [newPassword]);
  const allRulesPassed = rules.every((r) => r.ok);
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      setErrorMsg('Thiếu mã đặt lại mật khẩu trong đường dẫn.');
      return;
    }
    if (!allRulesPassed || !passwordsMatch) {
      setErrorMsg('Vui lòng nhập mật khẩu mới đáp ứng đủ tiêu chuẩn và trùng khớp.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await authApi.resetPassword({ token, newPassword });
      setSuccessMsg(res.message || 'Đặt lại mật khẩu thành công. Mọi phiên cũ đã được thu hồi.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Không thể đặt lại mật khẩu.');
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
            <KeyRound className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span className="font-catalog">Thiết lập mật khẩu mới</span>
          </div>
          <h1 className="font-display m-0 text-2xl font-medium sm:text-3xl" style={{ color: 'var(--text)' }}>
            Đặt lại mật khẩu
          </h1>
        </div>

        {!token && !successMsg && (
          <div
            className="mb-4 flex items-start gap-2 border px-3.5 py-3 text-xs"
            style={{
              borderColor: 'var(--ep-deb-bd)',
              backgroundColor: 'var(--ep-deb-bg)',
              color: 'var(--ep-deb-fg)',
            }}
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Liên kết đặt lại mật khẩu không hợp lệ hoặc thiếu mã token.</span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2 border px-3.5 py-3 text-xs"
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

        {successMsg ? (
          <div className="space-y-4">
            <div
              className="flex items-start gap-2.5 border px-4 py-3 text-sm"
              style={{
                borderColor: 'var(--ep-fact-bd)',
                backgroundColor: 'var(--ep-fact-bg)',
                color: 'var(--ep-fact-fg)',
              }}
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
            <Link
              to="/dang-nhap"
              className="inline-block px-5 py-2.5 text-sm font-medium text-white no-underline"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              Đăng nhập với mật khẩu mới
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="reset-password"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: 'var(--text)' }}
              >
                Mật khẩu mới
              </label>
              <input
                id="reset-password"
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
              <ul
                className="m-0 mt-2.5 list-none space-y-1 border p-3 text-xs"
                style={{ backgroundColor: 'var(--surface-elevated)', borderColor: 'var(--border)' }}
              >
                {rules.map((r) => (
                  <li
                    key={r.key}
                    className="flex items-center gap-2"
                    style={{ color: r.ok ? 'var(--ep-fact-fg)' : 'var(--muted)' }}
                  >
                    <Check className={`h-3.5 w-3.5 shrink-0 ${r.ok ? 'opacity-100' : 'opacity-30'}`} />
                    <span>{r.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <label
                htmlFor="reset-confirm"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: 'var(--text)' }}
              >
                Xác nhận mật khẩu mới
              </label>
              <input
                id="reset-confirm"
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

            <button
              type="submit"
              disabled={submitting || !token || !allRulesPassed || !passwordsMatch}
              className="w-full cursor-pointer px-4 py-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {submitting ? 'Đang cập nhật...' : 'Cập nhật mật khẩu mới'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
