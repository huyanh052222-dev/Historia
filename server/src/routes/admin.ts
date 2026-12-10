import crypto from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { z } from 'zod';
import type { AppConfig } from '../config.js';
import type { DbClient } from '../db/client.js';
import { hashPassword, sanitizePlainText } from '../security/crypto.js';
import { requireAdmin } from '../security/middleware.js';

const usernameRegex = /^[a-zA-Z0-9_.-]+$/;

const memberRole = z.enum(['member', 'admin']);

const listQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  role: memberRole.optional(),
  verified: z.enum(['all', 'verified', 'unverified']).default('all'),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

const createMemberSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3)
    .max(32)
    .regex(usernameRegex, 'Tên người dùng chỉ chứa chữ cái, chữ số và _ . -'),
  email: z.string().trim().email('Địa chỉ email không hợp lệ.').max(254),
  password: z.string().min(8).max(128),
  role: memberRole.default('member'),
  emailVerified: z.boolean().default(true),
  displayName: z.string().trim().max(80).optional(),
});

const updateMemberSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3)
      .max(32)
      .regex(usernameRegex, 'Tên người dùng chỉ chứa chữ cái, chữ số và _ . -')
      .optional(),
    email: z.string().trim().email('Địa chỉ email không hợp lệ.').max(254).optional(),
    role: memberRole.optional(),
    emailVerified: z.boolean().optional(),
    password: z.string().min(8).max(128).optional(),
    displayName: z.string().trim().max(80).optional(),
  })
  .refine((d) => Object.keys(d).length > 0, { message: 'Không có trường nào để cập nhật.' });

interface MemberRow {
  id: string;
  username: string;
  email: string;
  role: string;
  email_verified: number;
  created_at: string;
  last_login_at: string | null;
  display_name: string | null;
}

function toMemberDto(r: MemberRow) {
  return {
    id: r.id,
    username: r.username,
    email: r.email,
    role: r.role === 'admin' ? ('admin' as const) : ('member' as const),
    emailVerified: Number(r.email_verified) === 1,
    displayName: r.display_name ?? r.username,
    createdAt: r.created_at,
    lastLoginAt: r.last_login_at,
  };
}

