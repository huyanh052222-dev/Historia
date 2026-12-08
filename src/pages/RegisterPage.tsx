import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  RefreshCw,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ApiError, authApi, devApi } from '../services/api';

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

const REDIRECT_SECONDS = 6;
const OTP_LENGTH = 6;

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mm = Math.floor(safe / 60);
  const ss = safe % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

// Pulls the 6-digit code out of a Dev-Outbox message body so local testing can
// complete registration without SMTP. In production the outbox route is absent,
// devApi.getOutbox returns [], and no hint is shown.
function extractOtpFromTextBody(textBody: string | undefined): string | null {
  if (!textBody) return null;
  const match = textBody.match(/của bạn là:[\s\S]*?(\d{6})/);
  return match ? match[1] : null;
}

interface OtpInputProps {
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
  invalid?: boolean;
}

const OtpInput: React.FC<OtpInputProps> = ({ value, onChange, disabled, invalid }) => {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const chars = Array.from({ length: OTP_LENGTH }, (_, i) => value[i] ?? '');

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  const commit = (arr: string[]) => onChange(arr.join('').slice(0, OTP_LENGTH));

  const handleInput = (index: number, raw: string) => {
    const typed = raw.replace(/\D/g, '');
    if (!typed) return;
    const arr = chars.slice();
    if (typed.length > 1) {
      for (let k = 0; k < typed.length && index + k < OTP_LENGTH; k += 1) {
        arr[index + k] = typed[k];
      }
      commit(arr);
      refs.current[Math.min(index + typed.length, OTP_LENGTH - 1)]?.focus();
    } else {
      arr[index] = typed;
      commit(arr);
      if (index < OTP_LENGTH - 1) refs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const arr = chars.slice();
      if (arr[index]) {
        arr[index] = '';
        commit(arr);
      } else if (index > 0) {
        arr[index - 1] = '';
        commit(arr);
        refs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      refs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      e.preventDefault();
      refs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    const arr = Array.from({ length: OTP_LENGTH }, (_, i) => pasted[i] ?? '');
    commit(arr);
    refs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
  };

  return (
    <div className="flex justify-between gap-2" onPaste={handlePaste}>
      {chars.map((ch, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label={`Chữ số thứ ${i + 1}`}
          maxLength={1}
          disabled={disabled}
          value={ch}
          onChange={(e) => handleInput(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          className="h-14 w-full min-w-0 border text-center font-catalog text-2xl font-bold disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: invalid ? 'var(--ep-deb-fg)' : 'var(--border-strong)',
            color: 'var(--text)',
          }}
        />
      ))}
    </div>
  );
};

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const [debugCode, setDebugCode] = useState<string | null>(null);

  const [code, setCode] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [resendNotice, setResendNotice] = useState<string | null>(null);

  // Live timers (epoch ms) for the OTP validity window and the resend cooldown.
  const [codeExpiresAt, setCodeExpiresAt] = useState<number | null>(null);
  const [resendUntil, setResendUntil] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const [activated, setActivated] = useState(false);
  const [redirectIn, setRedirectIn] = useState(REDIRECT_SECONDS);
  const redirectedRef = useRef(false);

  const rules = useMemo(() => evaluatePasswordRules(password), [password]);
  const allRulesPassed = rules.every((r) => r.ok);
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const inStep2 = Boolean(registeredEmail) && !activated;

  const fetchDevCode = useCallback(async (mail: string) => {
    try {
      const messages = await devApi.getOutbox(mail);
      const verification =
        messages.find((m) => m.emailType === 'verification') ?? messages[0];
      const extracted = extractOtpFromTextBody(verification?.textBody);
      if (extracted) setDebugCode(extracted);
    } catch {
      // Outbox unavailable (e.g. production) — no hint shown.
    }
  }, []);

  const goLogin = useCallback(() => {
    if (redirectedRef.current) return;
    redirectedRef.current = true;
    navigate('/dang-nhap', { replace: true });
  }, [navigate]);

  // Tick the clock once per second while the user is on the code step.
  useEffect(() => {
    if (!inStep2) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [inStep2]);

  useEffect(() => {
    if (!activated) return;
    if (redirectIn <= 0) {
      goLogin();
      return;
    }
    const t = setTimeout(() => setRedirectIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [activated, redirectIn, goLogin]);

  const secondsLeft = codeExpiresAt != null ? Math.ceil((codeExpiresAt - now) / 1000) : null;
  const expired = secondsLeft != null && secondsLeft <= 0;
  const resendSecondsLeft = resendUntil != null ? Math.max(0, Math.ceil((resendUntil - now) / 1000)) : 0;
  const resendDisabled = resending || resendSecondsLeft > 0;

  const applySendTiming = (codeExpiresMinutes?: number, resendCooldownSeconds?: number) => {
    const nowMs = Date.now();
    setCodeExpiresAt(
      codeExpiresMinutes ? nowMs + codeExpiresMinutes * 60 * 1000 : nowMs + 5 * 60 * 1000
    );
    setResendUntil(nowMs + (resendCooldownSeconds ?? 60) * 1000);
    setNow(nowMs);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!allRulesPassed) {
      setErrorMsg('Mật khẩu chưa đáp ứng đủ 5 tiêu chuẩn bảo mật bên dưới.');
      return;
    }
    if (!passwordsMatch) {
      setErrorMsg('Mật khẩu xác nhận không trùng khớp.');
      return;
    }

    setSubmitting(true);
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const res = await register({
        username: username.trim(),
        email: normalizedEmail,
        password,
        displayName: displayName.trim() || undefined,
      });
      setRegisteredEmail(normalizedEmail);
      setDebugCode(res.debugVerificationCode ?? null);
      applySendTiming(res.codeExpiresMinutes, res.resendCooldownSeconds);
      setCode('');
      setVerifyError(null);
      setResendNotice(null);
      if (!res.debugVerificationCode) void fetchDevCode(normalizedEmail);
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Không thể kết nối máy chủ đăng ký.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registeredEmail) return;
    setVerifyError(null);
    if (code.length !== OTP_LENGTH || !/^\d{6}$/.test(code)) {
      setVerifyError('Vui lòng nhập đúng mã gồm 6 chữ số.');
      return;
    }
    if (expired) {
      setVerifyError('Mã xác thực đã hết hạn. Vui lòng gửi lại mã mới.');
      return;
    }
    setVerifying(true);
    try {
      await authApi.verifyEmailCode({ email: registeredEmail, code });
      setActivated(true);
      setRedirectIn(REDIRECT_SECONDS);
    } catch (err) {
      if (err instanceof ApiError) {
        setVerifyError(err.message);
        if (err.code === 'CODE_EXPIRED' || err.code === 'CODE_TOO_MANY_ATTEMPTS') {
          setCode('');
          setCodeExpiresAt(Date.now());
        }
      } else {
        setVerifyError('Không thể xác minh mã lúc này. Vui lòng thử lại.');
      }
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!registeredEmail || resendDisabled) return;
    setResending(true);
    setResendNotice(null);
    setVerifyError(null);
    try {
      const res = await authApi.resendVerification(registeredEmail);
      const remaining = res.cooldownSecondsRemaining ?? 0;
      if (remaining > 0) {
        setResendNotice(
          `Bạn vừa gửi mã quá sớm. Vui lòng đợi ${remaining} giây trước khi gửi lại.`
        );
        setResendUntil(Date.now() + remaining * 1000);
      } else {
        setResendNotice(res.message);
        applySendTiming(res.codeExpiresMinutes, res.resendCooldownSeconds);
        setDebugCode(res.debugVerificationCode ?? null);
        setCode('');
        if (!res.debugVerificationCode) void fetchDevCode(registeredEmail);
      }
      setNow(Date.now());
    } catch (err) {
      setResendNotice(err instanceof ApiError ? err.message : 'Không thể gửi lại mã lúc này.');
    } finally {
      setResending(false);
    }
  };

  const startOver = () => {
    setRegisteredEmail(null);
    setDebugCode(null);
    setCode('');
    setVerifyError(null);
    setResendNotice(null);
    setActivated(false);
    setCodeExpiresAt(null);
    setResendUntil(null);
    setPassword('');
    setConfirmPassword('');
  };

  // ---------- STEP 3: activated ----------
  if (activated) {
    return (
      <StepCard
        icon={<CheckCircle2 className="h-5 w-5" style={{ color: 'var(--ep-fact-fg)' }} />}
        title="Tài khoản đã được kích hoạt"
      >
        <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Email <strong className="font-catalog" style={{ color: 'var(--text)' }}>{registeredEmail}</strong> đã được xác thực
          thành công. Bạn có thể đăng nhập vào Thư viện.
        </p>
        <p className="m-0 mt-3 text-xs" style={{ color: 'var(--muted)' }}>
          Tự động chuyển về trang đăng nhập sau {redirectIn} giây…
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            to="/dang-nhap"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white no-underline"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            Đăng nhập ngay
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/" className="text-xs font-medium no-underline hover:underline" style={{ color: 'var(--muted)' }}>
            Về trang chủ
          </Link>
        </div>
      </StepCard>
    );
  }

  // ---------- STEP 2: enter code ----------
  if (registeredEmail) {
    return (
      <StepCard
        icon={<Mail className="h-5 w-5" style={{ color: 'var(--accent)' }} />}
        title="Nhập mã xác thực 6 chữ số"
      >
        <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Chúng tôi đã gửi một mã gồm 6 chữ số tới{' '}
          <strong className="font-catalog" style={{ color: 'var(--text)' }}>{registeredEmail}</strong>.
          Vui lòng nhập mã vào 6 ô dưới đây để hoàn tất đăng ký.
        </p>

        <div className="mt-3 flex items-center gap-1.5 text-xs" style={{ color: expired ? 'var(--ep-deb-fg)' : 'var(--muted)' }}>
          <Clock className="h-3.5 w-3.5" />
          {expired ? (
            <span className="font-semibold">Mã đã hết hạn. Vui lòng gửi lại mã mới.</span>
          ) : (
            <span>
              Mã còn hiệu lực <span className="font-catalog font-semibold">{formatCountdown(secondsLeft ?? 0)}</span>
            </span>
          )}
        </div>

        {debugCode && (
          <div
            className="mt-4 border px-3.5 py-3 text-xs"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
              color: 'var(--text)',
            }}
          >
            <div className="mb-1 font-semibold" style={{ color: 'var(--accent)' }}>
              Chế độ địa phương (Dev Outbox — chưa cấu hình SMTP)
            </div>
            <p className="m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Email chưa gửi ra ngoài, máy chủ hiển thị mã để bạn kiểm thử:
            </p>
            <div
              className="mt-2 font-catalog text-center text-2xl font-bold tracking-[0.4em]"
              style={{ color: 'var(--accent)' }}
            >
              {debugCode}
            </div>
          </div>
        )}

        <form onSubmit={handleVerify} className="mt-5 space-y-3">
          <label className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text)' }}>
            Mã xác thực
          </label>
          <OtpInput value={code} onChange={setCode} disabled={verifying} invalid={!!verifyError} />

          {verifyError && (
            <div
              role="alert"
              className="flex items-start gap-2 border px-3 py-2 text-xs leading-relaxed"
              style={{
                borderColor: 'var(--ep-deb-bd)',
                backgroundColor: 'var(--ep-deb-bg)',
                color: 'var(--ep-deb-fg)',
              }}
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{verifyError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={verifying || code.length !== OTP_LENGTH || expired}
            className="flex w-full cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {verifying ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
            <span>{verifying ? 'Đang xác minh…' : 'Xác minh & hoàn tất đăng ký'}</span>
          </button>
        </form>

        {resendNotice && (
          <p className="m-0 mt-3 text-xs" style={{ color: 'var(--ep-fact-fg)' }}>
            {resendNotice}
          </p>
        )}

        <div
          className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs"
          style={{ borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            onClick={handleResend}
            disabled={resendDisabled}
            className="inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-medium disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg)',
              color: 'var(--text)',
            }}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${resending ? 'animate-spin' : ''}`} />
            <span>
              {resending
                ? 'Đang gửi lại…'
                : resendSecondsLeft > 0
                  ? `Gửi lại sau ${resendSecondsLeft}s`
                  : 'Gửi lại mã'}
            </span>
          </button>

          <button
            type="button"
            onClick={startOver}
            className="cursor-pointer bg-transparent text-xs font-medium hover:underline"
            style={{ color: 'var(--muted)' }}
          >
            Dùng email khác
          </button>
        </div>
      </StepCard>
    );
  }

  // ---------- STEP 1: registration form ----------
  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6 sm:py-16">
      <div
        className="border p-6 sm:p-8"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
      >
        <div className="mb-6 border-b pb-5" style={{ borderColor: 'var(--border)' }}>
          <div className="mb-2 flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
            <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span className="font-catalog">Đăng ký — xác thực bằng mã 6 số qua email</span>
          </div>
          <h1
            className="font-display m-0 text-2xl font-medium sm:text-3xl"
            style={{ color: 'var(--text)' }}
          >
            Tạo tài khoản Thư viện
          </h1>
          <p className="m-0 mt-2 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Lưu trữ bền vững tiến độ đọc, hồ sơ nghiên cứu, ghi chú cá nhân và bộ giao diện đọc trên cơ sở dữ liệu.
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
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-username"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: 'var(--text)' }}
              >
                Tên đăng nhập *
              </label>
              <input
                id="reg-username"
                type="text"
                required
                minLength={3}
                maxLength={32}
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="vi_du_nha_su_hoc"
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
                htmlFor="reg-displayname"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: 'var(--text)' }}
              >
                Tên hiển thị (tùy chọn)
              </label>
              <input
                id="reg-displayname"
                type="text"
                maxLength={80}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Nguyễn Văn A"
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
              htmlFor="reg-email"
              className="mb-1.5 block text-xs font-medium"
              style={{ color: 'var(--text)' }}
            >
              Địa chỉ email *
            </label>
            <input
              id="reg-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="researcher@example.com"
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
              htmlFor="reg-password"
              className="mb-1.5 block text-xs font-medium"
              style={{ color: 'var(--text)' }}
            >
              Mật khẩu *
            </label>
            <input
              id="reg-password"
              type="password"
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border px-3 py-2 text-sm"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text)',
              }}
            />

            <ul
              className="m-0 mt-2.5 list-none space-y-1 border p-3 text-xs"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border)',
              }}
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
              htmlFor="reg-confirm"
              className="mb-1.5 block text-xs font-medium"
              style={{ color: 'var(--text)' }}
            >
              Xác nhận mật khẩu *
            </label>
            <input
              id="reg-confirm"
              type="password"
              required
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border px-3 py-2 text-sm"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor:
                  confirmPassword && !passwordsMatch ? 'var(--ep-deb-fg)' : 'var(--border-strong)',
                color: 'var(--text)',
              }}
            />
            {confirmPassword && !passwordsMatch && (
              <p className="m-0 mt-1 text-xs" style={{ color: 'var(--ep-deb-fg)' }}>
                Mật khẩu xác nhận chưa khớp.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting || !allRulesPassed || !passwordsMatch}
            className="flex w-full cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
            <span>{submitting ? 'Đang gửi mã xác thực…' : 'Đăng ký & gửi mã xác thực'}</span>
          </button>
        </form>

        <div
          className="mt-6 flex items-center justify-between border-t pt-4 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <span>Đã có tài khoản?</span>
          <Link
            to="/dang-nhap"
            className="font-medium no-underline hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            Đăng nhập ngay
          </Link>
        </div>
      </div>
    </div>
  );
};

const StepCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({
  icon,
  title,
  children,
}) => (
  <div className="mx-auto max-w-lg px-4 py-12 sm:px-6 sm:py-16">
    <div
      className="border p-6 sm:p-8"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
    >
      <div className="mb-4 flex items-center gap-2.5">
        {icon}
        <h1 className="font-display m-0 text-2xl font-medium" style={{ color: 'var(--text)' }}>
          {title}
        </h1>
      </div>
      {children}
    </div>
  </div>
);
