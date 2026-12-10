-- 001_init.sql
-- Vietnam History Library — Core Relational Schema (PostgreSQL & SQLite compatible)

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  username_normalized TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  email_normalized TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  email_verified INTEGER NOT NULL DEFAULT 0 CHECK (email_verified IN (0, 1)),
  email_verified_at TEXT,
  failed_login_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until TEXT,
  last_login_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_users_email_norm ON users (email_normalized);
CREATE INDEX IF NOT EXISTS idx_users_username_norm ON users (username_normalized);

CREATE TABLE IF NOT EXISTS user_profiles (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  bio TEXT NOT NULL DEFAULT '',
  research_focus TEXT NOT NULL DEFAULT '',
  avatar_type TEXT NOT NULL DEFAULT 'preset' CHECK (avatar_type IN ('preset', 'upload')),
  avatar_preset_id TEXT NOT NULL DEFAULT 'lotus-seal',
  avatar_url TEXT,
  background_id TEXT NOT NULL DEFAULT 'dong-ho-painting',
  theme_color TEXT NOT NULL DEFAULT 'ivory' CHECK (theme_color IN ('ivory', 'heritage', 'burgundy')),
  theme_mode TEXT NOT NULL DEFAULT 'light' CHECK (theme_mode IN ('light', 'dark')),
  font_size TEXT NOT NULL DEFAULT 'medium' CHECK (font_size IN ('small', 'medium', 'large')),
  prose_font TEXT NOT NULL DEFAULT 'serif' CHECK (prose_font IN ('serif', 'sans')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  session_token_hash TEXT NOT NULL UNIQUE,
  user_agent TEXT NOT NULL DEFAULT '',
  ip_address TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  revoked_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions (user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_token_hash ON sessions (session_token_hash);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions (expires_at);

CREATE TABLE IF NOT EXISTS email_verification_tokens (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_email_verif_user_id ON email_verification_tokens (user_id);
CREATE INDEX IF NOT EXISTS idx_email_verif_created_at ON email_verification_tokens (created_at);

CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_pwd_reset_user_id ON password_reset_tokens (user_id);
CREATE INDEX IF NOT EXISTS idx_pwd_reset_created_at ON password_reset_tokens (created_at);

CREATE TABLE IF NOT EXISTS email_outbox_logs (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  recipient_email TEXT NOT NULL,
  email_type TEXT NOT NULL CHECK (email_type IN ('verification', 'password_reset', 'security_notice')),
  subject TEXT NOT NULL,
  text_body TEXT NOT NULL,
  html_body TEXT NOT NULL,
  action_url TEXT,
  delivery_status TEXT NOT NULL DEFAULT 'logged_dev' CHECK (delivery_status IN ('sent_smtp', 'logged_dev', 'failed')),
  error_message TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_email_outbox_recipient ON email_outbox_logs (recipient_email);
CREATE INDEX IF NOT EXISTS idx_email_outbox_created_at ON email_outbox_logs (created_at);

CREATE TABLE IF NOT EXISTS historical_sources (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  short_title TEXT NOT NULL,
  authors_or_institution TEXT NOT NULL,
  original_period TEXT,
  publication_info TEXT NOT NULL,
  publisher TEXT NOT NULL DEFAULT '',
  publication_year TEXT NOT NULL DEFAULT '',
  tier TEXT NOT NULL,
  source_category TEXT NOT NULL,
  is_primary INTEGER NOT NULL DEFAULT 0 CHECK (is_primary IN (0, 1)),
  url TEXT,
  verification_status TEXT NOT NULL,
  copyright_status TEXT NOT NULL DEFAULT 'copyrighted_reference_only',
  usage_terms TEXT NOT NULL DEFAULT '',
  accessed_at TEXT,
  period_ids_json TEXT NOT NULL DEFAULT '[]',
  notes TEXT NOT NULL DEFAULT '',
  recommended_check_action TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sources_tier ON historical_sources (tier);
CREATE INDEX IF NOT EXISTS idx_sources_category ON historical_sources (source_category);
CREATE INDEX IF NOT EXISTS idx_sources_verification ON historical_sources (verification_status);

CREATE TABLE IF NOT EXISTS historical_articles (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  period_id TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  timeframe TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  domains_json TEXT NOT NULL DEFAULT '[]',
  epistemic_kind TEXT NOT NULL,
  verification_status TEXT NOT NULL,
  reading_time_minutes INTEGER NOT NULL DEFAULT 5,
  word_count INTEGER NOT NULL DEFAULT 0,
  figure_ids_json TEXT NOT NULL DEFAULT '[]',
  event_ids_json TEXT NOT NULL DEFAULT '[]',
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_articles_period_id ON historical_articles (period_id);
CREATE INDEX IF NOT EXISTS idx_articles_slug ON historical_articles (slug);

CREATE TABLE IF NOT EXISTS article_sources (
  article_id TEXT NOT NULL REFERENCES historical_articles(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES historical_sources(id) ON DELETE CASCADE,
  citation_order INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (article_id, source_id)
);

CREATE INDEX IF NOT EXISTS idx_article_sources_source_id ON article_sources (source_id);

CREATE TABLE IF NOT EXISTS user_reading_progress (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  article_id TEXT NOT NULL REFERENCES historical_articles(id) ON DELETE CASCADE,
  reading_status TEXT NOT NULL DEFAULT 'exploring' CHECK (reading_status IN ('unread', 'exploring', 'read', 'completed')),
  reading_position INTEGER NOT NULL DEFAULT 0 CHECK (reading_position >= 0 AND reading_position <= 100),
  last_section_id TEXT,
  last_scroll_y INTEGER NOT NULL DEFAULT 0,
  first_opened_at TEXT NOT NULL,
  last_read_at TEXT NOT NULL,
  completed_at TEXT,
  UNIQUE (user_id, article_id)
);

CREATE INDEX IF NOT EXISTS idx_reading_progress_user_last_read ON user_reading_progress (user_id, last_read_at);

CREATE TABLE IF NOT EXISTS user_bookmarks (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  article_id TEXT NOT NULL REFERENCES historical_articles(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  UNIQUE (user_id, article_id)
);

CREATE INDEX IF NOT EXISTS idx_bookmarks_user_created ON user_bookmarks (user_id, created_at);

CREATE TABLE IF NOT EXISTS user_favorites (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  article_id TEXT NOT NULL REFERENCES historical_articles(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  UNIQUE (user_id, article_id)
);

CREATE INDEX IF NOT EXISTS idx_favorites_user_created ON user_favorites (user_id, created_at);

CREATE TABLE IF NOT EXISTS user_discovered_entities (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('period', 'dynasty', 'figure', 'event', 'article', 'source')),
  entity_id TEXT NOT NULL,
  period_id TEXT,
  discovery_status TEXT NOT NULL DEFAULT 'exploring' CHECK (discovery_status IN ('exploring', 'read', 'completed')),
  first_discovered_at TEXT NOT NULL,
  last_interacted_at TEXT NOT NULL,
  UNIQUE (user_id, entity_type, entity_id)
);

CREATE INDEX IF NOT EXISTS idx_discovered_user_type ON user_discovered_entities (user_id, entity_type);
CREATE INDEX IF NOT EXISTS idx_discovered_user_period ON user_discovered_entities (user_id, period_id);

CREATE TABLE IF NOT EXISTS user_activity_logs (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  entity_title TEXT NOT NULL DEFAULT '',
  period_id TEXT,
  metadata_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_activity_user_created ON user_activity_logs (user_id, created_at);

CREATE TABLE IF NOT EXISTS user_notes (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  article_id TEXT NOT NULL REFERENCES historical_articles(id) ON DELETE CASCADE,
  section_key TEXT,
  content TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_notes_user_article ON user_notes (user_id, article_id);
CREATE INDEX IF NOT EXISTS idx_notes_user_updated ON user_notes (user_id, updated_at);
