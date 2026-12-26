import { NextResponse } from "next/server";
import { supabaseReady } from "@/lib/posts-store";
import { adminConfigured } from "@/lib/admin-auth";
export const dynamic = "force-dynamic";
// Liveness + config presence only. No secrets, no versions.
export async function GET() {
  return NextResponse.json({ ok: true, service: "nexflow-site", supabaseConfigured: supabaseReady, adminConfigured: adminConfigured(), time: new Date().toISOString() });
}
