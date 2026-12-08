import crypto from 'node:crypto';
import argon2 from 'argon2';

export async function hashPassword(password: string, isTest = false): Promise<string> {
  return argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: isTest ? 16384 : 65536,
    timeCost: isTest ? 2 : 3,
    parallelism: 1,
  });
}

export async function verifyPassword(hash: string, password: string): Promise<boolean> {
  try {
    return await argon2.verify(hash, password);
  } catch {
    return false;
  }
}

export function generateOpaqueToken(bytes = 32): string {
  return crypto.randomBytes(bytes).toString('hex');
}

/**
 * Cryptographically-secure fixed-length numeric one-time code (zero-padded),
 * e.g. generateNumericOtp(6) -> "047391".
 */
export function generateNumericOtp(length = 6): string {
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += crypto.randomInt(0, 10).toString();
  }
  return out;
}

export function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

/**
 * Keyed hash for low-entropy secrets such as 6-digit OTPs. A bare SHA-256 over a
 * 10^6-keyspace is offline-brute-forceable, so we mix in a server-side secret.
 */
export function hmacHex(value: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(value, 'utf8').digest('hex');
}

export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export interface PasswordValidationResult {
  valid: boolean;
  reasons: string[];
}

export function validatePasswordPolicy(password: string): PasswordValidationResult {
  const reasons: string[] = [];
  if (password.length < 10) {
    reasons.push('Mật khẩu phải có ít nhất 10 ký tự.');
  }
  if (password.length > 128) {
    reasons.push('Mật khẩu không được vượt quá 128 ký tự.');
  }
  if (!/[A-Z]/.test(password)) {
    reasons.push('Mật khẩu phải chứa ít nhất một chữ cái viết hoa (A-Z).');
  }
  if (!/[a-z]/.test(password)) {
    reasons.push('Mật khẩu phải chứa ít nhất một chữ cái viết thường (a-z).');
  }
  if (!/[0-9]/.test(password)) {
    reasons.push('Mật khẩu phải chứa ít nhất một chữ số (0-9).');
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    reasons.push('Mật khẩu phải chứa ít nhất một ký tự đặc biệt.');
  }
  return { valid: reasons.length === 0, reasons };
}

function stripControlChars(value: string): string {
  let result = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    const isAllowedWhitespace = code === 9 || code === 10 || code === 13;
    const isControl = (code >= 0 && code <= 31) || code === 127;
    if (!isControl || isAllowedWhitespace) {
      result += value[i];
    }
  }
  return result;
}

/**
 * Neutralizes HTML/script tags and control characters from plain-text inputs.
 */
export function sanitizePlainText(input: string): string {
  const cleaned = input
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/javascript:/gi, '');
  return stripControlChars(cleaned).trim();
}

export function hasScriptPayload(input: string): boolean {
  return /<\s*script\b|javascript\s*:|on\w+\s*=/i.test(input);
}
