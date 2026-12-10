import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { Router, type NextFunction, type Request, type Response } from 'express';
import multer from 'multer';
import { z } from 'zod';
import type { AppConfig } from '../config.js';
import type { DbClient } from '../db/client.js';
import { sanitizePlainText } from '../security/crypto.js';
import { detectSafeImageMagicBytes, MAX_AVATAR_BYTES } from '../security/magicBytes.js';
import { requireAuth } from '../security/middleware.js';
import { loadSerializedUser } from '../services/userSerializer.js';

export const ALLOWED_AVATAR_PRESETS = [
  'lotus-seal',
  'bronze-drum',
  'imperial-scroll',
  'scholar-brush',
  'citadel-gate',
  'lac-bird',
  'ceramic-celadon',
  'woodblock-folio',
] as const;

export const ALLOWED_BACKGROUNDS = [
  'dong-ho-painting',
  'hang-trong-painting',
  'lang-sinh-painting',
  'dong-ho-chicken',
  'ancient-vietnam-map',
  'dong-son-drum',
  'ly-tran-pattern',
  'nguyen-royal-motif',
  'historical-geography',
  'heritage-monuments',
] as const;

const updateProfileSchema = z.object({
  displayName: z.string().max(80).optional(),
  bio: z.string().max(500).optional(),
  researchFocus: z.string().max(160).optional(),
  username: z
    .string()
    .trim()
    .min(3)
    .max(32)
    .regex(/^[a-zA-Z0-9_.-]+$/, 'Tên người dùng chỉ chứa chữ cái, chữ số và _ . -')
    .optional(),
});

const updatePreferencesSchema = z
  .object({
    themeColor: z.enum(['ivory', 'heritage', 'burgundy']).optional(),
    themeMode: z.enum(['light', 'dark']).optional(),
    backgroundId: z.enum(ALLOWED_BACKGROUNDS).optional(),
    fontSize: z.enum(['small', 'medium', 'large']).optional(),
    proseFont: z.enum(['serif', 'sans']).optional(),
  })
  .strict();

const presetAvatarSchema = z
  .object({
    presetAvatarId: z.enum(ALLOWED_AVATAR_PRESETS).optional(),
    avatarPresetId: z.enum(ALLOWED_AVATAR_PRESETS).optional(),
  })
  .refine((d) => Boolean(d.presetAvatarId || d.avatarPresetId), {
    message: 'Vui lòng chọn ảnh đại diện mẫu hợp lệ hoặc tải ảnh lên.',
  });

