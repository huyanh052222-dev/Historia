-- Adds an explicit account lifecycle status to users.
-- PENDING_VERIFICATION: registered but email not yet confirmed via OTP/link.
-- ACTIVE:               email verified, login allowed.
-- SUSPENDED:            disabled by an administrator.
-- The CHECK constraint references only this column, so the statement is valid for
-- both SQLite (ALTER TABLE ADD COLUMN) and PostgreSQL.
ALTER TABLE users ADD COLUMN account_status TEXT NOT NULL DEFAULT 'PENDING_VERIFICATION'
  CHECK (account_status IN ('PENDING_VERIFICATION', 'ACTIVE', 'SUSPENDED'));

-- Mirror the existing email_verified flag onto the new status for current rows.
UPDATE users
SET account_status = CASE WHEN email_verified = 1 THEN 'ACTIVE' ELSE 'PENDING_VERIFICATION' END;

CREATE INDEX IF NOT EXISTS idx_users_account_status ON users (account_status);
