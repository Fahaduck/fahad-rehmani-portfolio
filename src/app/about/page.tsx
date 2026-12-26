import type { Metadata } from "next";
import Image from "next/image";
import { PageHead, AuditCta } from "@/components/site/chrome";
export const metadata: Metadata = { title: "About Fahad Rehmani", description: "Web developer and AI automation builder, three years in the field, founder of NexFlow.", alternates: { canonical: "https://fahadrehmani.com/about" } };
const rows = [
  ["How I work", "Audit first. I map how leads, quotes, jobs and follow ups move through your business, rank the leaks by cost, then build the fix for the worst one as a paid pilot."],
  ["What I have built", "A CRM and operations dashboard for a logistics company, live client work delivered in phases, labelled demo systems, and the automation systems I run for my own work every week."],
  ["What I will not do", "Sell you a tool before the audit, quote a price before scope is written, or show you numbers I cannot defend. If a claim has no source, it does not go on this site."],
  ["Tools of the trade", "Next.js, React, TypeScript, Tailwind, Node, PostgreSQL, workflow automation, and AI models wired into real business processes with human approval where it matters."],
];
export default function Page() {
  return <div className="pb-20">
    <PageHead kicker="About" title={<>Fahad<br /><span className="outline-text">Rehmani</span></>} intro="Web developer and AI automation builder, three years in the field, based in Bahawalpur, Pakistan. I founded NexFlow because small businesses keep buying tools before anyone checks where their work actually stalls." />
    <section className="grid gap-10 px-5 pt-14 sm:px-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
      <div>
        <Image src="/fahad-portrait.jpg" alt="Fahad Rehmani" width={1080} height={1080} loading="lazy" sizes="(max-width: 768px) 100vw, 50vw" className="h-[520px] w-full object-cover object-[center_20%] grayscale-[15%]" />
        <div className="bg-ink px-5 py-4 text-bone"><b className="text-orange">Founder, NexFlow</b><span className="ml-4 font-mono text-xs">You deal with me directly</span></div>
      </div>
      <div>
        {rows.map(([t, d]) => (
          <div key={t} className="border-t border-line py-6">
            <h2 className="text-2xl font-extrabold tracking-[-0.02em]">{t}</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-mut">{d}</p>
          </div>
        ))}
        <div className="mt-10"><AuditCta /></div>
      </div>
    </section>
  </div>;
}
