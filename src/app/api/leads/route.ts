import { NextRequest, NextResponse } from "next/server";
import { saveLead } from "@/lib/posts-store";
import { clean, clientIp, isEmail, logEvent, rateLimit, tooMany } from "@/lib/security";

// Audit lead intake. Rate limited, validated, idempotent:
// resubmitting with the same Idempotency-Key (or body key) stores once.
export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  const rl = rateLimit(`leads:${ip}`, 5, 10 * 60 * 1000);
  if (!rl.ok) return tooMany(rl.retryAfter);
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 }); }
  if (clean(body.company_url, 200)) return NextResponse.json({ ok: true }); // honeypot: silently drop bots
  const name = clean(body.name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const pain = clean(body.pain, 4000);
  if (!name || !isEmail(email) || pain.length < 3) {
    return NextResponse.json({ ok: false, error: "name, valid email and a short description are required" }, { status: 400 });
  }
  const idempotencyKey = clean(req.headers.get("idempotency-key") || body.idempotencyKey, 128) || undefined;
  const lead = {
    name, business: clean(body.business, 160), email,
    website: clean(body.website, 300), pain,
    at: new Date().toISOString(), source: "nexflow-audit-form", idempotencyKey,
  };
  try {
    const result = await saveLead(lead);
    logEvent("info", "lead_received", { duplicate: result.duplicate });
    return NextResponse.json({ ok: true, duplicate: result.duplicate });
  } catch (e) {
    logEvent("error", "lead_store_failed", { message: e instanceof Error ? e.message : "unknown" });
    return NextResponse.json({ ok: false, error: "storage failed, email fahad@fahadrehmani.com instead" }, { status: 502 });
  }
}
