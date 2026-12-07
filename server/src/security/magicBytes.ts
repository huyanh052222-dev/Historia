export interface DetectedImageType {
  ext: 'png' | 'jpg' | 'webp';
  mime: 'image/png' | 'image/jpeg' | 'image/webp';
}

export const MAX_AVATAR_BYTES = 2 * 1024 * 1024; // 2 MB

/**
 * Inspects actual file header magic bytes instead of trusting Content-Type or filename extension.
 * Only permits PNG, JPEG, and WebP. Explicitly rejects SVG, HTML, scripts, and spoofed files.
 */
export function detectSafeImageMagicBytes(buffer: Buffer): DetectedImageType | null {
  if (!buffer || buffer.length < 12 || buffer.length > MAX_AVATAR_BYTES) {
    return null;
  }

  // Reject any text/XML/SVG/HTML preamble right away
  const headText = buffer.subarray(0, Math.min(buffer.length, 256)).toString('utf8').trimStart();
  if (
    headText.startsWith('<svg') ||
    headText.startsWith('<?xml') ||
    headText.startsWith('<!DOCTYPE') ||
    headText.startsWith('<html') ||
    headText.startsWith('<script')
  ) {
    return null;
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' };
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' };
  }

  // WebP: RIFF....WEBP
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return { ext: 'webp', mime: 'image/webp' };
  }

  return null;
}
