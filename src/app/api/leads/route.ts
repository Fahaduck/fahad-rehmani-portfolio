import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

// Audit lead intake.
// Dev: appends to data/leads.json in the repo (gitignored).
// Production on Vercel: filesystem is ephemeral, so leads are only
// logged. Before real traffic, wire a database (Vercel Postgres,
// Supabase, Turso) or an email/webhook notification here.
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const pain = String(body.pain || "").trim();
  if (!name || !email.includes("@") || !pain) {
    return NextResponse.json({ ok: false, error: "missing fields" }, { status: 400 });
  }
  const lead = {
    name,
    business: String(body.business || "").trim(),
    email,
    website: String(body.website || "").trim(),
    pain,
    at: new Date().toISOString(),
    source: "nexflow-audit-form",
  };
  if (process.env.NODE_ENV !== "production") {
    try {
      const dir = path.join(process.cwd(), "data");
      await fs.mkdir(dir, { recursive: true });
      const file = path.join(dir, "leads.json");
      let existing: unknown[] = [];
      try {
        existing = JSON.parse(await fs.readFile(file, "utf8"));
      } catch {}
      existing.push(lead);
      await fs.writeFile(file, JSON.stringify(existing, null, 2));
    } catch (e) {
      console.error("lead store failed", e);
    }
  } else {
    console.log("NEW NEXFLOW LEAD", JSON.stringify(lead));
  }
  return NextResponse.json({ ok: true });
}
