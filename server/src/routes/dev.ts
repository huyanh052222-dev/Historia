import { Router, type Request, type Response } from 'express';
import type { DbClient } from '../db/client.js';

/**
 * Local development & automated test outbox inspection route.
 * NEVER mounted when NODE_ENV === 'production'.
 */
export function createDevOutboxRouter(db: DbClient): Router {
  const router = Router();

  // GET /api/dev/outbox
  router.get('/outbox', async (req: Request, res: Response, next) => {
    try {
      const email =
        typeof req.query.email === 'string' && req.query.email.trim().length > 0
          ? req.query.email.trim().toLowerCase()
          : null;
      const emailType =
        typeof req.query.type === 'string' && req.query.type.trim().length > 0
          ? req.query.type.trim()
          : null;
      const limitRaw = Number(req.query.limit ?? 20);
      const limit = Number.isFinite(limitRaw)
        ? Math.min(100, Math.max(1, Math.floor(limitRaw)))
        : 20;

      const conditions: string[] = [];
      const params: Array<string | number> = [];

      if (email) {
        params.push(email);
        conditions.push(`LOWER(recipient_email) = $${params.length}`);
      }
      if (emailType) {
        params.push(emailType);
        conditions.push(`email_type = $${params.length}`);
      }

      params.push(limit);
      const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const result = await db.query<{
        id: string;
        recipient_email: string;
        email_type: string;
        subject: string;
        text_body: string;
        action_url: string | null;
        delivery_status: string;
        created_at: string;
      }>(
        `SELECT id, recipient_email, email_type, subject, text_body, action_url, delivery_status, created_at
         FROM email_outbox_logs
         ${whereSql}
         ORDER BY created_at DESC
         LIMIT $${params.length}`,
        params
      );

      res.json({
        messages: result.rows.map((m) => ({
          id: m.id,
          recipientEmail: m.recipient_email,
          emailType: m.email_type,
          subject: m.subject,
          textBody: m.text_body,
          actionUrl: m.action_url,
          deliveryStatus: m.delivery_status,
          createdAt: m.created_at,
        })),
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
