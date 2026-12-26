import type { Metadata } from "next";
import AuditForm from "@/components/nexflow/audit-form";
import { NexFlowMark } from "@/components/nexflow/logo";
import { BOOKING } from "@/lib/site";
export const metadata: Metadata = { title: "Free AI audit for small business", description: "NexFlow maps your leads, quotes, jobs and follow ups, ranks the leaks by cost, and gives you a written plan. Free, no obligation.", alternates: { canonical: "https://fahadrehmani.com/audit" } };
const steps = [
  ["01", "Map", "How enquiries arrive, who touches them, how quotes are made, how jobs get assigned. Your real process, not the brochure version."],
  ["02", "Rank", "Each leak priced in plain terms from your numbers. Fix this first, this can wait, this is not worth automating at your size."],
  ["03", "Plan", "A written plan: what a paid pilot would prove, what it connects to, and what the complete system would look like after."],
];
export default function Page() {
  return <div className="pb-20">
    <header className="px-5 pt-14 sm:px-12 sm:pt-20">
      <p className="font-mono text-xs uppercase tracking-[0.16em]"><b className="text-orange">Free audit</b></p>
      <h1 className="mt-5 max-w-5xl text-[44px] font-black leading-[0.95] tracking-[-0.045em] sm:text-[76px]">Find the leak before<br />you buy the tool.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#33322f] sm:text-xl">Thirty minutes of mapping, then the findings in writing. If automation is not the answer for a problem, the audit says so.</p>
    </header>
    <section className="grid gap-0 px-5 pt-14 sm:px-12 lg:grid-cols-3">
      {steps.map(([n, t, d]) => (
        <div key={n} className="border border-line p-8 lg:border-r-0 lg:last:border-r">
          <span className="font-mono font-bold text-orange">{n}</span>
          <h2 className="mb-2 mt-3 text-[28px] font-extrabold">{t}</h2>
          <p className="leading-relaxed text-mut">{d}</p>
        </div>
      ))}
    </section>
    <section className="grid gap-12 px-5 pt-16 sm:px-12 lg:grid-cols-2">
      <div>
        <NexFlowMark className="h-14 w-14" />
        <h2 className="mt-6 text-[40px] font-black leading-[0.98] tracking-[-0.04em]">Request the audit.</h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-mut">Tell it plainly. We review your business first and reply with observations, not a generic pitch.</p>
        <p className="mt-6 text-mut">Prefer to talk first? <a href={BOOKING} className="inline-block py-2.5 font-extrabold text-orange underline underline-offset-4">Book a 30 minute intro call</a>.</p>
      </div>
      <div className="border-2 border-ink bg-white p-6 sm:p-9"><AuditForm /></div>
    </section>
  </div>;
}