export function createUsersRouter(db: DbClient, config: AppConfig): Router {
  const router = Router();
  const avatarsDir = path.join(config.uploadsDir, 'avatars');

  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: MAX_AVATAR_BYTES,
      files: 1,
    },
  });

  // GET /api/users/me
  router.get('/me', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const user = await loadSerializedUser(db, req.auth!.userId);
      if (!user) {
        res.status(404).json({
          error: { code: 'USER_NOT_FOUND', message: 'Không tìm thấy hồ sơ người dùng.' },
        });
        return;
      }
      res.json({ user });
    } catch (err) {
      next(err);
    }
  });

  // PATCH /api/users/me
  router.patch('/me', requireAuth, async (req: Request, res: Response, next) => {
    try {
      // Explicitly strip any attempted forged fields before validation or reject via .strict()
      const parsed = updateProfileSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message ?? 'Thông tin cập nhật hồ sơ không hợp lệ.',
          },
        });
        return;
      }

      const nowIso = new Date().toISOString();
      const userId = req.auth!.userId;
      const current = await loadSerializedUser(db, userId);
      if (!current) {
        res.status(404).json({
          error: { code: 'USER_NOT_FOUND', message: 'Không tìm thấy người dùng.' },
        });
        return;
      }

      let nextDisplayName = current.profile.displayName;
      if (parsed.data.displayName !== undefined) {
        const sanitized = sanitizePlainText(parsed.data.displayName);
        if (sanitized.length === 0) {
          res.status(400).json({
            error: {
              code: 'VALIDATION_ERROR',
              message: 'Tên hiển thị không hợp lệ sau khi làm sạch.',
            },
          });
          return;
        }
        nextDisplayName = sanitized;
      }

      const nextBio =
        parsed.data.bio !== undefined ? sanitizePlainText(parsed.data.bio) : current.profile.bio;
      const nextResearchFocus =
        parsed.data.researchFocus !== undefined
          ? sanitizePlainText(parsed.data.researchFocus)
          : current.profile.researchFocus;

      if (parsed.data.username && parsed.data.username !== current.username) {
        const norm = parsed.data.username.toLowerCase();
        const conflict = await db.queryOne<{ id: string }>(
          'SELECT id FROM users WHERE username_normalized = $1 AND id <> $2',
          [norm, userId]
        );
        if (conflict) {
          res.status(409).json({
            error: { code: 'USERNAME_TAKEN', message: 'Tên người dùng này đã được sử dụng.' },
          });
          return;
        }
        await db.execute(
          'UPDATE users SET username = $1, username_normalized = $2, updated_at = $3 WHERE id = $4',
          [parsed.data.username, norm, nowIso, userId]
        );
      }

      await db.execute(
        `UPDATE user_profiles
         SET display_name = $1, bio = $2, research_focus = $3, updated_at = $4
         WHERE user_id = $5`,
        [nextDisplayName, nextBio, nextResearchFocus, nowIso, userId]
      );

      const updatedUser = await loadSerializedUser(db, userId);
      res.json({ user: updatedUser });
    } catch (err) {
      next(err);
    }
  });

  // PATCH /api/users/me/preferences
  router.patch('/me/preferences', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const parsed = updatePreferencesSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message ?? 'Tùy chọn giao diện không hợp lệ.',
          },
        });
        return;
      }

      const userId = req.auth!.userId;
      const current = await loadSerializedUser(db, userId);
      if (!current) {
        res.status(404).json({
          error: { code: 'USER_NOT_FOUND', message: 'Không tìm thấy người dùng.' },
        });
        return;
      }

      const nextThemeColor = parsed.data.themeColor ?? current.profile.themeColor;
      const nextThemeMode = parsed.data.themeMode ?? current.profile.themeMode;
      const nextBackgroundId = parsed.data.backgroundId ?? current.profile.backgroundId;
      const nextFontSize = parsed.data.fontSize ?? current.profile.fontSize;
      const nextProseFont = parsed.data.proseFont ?? current.profile.proseFont;
      const nowIso = new Date().toISOString();

      await db.execute(
        `UPDATE user_profiles
         SET theme_color = $1, theme_mode = $2, background_id = $3, font_size = $4, prose_font = $5, updated_at = $6
         WHERE user_id = $7`,
        [
          nextThemeColor,
          nextThemeMode,
          nextBackgroundId,
          nextFontSize,
          nextProseFont,
          nowIso,
          userId,
        ]
      );

      const updatedUser = await loadSerializedUser(db, userId);
      res.json({
        user: updatedUser,
        preferences: {
          themeColor: nextThemeColor,
          themeMode: nextThemeMode,
          backgroundId: nextBackgroundId,
          fontSize: nextFontSize,
          proseFont: nextProseFont,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  // Conditional multipart parser for PATCH /api/users/me/avatar
  const maybeMultipartUpload = (req: Request, res: Response, next: NextFunction) => {
    const contentType = req.headers['content-type'] ?? '';
    if (contentType.includes('multipart/form-data')) {
      upload.single('avatar')(req, res, (err: unknown) => {
        if (err) {
          if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
            res.status(413).json({
              error: {
                code: 'FILE_TOO_LARGE',
                message: 'Ảnh đại diện vượt quá giới hạn dung lượng 2MB.',
              },
            });
            return;
          }
          res.status(400).json({
            error: {
              code: 'UPLOAD_ERROR',
              message: 'Không thể tải tệp ảnh đại diện lên.',
            },
          });
          return;
        }
        next();
      });
      return;
    }
    next();
  };

  // PATCH /api/users/me/avatar
  router.patch(
    '/me/avatar',
    requireAuth,
    maybeMultipartUpload,
    async (req: Request, res: Response, next) => {
      try {
        const userId = req.auth!.userId;
        const nowIso = new Date().toISOString();
        const existingProfile = await db.queryOne<{ avatar_url: string | null }>(
          'SELECT avatar_url FROM user_profiles WHERE user_id = $1',
          [userId]
        );

        // Mode 1: Multipart image upload
        if (req.file) {
          const detected = detectSafeImageMagicBytes(req.file.buffer);
          if (!detected) {
            res.status(400).json({
              error: {
                code: 'INVALID_IMAGE_FILE',
                message:
                  'Định dạng ảnh không hợp lệ hoặc bị giả mạo. Chỉ chấp nhận PNG, JPEG hoặc WebP tối đa 2MB.',
              },
            });
            return;
          }

          await fs.mkdir(avatarsDir, { recursive: true });
          const safeFilename = `${crypto.randomUUID()}.${detected.ext}`;
          const targetPath = path.join(avatarsDir, safeFilename);
          await fs.writeFile(targetPath, req.file.buffer);
          const publicUrl = `/uploads/avatars/${safeFilename}`;

          await db.execute(
            `UPDATE user_profiles
             SET avatar_type = 'upload', avatar_url = $1, updated_at = $2
             WHERE user_id = $3`,
            [publicUrl, nowIso, userId]
          );

          // Safely clean up old uploaded avatar if any
          if (
            existingProfile?.avatar_url &&
            existingProfile.avatar_url.startsWith('/uploads/avatars/')
          ) {
            const oldBasename = path.basename(existingProfile.avatar_url);
            const oldPath = path.join(avatarsDir, oldBasename);
            if (oldPath !== targetPath && oldPath.startsWith(avatarsDir)) {
              await fs.unlink(oldPath).catch(() => undefined);
            }
          }

          const updatedUser = await loadSerializedUser(db, userId);
          res.json({
            user: updatedUser,
            avatar: {
              avatarType: 'upload',
              avatarPresetId: updatedUser?.profile.avatarPresetId ?? 'lotus-seal',
              avatarUrl: publicUrl,
            },
          });
          return;
        }

        // Mode 2: JSON preset avatar selection
        const parsed = presetAvatarSchema.safeParse(req.body);
        if (!parsed.success) {
          res.status(400).json({
            error: {
              code: 'VALIDATION_ERROR',
              message: parsed.error.issues[0]?.message ?? 'Yêu cầu cập nhật ảnh đại diện không hợp lệ.',
            },
          });
          return;
        }

        const presetId = (parsed.data.presetAvatarId ?? parsed.data.avatarPresetId)!;
        await db.execute(
          `UPDATE user_profiles
           SET avatar_type = 'preset', avatar_preset_id = $1, avatar_url = NULL, updated_at = $2
           WHERE user_id = $3`,
          [presetId, nowIso, userId]
        );

        const updatedUser = await loadSerializedUser(db, userId);
        res.json({
          user: updatedUser,
          avatar: {
            avatarType: 'preset',
            avatarPresetId: presetId,
            avatarUrl: null,
          },
        });
      } catch (err) {
        next(err);
      }
    }
  );

  return router;
}
