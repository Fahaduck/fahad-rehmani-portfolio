import type { Metadata } from "next";
import Link from "next/link";
import { systems } from "@/lib/site";
import { PageHead, AuditCta } from "@/components/site/chrome";
export const metadata: Metadata = { title: "Systems NexFlow builds", description: "Lead handling, quote follow up, CRM and dashboard, websites, job assignment and custom software, scoped after a free audit.", alternates: { canonical: "https://fahadrehmani.com/systems" } };
export default function Page() {
  return <div className="pb-20">
    <PageHead kicker="Systems" title={<>Built after the audit,<br />not before it.</>} intro="The audit decides which of these you need. Each build starts as a paid pilot on one leak, fixed scope, proven on real work." />
    <section className="px-5 pt-14 sm:px-12">
      {systems.map((s, i) => (
        <Link key={s.slug} href={`/systems/${s.slug}`} className="grid items-baseline gap-2 border-t border-line py-7 hover:bg-white sm:grid-cols-[80px_1fr_1fr_40px] sm:gap-6">
          <span className="font-mono font-bold text-orange">0{i + 1}</span>
          <h2 className="text-[28px] font-extrabold tracking-[-0.03em]">{s.name}</h2>
          <p className="leading-relaxed text-mut">{s.what}</p>
          <span className="hidden text-2xl text-orange sm:block">→</span>
        </Link>
      ))}
      <div className="mt-14"><AuditCta /></div>
    </section>
  </div>;
}
