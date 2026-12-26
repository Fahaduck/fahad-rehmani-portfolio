import { createHash, timingSafeEqual } from "crypto";
import { NextRequest } from "next/server";

// Single-admin RBAC: one role ("admin"), one account.
// Credentials from server env only, never the client bundle:
//   ADMIN_USERNAME default "fahad"
//   ADMIN_PASSWORD_HASH sha256 hex of password (preferred)
//   ADMIN_PASSWORD plaintext fallback, local dev only
// sha256 is a fast hash, not Argon2/bcrypt. Acceptable only with a
// long random password plus rate-limited login. Multi-user auth
// would need a real auth provider.
export const ADMIN_ROLE = "admin" as const;
export function adminUsername() { return process.env.ADMIN_USERNAME || "fahad"; }
export function adminConfigured() { return Boolean(process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD); }
export function sha256(v: string) { return createHash("sha256").update(v).digest("hex"); }
function expectedHash(): string {
  if (process.env.ADMIN_PASSWORD_HASH) return process.env.ADMIN_PASSWORD_HASH.toLowerCase();
  if (process.env.ADMIN_PASSWORD) return sha256(process.env.ADMIN_PASSWORD);
  return "";
}
function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a); const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}
export function verifyCredentials(username: string, password: string): boolean {
  const hash = expectedHash();
  if (!hash) return false;
  const userOk = safeEqual(sha256(username), sha256(adminUsername()));
  const passOk = safeEqual(sha256(password), hash);
  return userOk && passOk;
}
export function sessionToken() { return `${ADMIN_ROLE}.${sha256("nexflow-admin:" + adminUsername() + ":" + expectedHash())}`; }
export function sessionRole(req: NextRequest): string | null {
  if (!adminConfigured()) return null;
  const cookie = req.cookies.get("nexflow_admin")?.value || "";
  return safeEqual(cookie, sessionToken()) ? ADMIN_ROLE : null;
}
export function isAdmin(req: NextRequest): boolean { return sessionRole(req) === ADMIN_ROLE; }
export function requireRole(req: NextRequest, role: string): boolean { return sessionRole(req) === role; }
