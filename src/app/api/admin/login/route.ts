import { NextRequest, NextResponse } from "next/server";
import { adminConfigured, isAdmin, sessionToken, verifyCredentials } from "@/lib/admin-auth";
import { clean, clientIp, logEvent, rateLimit, tooMany } from "@/lib/security";

export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  const rl = rateLimit(`login:${ip}`, 5, 15 * 60 * 1000);
  if (!rl.ok) { logEvent("warn", "admin_login_rate_limited", { ip }); return tooMany(rl.retryAfter); }
  if (!adminConfigured()) return NextResponse.json({ ok: false, error: "Admin credentials not configured on server. Set ADMIN_USERNAME and ADMIN_PASSWORD_HASH in Vercel env." }, { status: 503 });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  const username = clean(body.username, 64);
  const password = String(body.password || "").slice(0, 256);
  if (!verifyCredentials(username, password)) {
    logEvent("warn", "admin_login_failed", { ip });
    return NextResponse.json({ ok: false, error: "wrong username or password" }, { status: 401 });
  }
  logEvent("info", "admin_login_ok", { ip });
  const res = NextResponse.json({ ok: true, role: "admin" });
  res.cookies.set("nexflow_admin", sessionToken(), {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production",
    path: "/", maxAge: 60 * 60 * 12,
  });
  return res;
}
export async function GET(req: NextRequest) {
  return NextResponse.json({ ok: isAdmin(req), configured: adminConfigured(), role: isAdmin(req) ? "admin" : null });
}
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set("nexflow_admin", "", { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 0 });
  return res;
}
