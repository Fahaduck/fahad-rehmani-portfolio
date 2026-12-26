import { promises as fs } from "fs";
import path from "path";
import { blogPosts } from "@/lib/data/blog-posts";
import type { BlogPost } from "@/types/blog";
import { logEvent } from "@/lib/security";

// Blog storage, in priority order:
// 1. Supabase (set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in Vercel).
//    Table: posts (slug text primary key, data jsonb, status text, updated_at timestamptz)
//    Table: leads (id bigint generated always as identity, data jsonb, created_at timestamptz default now())
// 2. Local data/posts.json file (dev, or any host with a writable disk).
// 3. Seed posts compiled in src/lib/data/blog-posts.ts (always present).
// Admin edits override seed posts with the same slug.

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
export const supabaseReady = Boolean(SUPABASE_URL && SUPABASE_KEY);

// Simple circuit breaker: after 3 consecutive Supabase failures, skip
// Supabase for 60s and serve fallbacks instead of hanging every request.
let sbFailures = 0; let sbOpenUntil = 0;
export function supabaseCircuitOpen() { return Date.now() < sbOpenUntil; }
async function sb(pathname: string, init: RequestInit = {}) {
  if (supabaseCircuitOpen()) throw new Error("supabase circuit open");
  // Supabase PostgREST is a parameterized REST API: values travel as
  // JSON / URL-encoded filters, never string-built SQL, so there is no
  // SQL injection surface here. Service role key stays server-side.
  let res: Response;
  try {
    res = await fetch(`${SUPABASE_URL}/rest/v1/${pathname}`, {
    signal: AbortSignal.timeout(5000),
    ...init,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation,resolution=merge-duplicates",
      ...(init.headers || {}),
    },
    cache: "no-store",
    });
  } catch (e) {
    sbFailures += 1;
    if (sbFailures >= 3) { sbOpenUntil = Date.now() + 60_000; logEvent("error", "supabase_circuit_open", {}); }
    throw e;
  }
  if (!res.ok) {
    sbFailures += 1;
    if (sbFailures >= 3) { sbOpenUntil = Date.now() + 60_000; logEvent("error", "supabase_circuit_open", {}); }
    throw new Error(`supabase ${res.status}: ${await res.text()}`);
  }
  sbFailures = 0;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

const dataDir = path.join(process.cwd(), "data");
const postsFile = path.join(dataDir, "posts.json");
const leadsFile = path.join(dataDir, "leads.json");

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try { return JSON.parse(await fs.readFile(file, "utf8")) as T; } catch { return fallback; }
}
async function writeJson(file: string, value: unknown) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, 2));
}

export async function getStoredPosts(): Promise<BlogPost[]> {
  if (supabaseReady) {
    try {
      const rows = await sb("posts?select=data&order=updated_at.desc");
      return (rows || []).map((r: { data: BlogPost }) => r.data);
    } catch (e) { logEvent("error", "supabase_posts_read_failed", { message: e instanceof Error ? e.message : "unknown" }); }
  }
  return readJson<BlogPost[]>(postsFile, []);
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const stored = await getStoredPosts();
  const bySlug = new Map<string, BlogPost>();
  for (const p of blogPosts) bySlug.set(p.slug, { ...p, status: p.status || "published" });
  for (const p of stored) bySlug.set(p.slug, p);
  return [...bySlug.values()];
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  return (await getAllPosts()).filter((p) => (p.status || "published") === "published");
}

export async function savePost(post: BlogPost): Promise<void> {
  if (supabaseReady) {
    await sb("posts", { method: "POST", body: JSON.stringify({ slug: post.slug, data: post, status: post.status || "draft", updated_at: new Date().toISOString() }) });
    return;
  }
  const stored = await readJson<BlogPost[]>(postsFile, []);
  const next = stored.filter((p) => p.slug !== post.slug);
  next.unshift(post);
  await writeJson(postsFile, next);
}

export async function deletePost(slug: string): Promise<void> {
  if (supabaseReady) {
    await sb(`posts?slug=eq.${encodeURIComponent(slug)}`, { method: "DELETE" });
    return;
  }
  const stored = await readJson<BlogPost[]>(postsFile, []);
  await writeJson(postsFile, stored.filter((p) => p.slug !== slug));
}

export type Lead = { name: string; business?: string; email: string; website?: string; pain: string; at: string; source?: string; idempotencyKey?: string };

const seenLeadKeys = new Set<string>();
export async function saveLead(lead: Lead): Promise<{ duplicate: boolean }> {
  const key = lead.idempotencyKey;
  if (key && seenLeadKeys.has(key)) return { duplicate: true };
  if (supabaseReady && !supabaseCircuitOpen()) {
    if (key) {
      const existing = await sb(`leads?select=id&data->>idempotencyKey=eq.${encodeURIComponent(key)}&limit=1`).catch(() => null);
      if (Array.isArray(existing) && existing.length > 0) { seenLeadKeys.add(key); return { duplicate: true }; }
    }
    await sb("leads", { method: "POST", body: JSON.stringify({ data: lead }) });
    if (key) seenLeadKeys.add(key);
    return { duplicate: false };
  }
  if (process.env.NODE_ENV === "production") {
    // Vercel filesystem is ephemeral. Without Supabase, structured log only.
    logEvent("info", "lead_no_database", { email: lead.email, business: lead.business || "" });
    if (key) seenLeadKeys.add(key);
    return { duplicate: false };
  }
  const existing = await readJson<Lead[]>(leadsFile, []);
  if (key && existing.some((l) => l.idempotencyKey === key)) return { duplicate: true };
  existing.push(lead);
  await writeJson(leadsFile, existing);
  if (key) seenLeadKeys.add(key);
  return { duplicate: false };
}

export async function getLeads(): Promise<Lead[]> {
  if (supabaseReady) {
    try {
      const rows = await sb("leads?select=data&order=created_at.desc&limit=200");
      return (rows || []).map((r: { data: Lead }) => r.data);
    } catch (e) { logEvent("error", "supabase_leads_read_failed", { message: e instanceof Error ? e.message : "unknown" }); return []; }
  }
  return (await readJson<Lead[]>(leadsFile, [])).slice().reverse();
}
