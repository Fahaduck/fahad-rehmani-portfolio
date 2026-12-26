"use client";
import { useCallback, useEffect, useState } from "react";
import { NexFlowLogo } from "@/components/nexflow/logo";

type Post = {
  slug: string; title: string; subtitle?: string; excerpt?: string; category?: string;
  tags?: string[]; publishedAt?: string; content: string; status?: string; featured?: boolean;
};
type Lead = { name?: string; business?: string; email?: string; website?: string; pain?: string; at?: string };

const inp = "w-full border border-ink/30 bg-white px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-orange";
const lbl = "mb-1.5 block text-sm font-bold";
const categories = ["AI Automation", "AI Audit", "Lead Handling", "Quotations and Jobs", "Follow Ups", "Reviews", "Systems for Trades"];
const empty: Post = { slug: "", title: "", subtitle: "", excerpt: "", category: "AI Automation", tags: [], content: "", status: "draft" };

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [configured, setConfigured] = useState(true);
  const [username, setUsername] = useState("fahad");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"posts" | "leads">("posts");
  const [posts, setPosts] = useState<Post[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [supabase, setSupabase] = useState(false);
  const [form, setForm] = useState<Post>(empty);
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    const [pr, lr] = await Promise.all([fetch("/api/admin/posts"), fetch("/api/admin/leads")]);
    if (pr.ok) { const d = await pr.json(); setPosts(d.posts || []); setSupabase(!!d.supabase); }
    if (lr.ok) { const d = await lr.json(); setLeads(d.leads || []); }
  }, []);

  useEffect(() => {
    fetch("/api/admin/login").then((r) => r.json()).then((d) => { setAuthed(!!d.ok); setConfigured(d.configured !== false); if (d.ok) load(); }).catch(() => setAuthed(false));
  }, [load]);

  async function login(e: React.FormEvent) {
    e.preventDefault(); setError("");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
    if (res.ok) { setAuthed(true); load(); }
    else { const d = await res.json().catch(() => ({})); setError(d.error || "Login failed"); }
  }

  async function save(status: string) {
    setNotice("");
    const slug = form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const res = await fetch("/api/admin/posts", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, slug, status, tags: (form.tags || []).join(",") }),
    });
    const d = await res.json().catch(() => ({}));
    if (res.ok) { setNotice(status === "published" ? `Published: /blog/${slug}` : `Draft saved: ${slug}`); setForm(empty); load(); }
    else setNotice(d.error || "Save failed");
  }

  async function remove(slug: string) {
    if (!confirm(`Delete stored post "${slug}"? Seed posts return to their compiled version.`)) return;
    await fetch(`/api/admin/posts?slug=${encodeURIComponent(slug)}`, { method: "DELETE" });
    load();
  }

  if (authed === null) return <main className="min-h-screen bg-bone p-10 text-ink">Checking session...</main>;

  if (!authed) return (
    <main className="flex min-h-screen items-center justify-center bg-ink p-6">
      <form onSubmit={login} className="w-full max-w-sm bg-bone p-8">
        <NexFlowLogo />
        <h1 className="mt-6 text-2xl font-black tracking-[-0.03em]">Admin</h1>
        <p className="mt-2 text-sm leading-relaxed text-mut">
          {configured ? "Sign in with the admin username and password configured in Vercel env." : "Admin credentials are not set on the server yet. Add ADMIN_USERNAME and ADMIN_PASSWORD_HASH in Vercel, then redeploy."}
        </p>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Admin username" autoComplete="username" className={`${inp} mt-5`} />
        <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Admin password" className={`${inp} mt-5`} />
        {error && <p className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
        <button className="mt-5 w-full bg-ink px-6 py-3.5 font-extrabold text-bone hover:bg-orange hover:text-white">Sign in</button>
      </form>
    </main>
  );

  return (
    <main className="min-h-screen bg-bone px-5 py-10 text-ink sm:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-6">
          <div>
            <NexFlowLogo />
            <h1 className="mt-4 text-4xl font-black tracking-[-0.04em]">Admin</h1>
            <p className="mt-1 text-mut">Storage: {supabase ? "Supabase connected" : "local data file fallback. On Vercel, set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY for durable posts and leads."}</p>
          </div>
          <div className="flex gap-3">
            {(["posts", "leads"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`border-2 border-ink px-5 py-2.5 font-extrabold capitalize ${tab === t ? "bg-ink text-bone" : "hover:bg-ink hover:text-bone"}`}>
                {t} {t === "posts" ? `(${posts.length})` : `(${leads.length})`}
              </button>
            ))}
            <button onClick={async () => { await fetch("/api/admin/login", { method: "DELETE" }); setAuthed(false); }} className="border-2 border-ink px-5 py-2.5 font-extrabold hover:bg-orange hover:text-white">Sign out</button>
          </div>
        </div>

        {tab === "leads" ? (
          <section className="pt-8">
            {leads.length === 0
              ? <p className="border border-line bg-white p-6 text-mut">No leads stored yet. Audit form submissions land here once Supabase is connected, or in data/leads.json in dev.</p>
              : leads.map((l, i) => (
                <article key={i} className="border-b border-line bg-white p-6">
                  <p><strong>{l.name}</strong> · {l.business} · <a className="font-bold text-orange" href={`mailto:${l.email}`}>{l.email}</a>{l.website ? ` · ${l.website}` : ""}</p>
                  <p className="mt-2 leading-relaxed text-mut">{l.pain}</p>
                  <p className="mt-2 font-mono text-xs text-mut">{l.at}</p>
                </article>
              ))}
          </section>
        ) : (
          <div className="grid gap-12 pt-8 lg:grid-cols-2">
            <section>
              <h2 className="text-2xl font-black tracking-[-0.02em]">{form.slug && posts.some((p) => p.slug === form.slug) ? "Edit post" : "New post"}</h2>
              <div className="mt-5 space-y-4">
                <div><label className={lbl}>Title</label><input className={inp} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className={lbl}>Slug (blank = from title)</label><input className={inp} value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></div>
                  <div><label className={lbl}>Category</label>
                    <select className={inp} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                      {categories.map((c) => <option key={c}>{c}</option>)}
                    </select></div>
                </div>
                <div><label className={lbl}>Subtitle</label><input className={inp} value={form.subtitle || ""} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} /></div>
                <div><label className={lbl}>Excerpt (blank = auto)</label><textarea rows={2} className={inp} value={form.excerpt || ""} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} /></div>
                <div><label className={lbl}>Tags, comma separated</label><input className={inp} value={(form.tags || []).join(", ")} onChange={(e) => setForm({ ...form, tags: e.target.value.split(",").map((s) => s.trim()) })} /></div>
                <div><label className={lbl}>Content, markdown (## headings, - lists, **bold**, [links](/audit))</label>
                  <textarea rows={16} className={`${inp} font-mono text-sm`} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder={"## First heading\n\nWrite the article here. Original, specific, no invented numbers."} /></div>
                {notice && <p className="border border-line bg-white p-4 font-semibold">{notice}</p>}
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => save("published")} className="bg-ink px-6 py-3 font-extrabold text-bone hover:bg-orange hover:text-white">Publish</button>
                  <button onClick={() => save("draft")} className="border-2 border-ink px-6 py-3 font-extrabold hover:bg-ink hover:text-bone">Save draft</button>
                  <button onClick={() => setForm(empty)} className="px-4 py-3 font-extrabold text-orange">Clear</button>
                </div>
              </div>
            </section>
            <section>
              <h2 className="text-2xl font-black tracking-[-0.02em]">Posts ({posts.length})</h2>
              <div className="mt-5">
                {posts.map((p) => (
                  <article key={p.slug} className="border-b border-line py-5">
                    <p className="font-extrabold leading-snug">{p.title}</p>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-mut">/blog/{p.slug} · {p.category} · {p.status || "published"}</p>
                    <div className="mt-3 flex gap-4 text-sm font-extrabold">
                      <button className="text-orange" onClick={() => setForm({ ...empty, ...p })}>Edit</button>
                      <a className="text-orange" href={`/blog/${p.slug}`} target="_blank" rel="noreferrer">View</a>
                      <button className="text-red-700" onClick={() => remove(p.slug)}>Delete stored</button>
                    </div>
                  </article>
                ))}
              </div>
              <div className="mt-10 bg-ink p-6 text-bone">
                <h3 className="font-black">Publishing rules</h3>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed opacity-90">
                  <li>Original articles only. Worked examples labelled as examples.</li>
                  <li>No invented numbers, clients, testimonials or results.</li>
                  <li>One clear next step per article, usually the free audit.</li>
                  <li>AdSense: ads belong on blog and tool pages, never on audit or booking pages.</li>
                </ol>
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
