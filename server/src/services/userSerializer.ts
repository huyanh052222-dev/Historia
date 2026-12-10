import crypto from 'node:crypto';
import type { DbClient } from '../db/client.js';

export interface SerializedUserProfile {
  displayName: string;
  bio: string;
  researchFocus: string;
  avatarType: 'preset' | 'upload';
  avatarPresetId: string;
  avatarUrl: string | null;
  backgroundId: string;
  themeColor: 'ivory' | 'heritage' | 'burgundy';
  themeMode: 'light' | 'dark';
  fontSize: 'small' | 'medium' | 'large';
  proseFont: 'serif' | 'sans';
}

export interface SerializedAuthUser {
  id: string;
  username: string;
  email: string;
  emailVerified: boolean;
  role: 'member' | 'admin';
  createdAt: string;
  updatedAt: string;
  profile: SerializedUserProfile;
}

export async function loadSerializedUser(
  db: DbClient,
  userId: string
): Promise<SerializedAuthUser | null> {
  const row = await db.queryOne<{
    id: string;
    username: string;
    email: string;
    email_verified: number;
    role: string;
    created_at: string;
    updated_at: string;
    display_name: string | null;
    bio: string | null;
    research_focus: string | null;
    avatar_type: 'preset' | 'upload' | null;
    avatar_preset_id: string | null;
    avatar_url: string | null;
    background_id: string | null;
    theme_color: 'ivory' | 'heritage' | 'burgundy' | null;
    theme_mode: 'light' | 'dark' | null;
    font_size: 'small' | 'medium' | 'large' | null;
    prose_font: 'serif' | 'sans' | null;
  }>(
    `SELECT
       u.id, u.username, u.email, u.email_verified, u.role, u.created_at, u.updated_at,
       p.display_name, p.bio, p.research_focus, p.avatar_type, p.avatar_preset_id,
       p.avatar_url, p.background_id, p.theme_color, p.theme_mode, p.font_size, p.prose_font
     FROM users u
     LEFT JOIN user_profiles p ON p.user_id = u.id
     WHERE u.id = $1`,
    [userId]
  );

  if (!row) {
    return null;
  }

  return {
    id: row.id,
    username: row.username,
    email: row.email,
    emailVerified: Number(row.email_verified) === 1,
    role: row.role === 'admin' ? 'admin' : 'member',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    profile: {
      displayName: row.display_name ?? row.username,
      bio: row.bio ?? '',
      researchFocus: row.research_focus ?? '',
      avatarType: row.avatar_type ?? 'preset',
      avatarPresetId: row.avatar_preset_id ?? 'lotus-seal',
      avatarUrl: row.avatar_url ?? null,
      backgroundId: row.background_id ?? 'dong-ho-painting',
      themeColor: row.theme_color ?? 'ivory',
      themeMode: row.theme_mode ?? 'light',
      fontSize: row.font_size ?? 'medium',
      proseFont: row.prose_font ?? 'serif',
    },
  };
}

export type ActivityActionType =
  | 'article_opened'
  | 'article_read'
  | 'article_completed'
  | 'figure_discovered'
  | 'event_discovered'
  | 'period_explored'
  | 'bookmark_added'
  | 'favorite_added'
  | 'note_created'
  | 'note_updated';

export async function logUserActivity(
  db: DbClient,
  params: {
    userId: string;
    actionType: ActivityActionType;
    entityType: 'article' | 'figure' | 'event' | 'period' | 'dynasty' | 'note';
    entityId: string;
    entityTitle: string;
    periodId?: string | null;
    metadata?: Record<string, string | number | boolean | null>;
  }
): Promise<void> {
  await db.execute(
    `INSERT INTO user_activity_logs (
      id, user_id, action_type, entity_type, entity_id, entity_title, period_id, metadata_json, created_at
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      crypto.randomUUID(),
      params.userId,
      params.actionType,
      params.entityType,
      params.entityId,
      params.entityTitle,
      params.periodId ?? null,
      JSON.stringify(params.metadata ?? {}),
      new Date().toISOString(),
    ]
  );
}
