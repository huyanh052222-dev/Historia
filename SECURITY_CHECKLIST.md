# Security Verification Report & Pre-Production Checklist — Vietnam History Library

> **Scope & Honesty Statement**: This document summarizes the automated security & integration test coverage, code audit findings (including issues discovered and remediated during testing), and remaining pre-production hardening tasks for the **Vietnam History Library** backend (`/server`). Passing an automated test suite reduces known risks within tested flows, **not** a guarantee of complete or "100%" security. Independent security review, infrastructure hardening, and ongoing dependency maintenance remain required before public production launch.

---

## 1. Automated Security & Integration Test Results

Executed via `npm run test:security` (`vitest run` + `supertest` against isolated in-memory and file-backed SQLite instances via `createApp()`):

- **Status**: **5 test files passed, 20 / 20 test cases passed** (0 skipped, 0 weakened assertions).
- **Test Files**:
  1. `server/tests/01-auth-registration-verification.test.ts` (6 tests)
  2. `server/tests/02-auth-bruteforce-sessions-reset.test.ts` (6 tests)
  3. `server/tests/03-access-control-idor-csrf.test.ts` (4 tests)
  4. `server/tests/04-injection-xss-uploads.test.ts` (3 tests)
  5. `server/tests/05-persistence-sync-integration.test.ts` (1 full-lifecycle persistence & DB-restart integration test)

### Coverage Matrix (Section 6.7 Requirements)

| # | Security / Functional Requirement | Verified Controls | Result |
|---|-----------------------------------|-------------------|--------|
| 1 | **Registration & Password Policy** | Rejects weak passwords (<10 chars, missing upper/lower/digit/special), invalid emails, invalid usernames, and case-insensitive duplicate usernames/emails (`409`). Verifies DB stores Argon2id (`$argon2id$`) hashes (never plaintext) and `email_verified = 0`. | PASS |
| 2 | **Email Verification Security** | Verifies `email_verification_tokens` stores only SHA-256 `token_hash` (never raw token), valid token activates account, reused token fails (`400 TOKEN_USED`), expired token fails (`400 TOKEN_EXPIRED`), forged token fails (`400 INVALID_TOKEN`), resend rate limiting enforces `429 RATE_LIMITED` uniformly without account enumeration, and production mode disables `/api/dev/outbox` (`404`) and redacts raw tokens in `email_outbox_logs`. | PASS |
| 3 | **Authentication, Brute-Force & Session Revocation** | Unverified email cannot log in (`403 EMAIL_NOT_VERIFIED` only after valid password; wrong password gives identical `401 INVALID_CREDENTIALS` to unknown account). Repeated failed logins trigger account lockout (`429 ACCOUNT_LOCKED`, blocking even correct password while locked). `express-rate-limit` triggers `429 RATE_LIMITED`. Session cookie is `HttpOnly` + `SameSite=Lax`, DB stores only `session_token_hash`, logout revokes session in DB so replayed cookies fail (`401`). Session listing, targeted revocation, `logout-all`, `change-password` (revoking other sessions), and single-use expiring `forgot-password` / `reset-password` (revoking all sessions) all verified. | PASS |
| 4 | **Broken Access Control / IDOR Isolation** | Verified User B cannot read, update, or delete User A's notes, bookmarks, favorites, reading progress, discovered entities, sessions, or profile — even when forging `user_id` / `userId` / `id` in query strings or JSON bodies. | PASS |
| 5 | **Unauthorized API Access** | Verified all 25 private endpoints across `/api/users/*`, `/api/auth/*` (authenticated routes), `/api/knowledge/*`, `/api/reading/*`, and `/api/notes/*` return `401 UNAUTHORIZED` without a valid session cookie. | PASS |
| 6 | **CSRF Protection & Security Headers** | Verified cookie-authenticated `POST`, `PATCH`, and `DELETE` requests without `X-CSRF-Token` or with mismatched token return `403 CSRF_INVALID`, while matching `vhl_csrf` succeeds. Verified Helmet headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options`, no `X-Powered-By`) and strict CORS origin allowlist (`403 CORS_FORBIDDEN` for untrusted origins). | PASS |
| 7 | **SQL Injection, XSS & Input Validation** | Verified SQLi payloads (`' OR 1=1 --`, `'; DROP TABLE users; --`, `UNION SELECT`) across login, notes, timeline, and source search do not bypass auth, leak data, or corrupt tables (all queries parameterized). Pure script payloads (`<script>alert(1)</script>`) are rejected (`400`) in notes/displayName; mixed HTML/JS/event-handler payloads are stripped cleanly. Oversized JSON (>100kb -> `413`), oversized notes (>5000 chars -> `400`), and malformed JSON (`400 INVALID_JSON`, zero stack trace) verified. | PASS |
| 8 | **File Upload Validation** | Valid tiny PNG uploaded as `../../evil.png` is stored safely under a random UUID filename inside `uploads/avatars/` (no path traversal) and served with `X-Content-Type-Options: nosniff` and `Content-Security-Policy: default-src 'none'`. Valid JPEG/WebP accepted. Spoofed `.png` containing HTML or plain text, SVG payloads (even with `image/png` MIME), and >2MB files are rejected (`400 INVALID_IMAGE_FILE` / `413 FILE_TOO_LARGE`). | PASS |
| 9 | **Persistence & Sync Integration** | Verified profile, preset & uploaded avatar, historical background, all 6 themes (3 palettes × Light/Dark), reading progress, bookmarks, favorites, notes, discovered entities, statistics, timeline, and DB-backed source links persist identically across logout, full server/DB restart (file-backed SQLite), and fresh re-login. | PASS |

---

## 2. Security Issues Found & Remediated During Testing

Two real security issues were uncovered by the initial test run and code audit, reported to `@backend-dev`, fixed, and confirmed passing on re-run:

1. **Account Enumeration Oracle on `POST /api/auth/resend-verification` (Fixed)**
   - **Finding**: Registration inserts 1 verification token row, and the per-user DB hourly check (`COUNT(*) >= 3`) returned `429 RATE_LIMITED` on the 3rd resend request for an existing unverified email, whereas a non-existent or verified email returned `200 OK` on request #3 and `429` on request #4.
   - **Remediation**: `POST /api/auth/resend-verification` now relies uniformly on `resendRateLimiter` (`IP:email`) for `429` responses; if the internal per-user DB cap is exceeded (e.g., across rotated IPs), sending is silently suppressed while returning the identical `200` non-enumerating response.
2. **Raw Verification / Reset Tokens Logged in `email_outbox_logs` in Production Mode (Fixed)**
   - **Finding**: `emailService.ts` previously persisted full `action_url`, `text_body`, and `html_body` (containing raw `?token=<64-hex>`) to `email_outbox_logs` even when `NODE_ENV=production`.
   - **Remediation**: When `NODE_ENV=production`, `emailService.ts` redacts `?token=...` to `?token=[REDACTED]` in logged bodies and stores `action_url = null`, preserving clickable dev outbox links only in non-production environments.

---

## 3. Known Limitations & Pre-Production Hardening Checklist

The items below are **not yet enabled or require operational configuration** prior to exposing this application on the public internet:

### Infrastructure & Transport
- [ ] **HTTPS / TLS Termination**: Deploy behind a TLS-terminating reverse proxy (Nginx/Caddy/Cloudflare) with HSTS enabled so `Secure` cookies (`NODE_ENV=production`) and credentials are never sent over plaintext HTTP.
- [ ] **Reverse Proxy `trust proxy` Tuning**: `app.set('trust proxy', 1)` assumes exactly one trusted proxy hop. Verify this matches your deployment topology so `X-Forwarded-For` cannot be spoofed to bypass IP rate limits.
- [ ] **PostgreSQL in Production**: Run with managed PostgreSQL (`DATABASE_URL=postgresql://...`) with SSL (`sslmode=require`), automated encrypted backups, and least-privilege DB credentials instead of local SQLite.
- [ ] **Distributed Rate-Limit Store**: `express-rate-limit` currently uses an in-memory store (per process). For multi-instance deployments, attach a shared Redis store so rate limits hold across replicas and restarts.

