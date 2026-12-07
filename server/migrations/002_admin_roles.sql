-- Adds a role column to users for the admin member-management dashboard.
-- Values are enforced in the application layer ('member' | 'admin') to keep the
-- migration portable across SQLite and PostgreSQL.
ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'member';
