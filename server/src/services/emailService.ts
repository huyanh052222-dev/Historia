import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import type { AppConfig } from '../config.js';
import type { DbClient } from '../db/client.js';

export type EmailKind = 'verification' | 'password_reset' | 'security_notice';

export interface SendEmailInput {
  userId: string | null;
  to: string;
  emailType: EmailKind;
  subject: string;
  textBody: string;
  htmlBody: string;
  actionUrl?: string | null;
}

export interface EmailService {
  sendEmail(input: SendEmailInput): Promise<{ id: string; deliveryStatus: string }>;
  sendVerificationEmail(params: {
    userId: string;
    to: string;
    username: string;
    rawToken: string;
    expiresMinutes: number;
    code?: string;
    codeExpiresMinutes?: number;
  }): Promise<{ id: string; actionUrl: string; deliveryStatus: string }>;
  sendPasswordResetEmail(params: {
    userId: string;
    to: string;
    username: string;
    rawToken: string;
    expiresMinutes: number;
  }): Promise<{ id: string; actionUrl: string; deliveryStatus: string }>;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createEmailService(db: DbClient, config: AppConfig): EmailService {
  const hasSmtp = Boolean(config.smtp.host && config.smtp.host.trim().length > 0);
  const transporter = hasSmtp
    ? nodemailer.createTransport({
        host: config.smtp.host,
        port: config.smtp.port,
        secure: config.smtp.secure,
        auth:
          config.smtp.user || config.smtp.pass
            ? { user: config.smtp.user, pass: config.smtp.pass }
            : undefined,
      })
    : null;

  async function sendEmail(input: SendEmailInput): Promise<{ id: string; deliveryStatus: string }> {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    let deliveryStatus: 'sent_smtp' | 'logged_dev' | 'failed' = 'logged_dev';
    let errorMessage: string | null = null;

    if (transporter) {
      try {
        await transporter.sendMail({
          from: config.smtp.from,
          to: input.to,
          subject: input.subject,
          text: input.textBody,
          html: input.htmlBody,
        });
        deliveryStatus = 'sent_smtp';
      } catch (err) {
        deliveryStatus = 'failed';
        errorMessage = err instanceof Error ? err.message.slice(0, 300) : 'SMTP delivery failed';
      }
    }

    const redactTokens = (content: string) =>
      content
        .replace(/([?&]token=)[^&\s"'<>]+/gi, '$1[REDACTED]')
        .replace(/(Mã xác thực[^0-9<]{0,40})(\d{6})/gi, '$1[REDACTED]')
        .replace(/>(\s*)(\d{6})(\s*)</g, '>$1[REDACTED]$3<');

    const storedTextBody = config.isProd ? redactTokens(input.textBody) : input.textBody;
    const storedHtmlBody = config.isProd ? redactTokens(input.htmlBody) : input.htmlBody;
    const storedActionUrl = config.isProd ? null : (input.actionUrl ?? null);

    await db.execute(
      `INSERT INTO email_outbox_logs (
        id, user_id, recipient_email, email_type, subject, text_body, html_body,
        action_url, delivery_status, error_message, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [
        id,
        input.userId,
        input.to,
        input.emailType,
        input.subject,
        storedTextBody,
        storedHtmlBody,
        storedActionUrl,
        deliveryStatus,
        errorMessage,
        now,
      ]
    );

    return { id, deliveryStatus };
  }

  return {
    sendEmail,
    async sendVerificationEmail({
      userId,
      to,
      username,
      rawToken,
      expiresMinutes,
      code,
      codeExpiresMinutes,
    }) {
      const base = config.appBaseUrl.replace(/\/+$/, '');
      const actionUrl = `${base}/xac-thuc-email?token=${encodeURIComponent(rawToken)}`;
      const subject = 'Xác thực email — Thư viện Lịch sử Việt Nam';
      const safeName = escapeHtml(username);
      const safeUrl = escapeHtml(actionUrl);
      const codeMinutes = codeExpiresMinutes ?? expiresMinutes;

      const textLines = [`Xin chào ${username},`, '', 'Cảm ơn bạn đã đăng ký tài khoản tại Thư viện Lịch sử Việt Nam.'];
      if (code) {
        textLines.push(
          '',
          'Mã xác thực gồm 6 chữ số của bạn là:',
          '',
          `    ${code}`,
          '',
          `Mã có hiệu lực trong ${codeMinutes} phút. Vui lòng nhập mã này trên website để hoàn tất đăng ký.`,
          'Vì lý do bảo mật, KHÔNG chia sẻ mã này với bất kỳ ai — kể cả người tự xưng là hỗ trợ.'
        );
      }
      textLines.push(
        '',
        'Bạn cũng có thể mở liên kết dưới đây để xác thực nhanh:',
        actionUrl,
        '',
        `Liên kết có hiệu lực trong ${expiresMinutes} phút và chỉ sử dụng được một lần.`,
        'Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email này.'
      );
      const textBody = textLines.join('\n');

      const codeBlock = code
        ? `
          <p style="margin: 20px 0 6px; font-size: 15px;">Mã xác thực gồm 6 chữ số của bạn là:</p>
          <p style="margin: 0 0 20px; text-align: center;">
            <span style="display: inline-block; letter-spacing: 8px; font-size: 32px; font-weight: bold; color: #6e1f27; background: #ffffff; border: 1px solid #dfd3be; border-radius: 8px; padding: 12px 20px;">${escapeHtml(code)}</span>
          </p>
          <p style="font-size: 13px; color: #665848; margin-top: 0;">Nhập mã này trên website để hoàn tất đăng ký. Mã có hiệu lực trong ${codeMinutes} phút.</p>
          <p style="font-size: 13px; color: #872b22; margin: 6px 0 0;">⚠ Vì lý do bảo mật, <strong>KHÔNG chia sẻ mã này với bất kỳ ai</strong> — kể cả người tự xưng là hỗ trợ.</p>
          <p style="margin: 18px 0 6px; font-size: 13px; color: #665848;">Hoặc xác thực nhanh bằng liên kết:</p>
        `
        : '';

      const htmlBody = `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #2b241d; background: #faf6ee; border: 1px solid #dfd3be;">
          <h2 style="margin-top: 0; color: #6e1f27;">Thư viện Lịch sử Việt Nam</h2>
          <p>Xin chào <strong>${safeName}</strong>,</p>
          <p>Cảm ơn bạn đã đăng ký tài khoản nghiên cứu tại Thư viện Lịch sử Việt Nam.</p>${codeBlock}
          <p style="margin: 12px 0;">
            <a href="${safeUrl}" style="display: inline-block; padding: 12px 20px; background: #6e1f27; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold;">Xác thực địa chỉ email</a>
          </p>
          <p style="font-size: 13px; color: #665848;">Hoặc sao chép liên kết: <a href="${safeUrl}">${safeUrl}</a></p>
          <p style="font-size: 13px; color: #665848;">Liên kết có hiệu lực trong ${expiresMinutes} phút và chỉ dùng một lần duy nhất.</p>
        </div>
      `.trim();

      const res = await sendEmail({
        userId,
        to,
        emailType: 'verification',
        subject,
        textBody,
        htmlBody,
        actionUrl,
      });

      return { id: res.id, actionUrl, deliveryStatus: res.deliveryStatus };
    },

    async sendPasswordResetEmail({ userId, to, username, rawToken, expiresMinutes }) {
      const base = config.appBaseUrl.replace(/\/+$/, '');
      const actionUrl = `${base}/dat-lai-mat-khau?token=${encodeURIComponent(rawToken)}`;
      const subject = 'Đặt lại mật khẩu — Thư viện Lịch sử Việt Nam';
      const safeName = escapeHtml(username);
      const safeUrl = escapeHtml(actionUrl);

      const textBody = [
        `Xin chào ${username},`,
        '',
        'Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn.',
        'Mở liên kết dưới đây để tạo mật khẩu mới:',
        actionUrl,
        '',
        `Liên kết có hiệu lực trong ${expiresMinutes} phút và chỉ sử dụng được một lần.`,
        'Nếu bạn không yêu cầu đặt lại mật khẩu, hãy bỏ qua email này.',
      ].join('\n');

      const htmlBody = `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #2b241d; background: #faf6ee; border: 1px solid #dfd3be;">
          <h2 style="margin-top: 0; color: #6e1f27;">Đặt lại mật khẩu</h2>
          <p>Xin chào <strong>${safeName}</strong>,</p>
          <p>Nhấn vào nút dưới đây để đặt lại mật khẩu tài khoản Thư viện Lịch sử Việt Nam:</p>
          <p style="margin: 24px 0;">
            <a href="${safeUrl}" style="display: inline-block; padding: 12px 20px; background: #6e1f27; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold;">Đặt lại mật khẩu</a>
          </p>
          <p style="font-size: 13px; color: #665848;">Liên kết có hiệu lực trong ${expiresMinutes} phút và chỉ dùng một lần duy nhất.</p>
        </div>
      `.trim();

      const res = await sendEmail({
        userId,
        to,
        emailType: 'password_reset',
        subject,
        textBody,
        htmlBody,
        actionUrl,
      });

      return { id: res.id, actionUrl, deliveryStatus: res.deliveryStatus };
    },
  };
}