### Authentication & Account Security
- [ ] **Real Transactional SMTP + SPF/DKIM/DMARC**: Configure verified SMTP credentials (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`) and domain DNS records (SPF, DKIM, DMARC) so verification and reset emails are reliably delivered and authenticated.
- [ ] **Lockout Counter Reset After Expiry**: Currently, after `locked_until` expires, a single subsequent failed login immediately re-locks because `failed_login_attempts` is only reset on successful login/password reset. Consider resetting `failed_login_attempts` when `locked_until` has expired if softer UX is desired.
- [ ] **Token & Session Cleanup Job**: Add a periodic scheduled job to prune expired/revoked rows from `sessions`, `email_verification_tokens`, `password_reset_tokens`, and old `email_outbox_logs`.
- [ ] **Audit Logging & Alerting**: Forward structured security events (lockouts, password resets, repeated 403/429 spikes) to centralized monitoring without logging passwords, cookies, or raw tokens.

### Content, Uploads & Client Security
- [ ] **Image Re-Encoding for Uploaded Avatars**: Magic-byte validation + random UUID filenames + `nosniff` + `CSP: default-src 'none'` block script execution and MIME sniffing, but production deployments should additionally re-encode uploaded avatars (e.g. via `sharp`) to strip EXIF GPS/camera metadata and trailing polyglot bytes, and store uploads in isolated object storage (S3/R2/GCS) served from a separate asset domain.
- [ ] **Frontend Content Security Policy (CSP)**: Configure a strict CSP header at the web server/CDN serving the Vite SPA bundle (restricting `script-src`, `object-src 'none'`, `frame-ancestors 'none'`).
- [ ] **Dependency Vulnerability Scanning**: Run `npm audit` regularly in CI for both root and `server/` packages and keep `argon2`, `express`, `multer`, `pg`, and `helmet` patched.
- [ ] **PostgreSQL Integration Test Run in CI**: Automated tests currently execute against SQLite (`node:sqlite`); add a CI job running `npm run test:security` against a real PostgreSQL 16 service container to catch any SQL dialect divergence before release.
