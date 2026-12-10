import crypto from 'node:crypto';
import type { AppConfig } from '../config.js';
import type { DbClient } from './client.js';
import { hashPassword } from '../security/crypto.js';

export const ADMIN_DEFAULTS = {
  username: 'admin',
  email: 'admin@vietnam-history.local',
  password: '123',
  displayName: 'Quản trị viên',
} as const;

/**
 * Ensures a single admin account exists so the site has a member-management
 * dashboard out of the box. Idempotent: never overwrites an existing admin's
 * password (an admin may have changed it), only backfills role/verification.
 * Skipped under the test environment to keep fixtures clean.
 */
export async function ensureAdminUser(
  db: DbClient,
  config: AppConfig
): Promise<{ created: boolean }> {
  if (config.isTest) return { created: false };

  const emailNormalized = ADMIN_DEFAULTS.email.toLowerCase();
  const usernameNormalized = ADMIN_DEFAULTS.username.toLowerCase();

  const existing = await db.queryOne<{ id: string; role: string; email_verified: number }>(
    `SELECT id, role, email_verified FROM users
     WHERE email_normalized = $1 OR username_normalized = $2`,
    [emailNormalized, usernameNormalized]
  );

  if (existing) {
    const nowIso = new Date().toISOString();
    if (existing.role !== 'admin' || Number(existing.email_verified) !== 1) {
      await db.execute(
        `UPDATE users SET role = 'admin', email_verified = 1, account_status = 'ACTIVE', updated_at = $1 WHERE id = $2`,
        [nowIso, existing.id]
      );
    }
    return { created: false };
  }

  const id = crypto.randomUUID();
  const nowIso = new Date().toISOString();
  const passwordHash = await hashPassword(ADMIN_DEFAULTS.password, config.isTest);

  await db.transaction(async (tx) => {
    await tx.execute(
      `INSERT INTO users (
         id, username, username_normalized, email, email_normalized,
         password_hash, email_verified, account_status, role, created_at, updated_at
       ) VALUES ($1, $2, $3, $4, $5, $6, 1, 'ACTIVE', 'admin', $7, $8)`,
      [
        id,
        ADMIN_DEFAULTS.username,
        usernameNormalized,
        ADMIN_DEFAULTS.email,
        emailNormalized,
        passwordHash,
        nowIso,
        nowIso,
      ]
    );
    await tx.execute(
      `INSERT INTO user_profiles (
         user_id, display_name, bio, research_focus, avatar_type, avatar_preset_id,
         avatar_url, background_id, theme_color, theme_mode, font_size, prose_font,
         created_at, updated_at
       ) VALUES ($1, $2, '', 'Quản trị nội dung thư viện', 'preset', 'lac-bird', NULL,
         'dong-ho-painting', 'burgundy', 'light', 'medium', 'serif', $3, $4)`,
      [id, ADMIN_DEFAULTS.displayName, nowIso, nowIso]
    );
  });

  return { created: true };
}
