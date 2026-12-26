import type { Metadata } from "next";
import Link from "next/link";
import { BOOKING, EMAIL } from "@/lib/site";
import { PageHead } from "@/components/site/chrome";
export const metadata: Metadata = { title: "Contact", description: "Book a 30 minute call, email Fahad Rehmani, or request the free NexFlow audit.", alternates: { canonical: "https://fahadrehmani.com/contact" } };
export default function Page() {
  const rows: [string, string, string, string][] = [
    ["Book a call", "30 minutes. I review your business before the call and come with observations, so the time is spent on your problem.", "Cal.com", BOOKING],
    ["Email", `${EMAIL}. Describe the problem and what it costs you. I reply with next steps or an honest no.`, "Direct", `mailto:${EMAIL}`],
    ["Free audit", "The audit maps your leads, quotes, jobs and follow ups, then ranks the leaks. Written plan included, no obligation after.", "Start here", "/audit"],
  ];
  return <div className="pb-20">
    <PageHead kicker="Contact" title="Tell me where work stalls." intro="A missed call problem, quotes nobody chases, jobs assigned by memory. Plain words are fine." />
    <section className="px-5 pt-14 sm:px-12">
      {rows.map(([t, d, k, href]) => (
        <a key={t} href={href} className="grid items-baseline gap-2 border-t border-line py-7 hover:bg-white sm:grid-cols-[280px_1fr_160px_40px] sm:gap-6">
          <h2 className="text-[28px] font-extrabold tracking-[-0.03em]">{t}</h2>
          <p className="leading-relaxed text-mut">{d}</p>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-mut">{k}</span>
          <span className="hidden text-2xl text-orange sm:block">→</span>
        </a>
      ))}
    </section>
  </div>;
}
