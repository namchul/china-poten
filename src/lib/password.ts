import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/**
 * 데모 모드(메모리 저장)에서만 쓰는 비밀번호 해시.
 * Supabase 모드에서는 pgcrypto(bcrypt)로 DB 안에서 해시한다 (supabase/schema.sql 참고).
 */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 32).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hash] = parts;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, salt, 32);
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}
