import { NextRequest, NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "crypto";

// Simple admin gate. Set ADMIN_PASSWORD in Vercel env vars.
// On success sets an httpOnly cookie holding a hash of the password,
// never the password itself. This is a lightweight gate for a small
// dashboard, not a full auth system.
function tokenFor(password: string) {
  return createHash("sha256").update("nexflow-admin:" + password).digest("hex");
}

export async function POST(req: NextRequest) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return NextResponse.json(
      { ok: false, error: "ADMIN_PASSWORD not configured on server" },
      { status: 503 }
    );
  }
  let body: { password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const given = Buffer.from(tokenFor(String(body.password || "")));
  const want = Buffer.from(tokenFor(expected));
  if (given.length !== want.length || !timingSafeEqual(given, want)) {
    return NextResponse.json({ ok: false, error: "wrong password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set("nexflow_admin", tokenFor(expected), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}

export async function GET(req: NextRequest) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return NextResponse.json({ ok: false, configured: false });
  const cookie = req.cookies.get("nexflow_admin")?.value || "";
  return NextResponse.json({ ok: cookie === tokenFor(expected), configured: true });
}
