"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

// Debounced search: filtering runs 250ms after typing stops,
// never on every keystroke. Lists are local, no network requests.
function useDebounced(value: string, ms = 250) {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), ms); return () => clearTimeout(t); }, [value, ms]);
  return v;
}
const inputCls = "w-full border-2 border-ink bg-white px-4 py-3 font-semibold placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-orange sm:max-w-md";

export function ToolsSearch({ tools }: { tools: { slug: string; name: string; what: string }[] }) {
  const [q, setQ] = useState("");
  const dq = useDebounced(q).toLowerCase();
  const shown = useMemo(() => tools.filter((t) => !dq || (t.name + " " + t.what).toLowerCase().includes(dq)), [tools, dq]);
  return <>
    <label className="mb-8 block"><span className="sr-only">Search tools</span>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tools, e.g. invoice" className={inputCls} /></label>
    {shown.map((t) => {
      const i = tools.indexOf(t);
      return <Link key={t.slug} href={`/tools/${t.slug}`} className="grid items-baseline gap-2 border-t border-line py-6 hover:bg-white sm:grid-cols-[70px_1fr_1fr_40px] sm:gap-6">
        <span className="font-mono font-bold text-orange">{String(i + 1).padStart(2, "0")}</span>
        <h2 className="text-[26px] font-extrabold tracking-[-0.03em]">{t.name}</h2>
        <p className="leading-relaxed text-mut">{t.what}</p>
        <span className="hidden text-2xl text-orange sm:block">→</span>
      </Link>;
    })}
    {shown.length === 0 && <div className="border-t border-line py-10">
      <p className="text-xl font-extrabold">No tool matches “{q}”.</p>
      <p className="mt-2 text-mut">Try “invoice”, “quote” or “review”, or clear the search to see all {tools.length} tools.</p>
      <button onClick={() => setQ("")} className="mt-4 border-2 border-ink px-5 py-2.5 font-extrabold hover:bg-ink hover:text-bone">Clear search</button>
    </div>}
  </>;
}

export type PostSummary = { slug: string; title: string; category?: string; publishedAt?: string; readingTime?: string; excerpt?: string };
export function BlogSearch({ posts }: { posts: PostSummary[] }) {
  const [q, setQ] = useState("");
  const dq = useDebounced(q).toLowerCase();
  const shown = useMemo(() => posts.filter((p) => !dq || (p.title + " " + (p.category || "") + " " + (p.excerpt || "")).toLowerCase().includes(dq)), [posts, dq]);
  return <>
    <label className="mb-8 block"><span className="sr-only">Search articles</span>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className={inputCls} /></label>
    {shown.map((p) => {
      const i = posts.indexOf(p);
      return <Link key={p.slug} href={`/blog/${p.slug}`} className="grid items-baseline gap-2 border-t border-line py-7 hover:bg-white sm:grid-cols-[70px_1fr_1fr_40px] sm:gap-6">
        <span className="font-mono font-bold text-orange">0{i + 1}</span>
        <span><h2 className="text-[26px] font-extrabold leading-tight tracking-[-0.03em]">{p.title}</h2>
          <span className="mt-2 block font-mono text-xs uppercase tracking-[0.12em] text-mut">{p.category} / {p.publishedAt} / {p.readingTime} / Fahad Rehmani</span></span>
        <p className="leading-relaxed text-mut">{p.excerpt}</p>
        <span className="hidden text-2xl text-orange sm:block">→</span>
      </Link>;
    })}
    {posts.length === 0 && <div className="border-t border-line py-10">
      <p className="text-xl font-extrabold">No articles published yet.</p>
      <p className="mt-2 text-mut">Use the free tools meanwhile, or request the audit and get the leaks in writing.</p>
    </div>}
    {posts.length > 0 && shown.length === 0 && <div className="border-t border-line py-10">
      <p className="text-xl font-extrabold">No article matches “{q}”.</p>
      <button onClick={() => setQ("")} className="mt-4 border-2 border-ink px-5 py-2.5 font-extrabold hover:bg-ink hover:text-bone">Clear search</button>
    </div>}
  </>;
}
