"use client";
import { useEffect, useState } from "react";
import { blogPosts } from "@/lib/data/blog-posts";

type Lead = { name?: string; business?: string; email?: string; pain?: string; at?: string };

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    fetch("/api/admin/login")
      .then((r) => r.json())
      .then((d) => setAuthed(!!d.ok))
      .catch(() => setAuthed(false));
    try {
      setLeads(JSON.parse(localStorage.getItem("nexflow_leads") || "[]"));
    } catch {}
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) setAuthed(true);
    else {
      const d = await res.json().catch(() => ({}));
      setError(d.error || "Login failed");
    }
  }

  if (authed === null)
    return <main className="min-h-screen bg-[#FAF7F2] p-10 text-[#0F1F3D]">Checking session...</main>;

  if (!authed)
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0F1F3D] p-6">
        <form onSubmit={login} className="w-full max-w-sm bg-[#FAF7F2] p-8">
          <h1 className="text-xl font-bold text-[#0F1F3D]">NexFlow Admin</h1>
          <p className="mt-2 text-sm text-[#0F1F3D]/70">
            Password is the ADMIN_PASSWORD environment variable set in Vercel.
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="mt-5 w-full border border-[#0F1F3D]/20 px-4 py-3"
          />
          {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
          <button className="mt-5 w-full bg-[#2563EB] px-6 py-3 font-semibold text-white">
            Sign in
          </button>
        </form>
      </main>
    );

  return (
    <main className="min-h-screen bg-[#FAF7F2] p-6 text-[#0F1F3D] md:p-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold">NexFlow Admin</h1>
        <p className="mt-2 opacity-75">
          Blog content lives in code for speed and SEO. Publish by adding a post to
          src/lib/data/blog-posts.ts and deploying. See README-NEXFLOW.md.
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-bold">Audit leads (this browser)</h2>
          <p className="mt-1 text-sm opacity-70">
            Form submissions also POST to /api/leads. In production they are logged server side
            until a database is wired. This list reads localStorage submissions from this browser.
          </p>
          {leads.length === 0 ? (
            <p className="mt-4 bg-white p-5 text-sm opacity-75">No leads recorded in this browser yet.</p>
          ) : (
            <div className="mt-4 grid gap-3">
              {leads.map((l, i) => (
                <article key={i} className="bg-white p-5 text-sm">
                  <strong>{l.name}</strong> · {l.business} · {l.email}
                  <p className="mt-1 opacity-80">{l.pain}</p>
                  <p className="mt-1 text-xs opacity-50">{l.at}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">Blog posts ({blogPosts.length})</h2>
          <div className="mt-4 grid gap-3">
            {blogPosts.map((p) => (
              <article key={p.slug} className="flex flex-wrap justify-between gap-2 bg-white p-5 text-sm">
                <div>
                  <strong>{p.title}</strong>
                  <p className="opacity-60">/blog/{p.slug} · {p.category} · {p.publishedAt}</p>
                </div>
                <a className="font-semibold text-[#2563EB]" href={`/blog/${p.slug}`}>View</a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 bg-[#0F1F3D] p-6 text-[#FAF7F2]">
          <h2 className="font-bold">Publishing checklist</h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm opacity-90">
            <li>Add post object to src/lib/data/blog-posts.ts, category AI Automation for NexFlow articles.</li>
            <li>Include FAQ section and internal link to /nexflow in content.</li>
            <li>Run npm run build, fix errors, deploy on Vercel.</li>
            <li>Check sitemap.xml includes the new slug, request indexing in Search Console.</li>
          </ol>
          <h2 className="mt-8 font-bold">AdSense checklist</h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm opacity-90">
            <li>Site live on fahadrehmani.com with SSL, privacy and terms pages reachable from footer.</li>
            <li>Original posts only, author byline and date on each, no thin or copied pages.</li>
            <li>Apply in Google AdSense with the live domain, add ads.txt when Google provides it.</li>
            <li>Approval needs content volume and real traffic. Code alone does not guarantee it.</li>
          </ol>
        </section>
      </div>
    </main>
  );
}
