-- Adds email OTP (6-digit numeric code) columns to the verification token store.
-- The same row keeps the existing one-click verification link (token_hash) for
-- backwards compatibility, and now also carries a short-lived numeric code used
-- by the mandatory "enter the code emailed to you" registration step.
-- Kept portable across SQLite and PostgreSQL (nullable columns; single NOT NULL
-- default column). Application layer enforces 'code_hash IS NOT NULL' semantics.
ALTER TABLE email_verification_tokens ADD COLUMN code_hash TEXT;
ALTER TABLE email_verification_tokens ADD COLUMN code_expires_at TEXT;
ALTER TABLE email_verification_tokens ADD COLUMN code_attempts INTEGER NOT NULL DEFAULT 0;
