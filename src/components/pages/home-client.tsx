import React from "react";
import Link from "next/link";
import Image from "next/image";

const work = [
  { name: "NexFlow", what: "AI consulting practice. Audit first, then build the system the audit points to.", kind: "Founder", href: "/nexflow" },
  { name: "Logistics CRM and dashboard", what: "Custom CRM with an operations dashboard, built for a logistics company.", kind: "Client system", href: "/contact" },
  { name: "Client website, live", what: "WordPress build for a live client, delivered in phases with written sign off.", kind: "Client build", href: "/contact" },
  { name: "Personal systems", what: "Automation and video production tooling I build and run myself, every week.", kind: "Own work", href: "/blog" },
];

const services = [
  { name: "AI audit", what: "Map how leads, quotes, jobs and follow ups move. Find the leak that costs the most. Written plan, ranked." },
  { name: "Automation systems", what: "Lead handling, quotation drafting with human approval, job assignment, follow up engines." },
  { name: "Custom software", what: "CRM, dashboards and private tools shaped around how your team already works." },
  { name: "Websites", what: "Fast sites that feed the system behind them. Enquiries land somewhere useful." },
];

const writing = [
  { title: "AI Audit for Small Business: Find the Leak Before You Buy the Tool", href: "/blog/ai-audit-for-small-business" },
  { title: "Missed Leads Are a Follow Up Problem, Not a Marketing Problem", href: "/blog/missed-leads-follow-up-system" },
  { title: "Quotation to Job Assignment: One Connected System", href: "/blog/quotation-to-job-assignment-automation" },
];

export function HomeClient() {
  return (
    <div className="w-full bg-[#FAF7F2] text-[#0F1F3D]">
      <section className="mx-auto max-w-6xl px-6 pt-36 pb-20 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_340px] lg:items-end">
          <div>
            <h1 className="font-heading text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
              Fahad Rehmani builds systems that stop work leaking.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#0F1F3D]/75 sm:text-xl">
              Web developer and AI automation builder, three years in the field, based in
              Pakistan. I founded NexFlow to audit small businesses first, then build the
              automation or custom software their real pain point needs.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="https://cal.com/fahad-rehmani-6dcwr8/intro-call" className="bg-[#0F1F3D] px-7 py-3.5 font-semibold text-white hover:bg-[#2563EB]">
                Book a 30 minute call
              </a>
              <Link href="/nexflow" className="border border-[#0F1F3D] px-7 py-3.5 font-semibold hover:bg-[#0F1F3D] hover:text-white">
                See NexFlow
              </Link>
            </div>
          </div>
          <figure>
            <Image src="/fahad-portrait.jpg" alt="Fahad Rehmani" width={680} height={850} className="aspect-[4/5] w-full object-cover" priority />
            <figcaption className="border-b-2 border-[#C9A227] py-3 text-sm text-[#0F1F3D]/70">
              Fahad Rehmani, founder of NexFlow. You deal with the builder directly.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-6 pb-20 sm:px-8">
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Work</h2>
        <div className="mt-8 border-t-2 border-[#0F1F3D]">
          {work.map((w) => (
            <Link key={w.name} href={w.href} className="grid gap-2 border-b border-[#0F1F3D]/20 py-6 hover:bg-white sm:grid-cols-[280px_1fr_160px] sm:gap-8">
              <span className="font-heading text-xl font-bold">{w.name}</span>
              <span className="leading-relaxed text-[#0F1F3D]/75">{w.what}</span>
              <span className="text-sm text-[#0F1F3D]/60 sm:text-right">{w.kind}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-8">
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">What I build</h2>
        <div className="mt-8 border-t-2 border-[#0F1F3D]">
          {services.map((s) => (
            <div key={s.name} className="grid gap-2 border-b border-[#0F1F3D]/20 py-6 sm:grid-cols-[280px_1fr] sm:gap-8">
              <span className="font-heading text-xl font-bold">{s.name}</span>
              <span className="max-w-2xl leading-relaxed text-[#0F1F3D]/75">{s.what}</span>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl leading-relaxed text-[#0F1F3D]/75">
          Engagements start with a free audit. A paid pilot proves one fix on real jobs
          before anyone commits to a complete system. Scope and price are agreed in
          writing before work starts.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-8">
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Writing</h2>
        <div className="mt-8 border-t-2 border-[#0F1F3D]">
          {writing.map((a) => (
            <Link key={a.href} href={a.href} className="block border-b border-[#0F1F3D]/20 py-5 font-heading text-lg font-bold hover:text-[#2563EB] sm:text-xl">
              {a.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t-2 border-[#0F1F3D]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
          <h2 className="max-w-3xl font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Tell me where work stalls in your business.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#0F1F3D]/75">
            Book a call, or write to fahad@fahadrehmani.com with the problem in plain
            words. I review your business before the call and come with observations.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="https://cal.com/fahad-rehmani-6dcwr8/intro-call" className="bg-[#C9A227] px-7 py-3.5 font-semibold text-[#0F1F3D] hover:bg-[#0F1F3D] hover:text-white">
              Book a 30 minute call
            </a>
            <a href="mailto:fahad@fahadrehmani.com" className="border border-[#0F1F3D] px-7 py-3.5 font-semibold hover:bg-[#0F1F3D] hover:text-white">
              fahad@fahadrehmani.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
