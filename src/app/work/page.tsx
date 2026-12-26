import type { Metadata } from "next";
import Link from "next/link";
import { work } from "@/lib/site";
import { PageHead, AuditCta } from "@/components/site/chrome";
export const metadata: Metadata = { title: "Work", description: "Real work, labelled for what it is. Logistics CRM, live client work, labelled demos, free tools.", alternates: { canonical: "https://fahadrehmani.com/work" } };
export default function Page() {
  return <div className="pb-20">
    <PageHead kicker="Selected work" title={<>Work, labelled<br />for what it is.</>} intro="Results belong to clients, so this page lists what was built and how, without invented percentages. Demos are marked as demos." />
    <section className="px-5 pt-14 sm:px-12">
      {work.map((w, i) => (
        <Link key={w.slug} href={`/work/${w.slug}`} className="grid items-baseline gap-2 border-t border-line py-7 hover:bg-white sm:grid-cols-[80px_1fr_1fr_160px_40px] sm:gap-6">
          <span className="font-mono font-bold text-orange">0{i + 1}</span>
          <h2 className="text-[28px] font-extrabold tracking-[-0.03em]">{w.name}</h2>
          <p className="leading-relaxed text-mut">{w.what}</p>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-mut">{w.kind}</span>
          <span className="hidden text-2xl text-orange sm:block">→</span>
        </Link>
      ))}
      <div className="mt-14"><AuditCta /></div>
    </section>
  </div>;
}
