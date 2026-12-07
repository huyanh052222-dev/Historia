import crypto from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { z } from 'zod';
import type { DbClient } from '../db/client.js';
import { sanitizePlainText } from '../security/crypto.js';
import { requireAuth } from '../security/middleware.js';
import { logUserActivity } from '../services/userSerializer.js';

const SECTION_KEYS = [
  'overview',
  'context',
  'deep_causes',
  'direct_causes',
  'actors',
  'chronology',
  'analysis',
  'outcomes',
  'long_term_impact',
  'significance',
  'debates',
  'references',
] as const;

const createNoteSchema = z.object({
  articleId: z.string().trim().min(1).max(120),
  sectionKey: z.enum(SECTION_KEYS).nullable().optional(),
  content: z.string().min(1, 'Nội dung ghi chú không được để trống.').max(5000, 'Ghi chú tối đa 5000 ký tự.'),
});

const updateNoteSchema = z.object({
  sectionKey: z.enum(SECTION_KEYS).nullable().optional(),
  content: z.string().min(1, 'Nội dung ghi chú không được để trống.').max(5000, 'Ghi chú tối đa 5000 ký tự.'),
});

export function createNotesRouter(db: DbClient): Router {
  const router = Router();

  // GET /api/notes
  router.get('/', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const articleId =
        typeof req.query.articleId === 'string' && req.query.articleId.trim().length > 0
          ? req.query.articleId.trim()
          : null;

      const sql = articleId
        ? `SELECT id, article_id, section_key, content, created_at, updated_at
           FROM user_notes
           WHERE user_id = $1 AND article_id = $2
           ORDER BY updated_at DESC`
        : `SELECT id, article_id, section_key, content, created_at, updated_at
           FROM user_notes
           WHERE user_id = $1
           ORDER BY updated_at DESC`;

      const params = articleId ? [req.auth!.userId, articleId] : [req.auth!.userId];
      const result = await db.query<{
        id: string;
        article_id: string;
        section_key: string | null;
        content: string;
        created_at: string;
        updated_at: string;
      }>(sql, params);

      res.json({
        notes: result.rows.map((r) => ({
          id: r.id,
          articleId: r.article_id,
          sectionKey: r.section_key,
          content: r.content,
          createdAt: r.created_at,
          updatedAt: r.updated_at,
        })),
      });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/notes
  router.post('/', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const parsed = createNoteSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message ?? 'Dữ liệu ghi chú không hợp lệ.',
          },
        });
        return;
      }

      const cleanContent = sanitizePlainText(parsed.data.content);
      if (cleanContent.length === 0) {
        res.status(400).json({
          error: {
            code: 'INVALID_CONTENT',
            message: 'Nội dung ghi chú không hợp lệ hoặc chứa mã không được phép.',
          },
        });
        return;
      }

      const articleRow = await db.queryOne<{ id: string; period_id: string; title: string }>(
        'SELECT id, period_id, title FROM historical_articles WHERE id = $1',
        [parsed.data.articleId]
      );
      if (!articleRow) {
        res.status(404).json({
          error: { code: 'ARTICLE_NOT_FOUND', message: 'Không tìm thấy bài viết tương ứng.' },
        });
        return;
      }

      const noteId = crypto.randomUUID();
      const nowIso = new Date().toISOString();
      const sectionKey = parsed.data.sectionKey ?? null;

      await db.execute(
        `INSERT INTO user_notes (id, user_id, article_id, section_key, content, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $6)`,
        [noteId, req.auth!.userId, articleRow.id, sectionKey, cleanContent, nowIso]
      );

      await logUserActivity(db, {
        userId: req.auth!.userId,
        actionType: 'note_created',
        entityType: 'note',
        entityId: noteId,
        entityTitle: articleRow.title,
        periodId: articleRow.period_id,
        metadata: { articleId: articleRow.id, sectionKey },
      });

      res.status(201).json({
        note: {
          id: noteId,
          articleId: articleRow.id,
          sectionKey,
          content: cleanContent,
          createdAt: nowIso,
          updatedAt: nowIso,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  // PATCH /api/notes/:id
  router.patch('/:id', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const noteId = String(req.params.id ?? '');
      const parsed = updateNoteSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: parsed.error.issues[0]?.message ?? 'Nội dung cập nhật ghi chú không hợp lệ.',
          },
        });
        return;
      }

      const cleanContent = sanitizePlainText(parsed.data.content);
      if (cleanContent.length === 0) {
        res.status(400).json({
          error: {
            code: 'INVALID_CONTENT',
            message: 'Nội dung ghi chú không hợp lệ hoặc chứa mã không được phép.',
          },
        });
        return;
      }

      const existing = await db.queryOne<{
        id: string;
        article_id: string;
        section_key: string | null;
        created_at: string;
      }>(
        'SELECT id, article_id, section_key, created_at FROM user_notes WHERE id = $1 AND user_id = $2',
        [noteId, req.auth!.userId]
      );

      if (!existing) {
        res.status(404).json({
          error: { code: 'NOTE_NOT_FOUND', message: 'Không tìm thấy ghi chú.' },
        });
        return;
      }

      const nextSection =
        parsed.data.sectionKey !== undefined ? parsed.data.sectionKey : existing.section_key;
      const nowIso = new Date().toISOString();

      await db.execute(
        `UPDATE user_notes
         SET content = $1, section_key = $2, updated_at = $3
         WHERE id = $4 AND user_id = $5`,
        [cleanContent, nextSection, nowIso, noteId, req.auth!.userId]
      );

      res.json({
        note: {
          id: existing.id,
          articleId: existing.article_id,
          sectionKey: nextSection,
          content: cleanContent,
          createdAt: existing.created_at,
          updatedAt: nowIso,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  // DELETE /api/notes/:id
  router.delete('/:id', requireAuth, async (req: Request, res: Response, next) => {
    try {
      const noteId = String(req.params.id ?? '');
      const deleted = await db.execute(
        'DELETE FROM user_notes WHERE id = $1 AND user_id = $2',
        [noteId, req.auth!.userId]
      );

      if (deleted.rowCount === 0) {
        res.status(404).json({
          error: { code: 'NOTE_NOT_FOUND', message: 'Không tìm thấy ghi chú để xóa.' },
        });
        return;
      }

      res.json({ deleted: true, id: noteId });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
