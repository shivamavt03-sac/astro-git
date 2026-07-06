/**
 * Minimal single-admin session auth.
 * - Password lives in ADMIN_PASSWORD (env)
 * - Sessions are HMAC-SHA256 signed tokens in an httpOnly cookie
 * - Uses Web Crypto only, so it runs in both Node and Edge middleware
 *
 * Upgrade path (multi-author): swap this module for Auth.js and gate roles
 * with the `Role` enum already present in prisma/schema.prisma.
 */

export const SESSION_COOKIE = 'astro_admin_session';
const SESSION_DAYS = 7;

function secret(): string {
  return process.env.SESSION_SECRET || '';
}

async function hmacHex(key: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey(
    'raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, enc.encode(message));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function authConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.SESSION_SECRET);
}

/** Constant-time password check (both sides pass through HMAC first). */
export async function verifyPassword(input: string): Promise<boolean> {
  if (!authConfigured()) return false;
  const expected = await hmacHex(secret(), process.env.ADMIN_PASSWORD as string);
  const got = await hmacHex(secret(), input);
  return timingSafeEqual(expected, got);
}

export async function createSessionToken(): Promise<string> {
  const exp = Date.now() + SESSION_DAYS * 86400000;
  const sig = await hmacHex(secret(), `admin:${exp}`);
  return `${exp}.${sig}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token || !authConfigured()) return false;
  const [expStr, sig] = token.split('.');
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now() || !sig) return false;
  const expected = await hmacHex(secret(), `admin:${exp}`);
  return timingSafeEqual(expected, sig);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: SESSION_DAYS * 86400
};
