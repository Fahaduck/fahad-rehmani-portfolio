import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { faqs, systems, tools } from "@/lib/site";
import { AuditCta } from "@/components/site/chrome";

export const metadata: Metadata = {
  title: "NexFlow, AI consultants for small business systems",
  description: "Quotes sent. No reply. Job gone. NexFlow audits where work leaks out of your business, then builds the system that stops it. Free audit, paid pilot, complete system.",
  alternates: { canonical: "https://nexflow.fahadrehmani.com/" },
  openGraph: { title: "NexFlow, audit first", description: "Find the leak before you buy the tool.", url: "https://nexflow.fahadrehmani.com/", siteName: "NexFlow", type: "website" },
};

const leaks = [
  ["LEAK 01", "Enquiries nobody answers", "Missed calls and form fills that sit until the customer rings the next company."],
  ["LEAK 02", "Quotes that go quiet", "The estimate goes out, then silence. No follow up sequence, no owner, no date."],
  ["LEAK 03", "Jobs run from memory", "Assignment, status and invoicing held in one person's head until it breaks."],
];
const ribbon = ["Missed calls", "Quotes gone quiet", "No follow up", "Jobs unassigned", "Reviews unanswered", "Leads in a notebook", "Invoices chased late"];

export default function NexFlowPage() {
  return (
    <div>
      <section className="grid border-b-2 border-ink lg:grid-cols-[1.25fr_.75fr]">
        <div className="px-5 py-10 sm:px-12 sm:py-12">
          <p className="font-mono text-xs uppercase tracking-[0.16em]">For owners of <b className="text-orange">5 to 50 person</b> service businesses</p>
          <h1 className="reveal mt-6 text-[54px] font-black leading-[0.92] tracking-[-0.05em] sm:text-[84px]">
            Quotes sent.<br />No reply.<br /><em className="not-italic text-orange">Job gone.</em>
          </h1>
          <p className="reveal d1 mt-6 max-w-[600px] text-lg leading-relaxed text-[#33322f] sm:text-[21px]">
            You did the work to win the job, then the follow up never happened. NexFlow audits where
            work leaks out of your business, then builds the system that stops it.
          </p>
          <div className="reveal d2 mt-9 max-w-[700px] border-t-2 border-ink">
            {[["01", "Free audit", "Every lead, quote and follow up traced. The leaks, in writing."],
              ["02", "Paid pilot", "One leak fixed first, fixed scope, before anything bigger."],
              ["03", "Complete system", "The full setup, built around how your business runs."]].map(([n, t, d]) => (
              <div key={n} className="grid items-baseline gap-2 border-b border-line py-4 sm:grid-cols-[56px_190px_1fr] sm:gap-4">
                <span className="font-mono font-bold text-orange">{n}</span>
                <h2 className="text-xl font-extrabold">{t}</h2>
                <p className="leading-relaxed text-mut">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8"><AuditCta /></div>
        </div>
        <aside className="relative min-h-[480px] border-t-2 border-ink lg:border-l-2 lg:border-t-0">
          <Image src="/fahad-portrait.jpg" alt="Fahad Rehmani, founder of NexFlow" fill priority className="object-cover object-[center_20%]" />
          <div className="absolute inset-x-0 bottom-0 bg-ink px-6 py-5 text-bone">
            <p className="text-[25px] font-black">Fahad Rehmani</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em]">Founder <b className="text-orange">/</b> 3 years building web and AI systems <b className="text-orange">/</b> You deal with me directly</p>
          </div>
        </aside>
      </section>

      <div className="overflow-hidden bg-ink py-3.5 text-bone" aria-hidden="true">
        <div className="ribbon-track font-mono text-[13px] uppercase tracking-[0.1em]">
          {[...ribbon, ...ribbon].map((w, i) => <span key={i}>{w} <b className="text-orange">×</b></span>)}
        </div>
      </div>

      <section className="px-5 py-14 sm:px-12 sm:py-[72px]">
        <h2 className="text-[40px] font-black leading-[0.98] tracking-[-0.045em] sm:text-[58px]">Where the work<br />actually leaks.</h2>
        <p className="mb-10 mt-4 max-w-[680px] text-lg leading-relaxed text-mut">Not marketing. Not your team. The gaps between enquiry, quote, follow up and job. The audit checks all three before anyone pitches you a tool.</p>
        <div className="grid border-2 border-ink lg:grid-cols-3">
          {leaks.map(([n, t, d]) => (
            <div key={n} className="border-b border-line p-8 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
              <span className="font-mono font-bold text-orange">{n}</span>
              <h3 className="mb-2.5 mt-3.5 text-[25px] font-extrabold tracking-[-0.02em]">{t}</h3>
              <p className="leading-relaxed text-mut">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink px-5 py-14 text-bone sm:px-12 sm:py-[72px]">
        <h2 className="text-[40px] font-black leading-[0.98] tracking-[-0.045em] sm:text-[58px]">Systems we build<br />after the audit.</h2>
        <p className="mb-10 mt-4 max-w-[680px] text-lg leading-relaxed text-[#b9b4aa]">The audit decides. These are the builds that usually follow, scoped to the leak we found.</p>
        <div className="grid border-t border-[#333] lg:grid-cols-2">
          {systems.map((s) => (
            <Link key={s.slug} href={`/systems/${s.slug}`} className="border-b border-[#333] py-7 pr-7">
              <h3 className="text-[26px] font-extrabold">{s.name} <span className="text-orange">→</span></h3>
              <p className="mt-2 max-w-[480px] leading-relaxed text-[#b9b4aa]">{s.what}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-5 py-14 sm:px-12 sm:py-[72px]">
        <h2 className="text-[40px] font-black leading-[0.98] tracking-[-0.045em] sm:text-[58px]">Free tools.<br />Use them now.</h2>
        <p className="mb-8 mt-4 max-w-[680px] text-lg leading-relaxed text-mut">No account, no email gate. Each tool answers one question in your browser.</p>
        <ul>
          {tools.slice(0, 4).map((t) => (
            <li key={t.slug} className="border-t border-line py-5">
              <Link href={`/tools/${t.slug}`} className="flex justify-between gap-6 text-xl font-bold hover:text-orange">
                <span>{t.name}<small className="mt-1 block text-[15px] font-medium text-mut">{t.what}</small></span>
                <span className="text-2xl text-orange">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/tools" className="mt-4 inline-flex min-h-[44px] items-center font-extrabold text-orange">All eight tools →</Link>
      </section>

      <section className="border-t-2 border-ink px-5 py-14 sm:px-12 sm:py-[72px]">
        <h2 className="mb-8 text-[40px] font-black tracking-[-0.045em] sm:text-[58px]">Straight answers.</h2>
        <ul>
          {faqs.slice(0, 4).map((f) => (
            <li key={f.q} className="border-t border-line py-5">
              <h3 className="text-xl font-bold">{f.q}</h3>
              <p className="mt-1.5 max-w-[640px] leading-relaxed text-mut">{f.a}</p>
            </li>
          ))}
        </ul>
        <Link href="/faq" className="mt-4 inline-flex min-h-[44px] items-center font-extrabold text-orange">All questions →</Link>
        <div className="mt-12"><AuditCta /></div>
      </section>
    </div>
  );
}
