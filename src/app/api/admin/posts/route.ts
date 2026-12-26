import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getAllPosts, savePost, deletePost, supabaseReady } from "@/lib/posts-store";
import type { BlogPost } from "@/types/blog";
import { clean, clientIp, isSlug, rateLimit, tooMany } from "@/lib/security";

const deny = () => NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });

export async function GET(req: NextRequest) {
  if (!isAdmin(req)) return deny();
  return NextResponse.json({ ok: true, supabase: supabaseReady, posts: await getAllPosts() });
}

function cleanPost(body: Record<string, unknown>): BlogPost | null {
  const slug = String(body.slug || body.title || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
  const title = clean(body.title, 300);
  const content = String(body.content || "").trim().slice(0, 200000);
  if (!slug || !title || !content) return null;
  const words = content.split(/\s+/).length;
  return {
    slug, title,
    subtitle: String(body.subtitle || "").trim(),
    excerpt: String(body.excerpt || content.replace(/[#>*`]/g, "").slice(0, 180)).trim(),
    category: (String(body.category || "AI Automation") as BlogPost["category"]),
    tags: Array.isArray(body.tags) ? body.tags.map(String) : String(body.tags || "").split(",").map((s) => s.trim()).filter(Boolean),
    targetKeywords: Array.isArray(body.targetKeywords) ? body.targetKeywords.map(String) : [],
    publishedAt: String(body.publishedAt || new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })),
    readingTime: `${Math.max(1, Math.round(words / 220))} min read`,
    author: {
      name: "Fahad Rehmani", role: "Founder, NexFlow. AI Consultant and Developer",
      avatar: "/fahad-portrait.jpg",
      bio: "Web developer and AI automation builder with three years in the field. NexFlow audits small businesses, finds the real pain point, and builds the system that fits.",
    },
    image: String(body.image || "/fahad-portrait.jpg"),
    featured: Boolean(body.featured),
    toc: [],
    callout: { title: "Request the free NexFlow audit", text: "We map where work stalls in your business and rank what to automate first. No obligation.", ctaText: "Request free audit" },
    content,
    status: body.status === "published" ? "published" : "draft",
  };
}

export async function POST(req: NextRequest) {
  if (!isAdmin(req)) return deny();
  const rl = rateLimit(`admin-posts:${clientIp(req)}`, 30, 10 * 60 * 1000);
  if (!rl.ok) return tooMany(rl.retryAfter);
  const post = cleanPost(await req.json().catch(() => ({})));
  if (!post) return NextResponse.json({ ok: false, error: "slug, title and content are required" }, { status: 400 });
  try { await savePost(post); } catch (e) {
    return NextResponse.json({ ok: false, error: `storage failed: ${e instanceof Error ? e.message : "unknown"}. On Vercel, set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.` }, { status: 500 });
  }
  return NextResponse.json({ ok: true, post, supabase: supabaseReady });
}
export const PUT = POST;

export async function DELETE(req: NextRequest) {
  if (!isAdmin(req)) return deny();
  const slug = req.nextUrl.searchParams.get("slug") || "";
  if (slug && !isSlug(slug)) return NextResponse.json({ ok: false, error: "invalid slug" }, { status: 400 });
  if (!slug) return NextResponse.json({ ok: false, error: "slug required" }, { status: 400 });
  try { await deletePost(slug); } catch (e) {
    return NextResponse.json({ ok: false, error: `storage failed: ${e instanceof Error ? e.message : "unknown"}` }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