export function createAdminRouter(db: DbClient, config: AppConfig): Router {
  const router = Router();
  router.use(requireAdmin);

  async function countAdmins(): Promise<number> {
    const row = await db.queryOne<{ c: number | string }>(
      `SELECT COUNT(*) AS c FROM users WHERE role = 'admin'`
    );
    return Number(row?.c ?? 0);
  }

  // GET /api/admin/members
  router.get('/members', async (req: Request, res: Response, next) => {
    try {
      const parsed = listQuerySchema.safeParse(req.query);
      if (!parsed.success) {
        res.status(400).json({
          error: { code: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message ?? 'Tham số không hợp lệ.' },
        });
        return;
      }
      const { q, role, verified, page, pageSize } = parsed.data;
      const where: string[] = [];
      const params: (string | number)[] = [];

      if (q) {
        where.push(`(LOWER(u.username) LIKE $${params.length + 1} OR LOWER(u.email) LIKE $${params.length + 1})`);
        params.push(`%${q.toLowerCase()}%`);
      }
      if (role) {
        where.push(`u.role = $${params.length + 1}`);
        params.push(role);
      }
      if (verified !== 'all') {
        where.push(`u.email_verified = $${params.length + 1}`);
        params.push(verified === 'verified' ? 1 : 0);
      }

      const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
      const countRow = await db.queryOne<{ c: number | string }>(
        `SELECT COUNT(*) AS c FROM users u ${whereSql}`,
        params
      );
      const total = Number(countRow?.c ?? 0);
      const offset = (page - 1) * pageSize;

      const { rows } = await db.query<MemberRow>(
        `SELECT u.id, u.username, u.email, u.role, u.email_verified, u.created_at, u.last_login_at,
                p.display_name
         FROM users u
         LEFT JOIN user_profiles p ON p.user_id = u.id
         ${whereSql}
         ORDER BY u.created_at DESC
         LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
        [...params, pageSize, offset]
      );

      res.json({
        members: rows.map(toMemberDto),
        pagination: { page, pageSize, total, totalPages: Math.max(1, Math.ceil(total / pageSize)) },
      });
    } catch (err) {
      next(err);
    }
  });

  // GET /api/admin/members/:id
  router.get('/members/:id', async (req: Request, res: Response, next) => {
    try {
      const row = await db.queryOne<MemberRow>(
        `SELECT u.id, u.username, u.email, u.role, u.email_verified, u.created_at, u.last_login_at,
                p.display_name
         FROM users u
         LEFT JOIN user_profiles p ON p.user_id = u.id
         WHERE u.id = $1`,
        [req.params.id]
      );
      if (!row) {
        res.status(404).json({ error: { code: 'MEMBER_NOT_FOUND', message: 'Không tìm thấy thành viên.' } });
        return;
      }
      res.json({ member: toMemberDto(row) });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/admin/members
  router.post('/members', async (req: Request, res: Response, next) => {
    try {
      const parsed = createMemberSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: { code: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ.' },
        });
        return;
      }
      const { username, email, password, role, emailVerified } = parsed.data;
      const emailNormalized = email.toLowerCase();
      const usernameNormalized = username.toLowerCase();

      const conflict = await db.queryOne<{ id: string }>(
        `SELECT id FROM users WHERE email_normalized = $1 OR username_normalized = $2`,
        [emailNormalized, usernameNormalized]
      );
      if (conflict) {
        res.status(409).json({
          error: { code: 'ACCOUNT_EXISTS', message: 'Tên người dùng hoặc email đã tồn tại.' },
        });
        return;
      }

      const displayName = sanitizePlainText(parsed.data.displayName ?? username) || username;
      const id = crypto.randomUUID();
      const nowIso = new Date().toISOString();
      const passwordHash = await hashPassword(password, config.isTest);

      await db.transaction(async (tx) => {
        await tx.execute(
          `INSERT INTO users (
             id, username, username_normalized, email, email_normalized,
             password_hash, email_verified, account_status, role, created_at, updated_at
           ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
          [
            id,
            username,
            usernameNormalized,
            email,
            emailNormalized,
            passwordHash,
            emailVerified ? 1 : 0,
            emailVerified ? 'ACTIVE' : 'PENDING_VERIFICATION',
            role,
            nowIso,
            nowIso,
          ]
        );
        await tx.execute(
          `INSERT INTO user_profiles (
             user_id, display_name, bio, research_focus, avatar_type, avatar_preset_id,
             avatar_url, background_id, theme_color, theme_mode, font_size, prose_font,
             created_at, updated_at
           ) VALUES ($1, $2, '', '', 'preset', 'lotus-seal', NULL, 'dong-ho-painting', 'ivory', 'light', 'medium', 'serif', $3, $4)`,
          [id, displayName, nowIso, nowIso]
        );
      });

      res.status(201).json({ member: toMemberDtoFromNew(id, username, email, role, emailVerified, displayName, nowIso) });
    } catch (err) {
      next(err);
    }
  });

  // PATCH /api/admin/members/:id
  router.patch('/members/:id', async (req: Request, res: Response, next) => {
    try {
      const parsed = updateMemberSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: { code: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ.' },
        });
        return;
      }

      const target = await db.queryOne<{ id: string; role: string }>(
        `SELECT id, role FROM users WHERE id = $1`,
        [req.params.id]
      );
      if (!target) {
        res.status(404).json({ error: { code: 'MEMBER_NOT_FOUND', message: 'Không tìm thấy thành viên.' } });
        return;
      }

      const isSelf = req.auth!.userId === target.id;
      const demotingAdmin = target.role === 'admin' && parsed.data.role === 'member';

      if (isSelf && demotingAdmin) {
        res.status(400).json({
          error: { code: 'SELF_DEMOTION_FORBIDDEN', message: 'Bạn không thể tự hạ quyền quản trị của chính mình.' },
        });
        return;
      }
      if (demotingAdmin && (await countAdmins()) <= 1) {
        res.status(400).json({
          error: { code: 'LAST_ADMIN', message: 'Không thể hạ quyền quản trị viên cuối cùng.' },
        });
        return;
      }

      const nowIso = new Date().toISOString();
      const sets: string[] = [];
      const params: (string | number)[] = [];

      if (parsed.data.username) {
        const norm = parsed.data.username.toLowerCase();
        const clash = await db.queryOne<{ id: string }>(
          `SELECT id FROM users WHERE username_normalized = $1 AND id <> $2`,
          [norm, target.id]
        );
        if (clash) {
          res.status(409).json({ error: { code: 'USERNAME_TAKEN', message: 'Tên người dùng đã được sử dụng.' } });
          return;
        }
        sets.push(`username = $${params.length + 1}`, `username_normalized = $${params.length + 2}`);
        params.push(parsed.data.username, norm);
      }
      if (parsed.data.email) {
        const norm = parsed.data.email.toLowerCase();
        const clash = await db.queryOne<{ id: string }>(
          `SELECT id FROM users WHERE email_normalized = $1 AND id <> $2`,
          [norm, target.id]
        );
        if (clash) {
          res.status(409).json({ error: { code: 'EMAIL_TAKEN', message: 'Email đã được sử dụng.' } });
          return;
        }
        sets.push(`email = $${params.length + 1}`, `email_normalized = $${params.length + 2}`);
        params.push(parsed.data.email, norm);
      }
      if (parsed.data.role) {
        sets.push(`role = $${params.length + 1}`);
        params.push(parsed.data.role);
      }
      if (parsed.data.emailVerified !== undefined) {
        sets.push(`email_verified = $${params.length + 1}`);
        params.push(parsed.data.emailVerified ? 1 : 0);
        // Keep the lifecycle status in sync with the verification flag.
        sets.push(`account_status = $${params.length + 2}`);
        params.push(parsed.data.emailVerified ? 'ACTIVE' : 'PENDING_VERIFICATION');
      }
      if (parsed.data.password) {
        sets.push(`password_hash = $${params.length + 1}`);
        params.push(await hashPassword(parsed.data.password, config.isTest));
        // Force re-login after an admin-set password change.
        await db.execute(
          `UPDATE sessions SET revoked_at = $1 WHERE user_id = $2 AND revoked_at IS NULL`,
          [nowIso, target.id]
        );
      }

      sets.push(`updated_at = $${params.length + 1}`);
      params.push(nowIso, target.id);

      await db.execute(`UPDATE users SET ${sets.join(', ')} WHERE id = $${params.length}`, params);

      if (parsed.data.displayName !== undefined) {
        const clean = sanitizePlainText(parsed.data.displayName) || parsed.data.username || 'Thành viên';
        await db.execute(
          `UPDATE user_profiles SET display_name = $1, updated_at = $2 WHERE user_id = $3`,
          [clean, nowIso, target.id]
        );
      }

      const updated = await db.queryOne<MemberRow>(
        `SELECT u.id, u.username, u.email, u.role, u.email_verified, u.created_at, u.last_login_at, p.display_name
         FROM users u LEFT JOIN user_profiles p ON p.user_id = u.id WHERE u.id = $1`,
        [target.id]
      );
      res.json({ member: toMemberDto(updated!) });
    } catch (err) {
      next(err);
    }
  });

  // DELETE /api/admin/members/:id
  router.delete('/members/:id', async (req: Request, res: Response, next) => {
    try {
      const target = await db.queryOne<{ id: string; role: string }>(
        `SELECT id, role FROM users WHERE id = $1`,
        [req.params.id]
      );
      if (!target) {
        res.status(404).json({ error: { code: 'MEMBER_NOT_FOUND', message: 'Không tìm thấy thành viên.' } });
        return;
      }
      if (req.auth!.userId === target.id) {
        res.status(400).json({
          error: { code: 'SELF_DELETE_FORBIDDEN', message: 'Bạn không thể xóa chính tài khoản của mình.' },
        });
        return;
      }
      if (target.role === 'admin' && (await countAdmins()) <= 1) {
        res.status(400).json({
          error: { code: 'LAST_ADMIN', message: 'Không thể xóa quản trị viên cuối cùng.' },
        });
        return;
      }

      // Revoke sessions first (email_outbox_logs uses ON DELETE SET NULL).
      await db.execute(`UPDATE sessions SET revoked_at = $1 WHERE user_id = $2`, [
        new Date().toISOString(),
        target.id,
      ]);
      await db.execute(`DELETE FROM users WHERE id = $1`, [target.id]);
      res.json({ deleted: true, id: target.id });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

function toMemberDtoFromNew(
  id: string,
  username: string,
  email: string,
  role: 'member' | 'admin',
  emailVerified: boolean,
  displayName: string,
  createdAt: string
) {
  return {
    id,
    username,
    email,
    role,
    emailVerified,
    displayName,
    createdAt,
    lastLoginAt: null as string | null,
  };
}
