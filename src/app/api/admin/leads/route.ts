import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getLeads, supabaseReady } from "@/lib/posts-store";
import { clientIp, rateLimit, tooMany } from "@/lib/security";
export async function GET(req: NextRequest) {
  if (!isAdmin(req)) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  const rl = rateLimit(`admin-leads:${clientIp(req)}`, 60, 10 * 60 * 1000);
  if (!rl.ok) return tooMany(rl.retryAfter);
  return NextResponse.json({ ok: true, supabase: supabaseReady, leads: await getLeads() });
}
