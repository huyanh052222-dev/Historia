import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import request from 'supertest';
import { createApp, type AppInstance } from '../../src/app.js';
import type { AppConfig } from '../../src/config.js';

export interface TestContext {
  instance: AppInstance;
  tmpDir: string;
  cleanup: () => Promise<void>;
}

export async function createTestContext(
  overrides: Partial<AppConfig> = {}
): Promise<TestContext> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'vhl-sec-test-'));
  const uploadsDir = path.join(tmpDir, 'uploads');

  const instance = await createApp({
    nodeEnv: 'test',
    databaseUrl: '',
    sqlitePath: ':memory:',
    uploadsDir,
    ...overrides,
  });

  return {
    instance,
    tmpDir,
    cleanup: async () => {
      await instance.close();
      await fs.rm(tmpDir, { recursive: true, force: true });
    },
  };
}

export function extractTokenFromUrl(actionUrl: string | null | undefined): string {
  if (!actionUrl) {
    throw new Error('Expected non-empty actionUrl in outbox message');
  }
  const parsed = new URL(actionUrl);
  const token = parsed.searchParams.get('token');
  if (!token) {
    throw new Error(`Missing token query parameter in actionUrl: ${actionUrl}`);
  }
  return token;
}

export async function getLatestOutboxMessage(
  app: AppInstance['app'],
  email: string,
  type?: 'verification' | 'password_reset'
): Promise<{
  id: string;
  recipientEmail: string;
  emailType: string;
  subject: string;
  textBody: string;
  actionUrl: string | null;
  deliveryStatus: string;
  createdAt: string;
}> {
  const query = new URLSearchParams({ email });
  if (type) {
    query.set('type', type);
  }
  const res = await request(app).get(`/api/dev/outbox?${query.toString()}`).expect(200);
  const messages = res.body.messages as Array<{
    id: string;
    recipientEmail: string;
    emailType: string;
    subject: string;
    textBody: string;
    actionUrl: string | null;
    deliveryStatus: string;
    createdAt: string;
  }>;
  if (!messages || messages.length === 0) {
    throw new Error(`No outbox message found for ${email} (type=${type ?? 'any'})`);
  }
  return messages[0];
}

export interface AuthenticatedTestUser {
  agent: ReturnType<typeof request.agent>;
  csrfToken: string;
  userId: string;
  username: string;
  email: string;
  password: string;
}

export async function registerVerifyAndLogin(
  app: AppInstance['app'],
  params: {
    username: string;
    email: string;
    password: string;
    displayName?: string;
  }
): Promise<AuthenticatedTestUser> {
  const regRes = await request(app)
    .post('/api/auth/register')
    .send(params)
    .expect(201);

  const userId = regRes.body.user.id as string;

  const msg = await getLatestOutboxMessage(app, params.email, 'verification');
  const rawToken = extractTokenFromUrl(msg.actionUrl);

  await request(app)
    .post('/api/auth/verify-email')
    .send({ token: rawToken })
    .expect(200);

  const agent = request.agent(app);
  const csrfRes = await agent.get('/api/auth/csrf').expect(200);
  const csrfToken = csrfRes.body.csrfToken as string;

  const loginRes = await agent
    .post('/api/auth/login')
    .set('X-CSRF-Token', csrfToken)
    .send({
      identifier: params.email,
      password: params.password,
    })
    .expect(200);

  return {
    agent,
    csrfToken: (loginRes.body.csrfToken as string) || csrfToken,
    userId,
    username: params.username,
    email: params.email,
    password: params.password,
  };
}

/**
 * Valid 1x1 transparent PNG (67 bytes)
 */
export function createTinyPngBuffer(): Buffer {
  return Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
    'base64'
  );
}

/**
 * Minimal valid JPEG header + EOI (20 bytes)
 */
export function createTinyJpegBuffer(): Buffer {
  return Buffer.from([
    0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x00, 0x00,
    0x01, 0x00, 0x01, 0x00, 0x00, 0xff, 0xd9,
  ]);
}

/**
 * Minimal valid RIFF/WEBP header (20 bytes)
 */
export function createTinyWebpBuffer(): Buffer {
  return Buffer.from([
    0x52, 0x49, 0x46, 0x46, // RIFF
    0x0c, 0x00, 0x00, 0x00, // size
    0x57, 0x45, 0x42, 0x50, // WEBP
    0x56, 0x50, 0x38, 0x20, // VP8
    0x00, 0x00, 0x00, 0x00,
  ]);
}
