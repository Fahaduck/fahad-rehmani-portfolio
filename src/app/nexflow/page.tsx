
import type { Metadata } from "next";
import Image from "next/image";
import AuditForm from "@/components/nexflow/audit-form";
import AuditDashboard from "@/components/nexflow/audit-dashboard";
import { NexFlowLogo, NexFlowMark } from "@/components/nexflow/logo";

const BOOKING = "https://cal.com/fahad-rehmani-6dcwr8/intro-call";

export const metadata: Metadata = {
  title: "NexFlow | AI Consultants for Small Business Automation",
  description:
    "NexFlow audits your business first, finds the real operational pain point, then builds the AI automation or custom system that fixes it. Free audit, paid pilot, complete systems.",
  alternates: { canonical: "https://nexflow.fahadrehmani.com/" },
  icons: { icon: "/nexflow-icon.svg" },
  openGraph: {
    title: "NexFlow | AI Consultants for Small Business Automation",
    description:
      "Audit first. Then the automation that fits your real pain point: lead handling, quotations, job assignment, follow ups, CRM and custom software.",
    url: "https://nexflow.fahadrehmani.com/",
    siteName: "NexFlow",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "NexFlow | AI Consultants", description: "Audit first. Then the system that fits." },
};

const faqs = [
  { q: "What does NexFlow actually do?", a: "NexFlow is an AI consulting and development company. We audit how your business handles leads, quotes, jobs, follow ups and admin, find the pain point costing you the most, then design and build the automation or custom system that fixes that specific problem." },
  { q: "Are you an AI receptionist company?", a: "No. Answering calls is one tool among many. Some businesses lose money on missed calls, others on slow quotations, unassigned jobs or follow ups that never happen. The audit decides what to build, not a product catalogue." },
  { q: "What happens in the free audit?", a: "We map how work enters your business and where it stalls, quantify the leak in plain terms, and give you a written plan: what to automate first, what it connects to, and what a paid pilot would prove. No obligation to continue." },
  { q: "What is a paid pilot?", a: "A scoped first build that solves one pain point end to end, so you see the system working on real jobs before committing to a complete system. Scope and price are agreed in writing before work starts." },
  { q: "What systems can you build?", a: "AI automation workflows, lead handling and follow up systems, quotation drafting with human approval, job creation and assignment, scheduling and reminders, CRM and custom private software, dashboards, and websites that feed those systems." },
  { q: "Who builds the system?", a: "Fahad Rehmani, founder of NexFlow, a web developer and AI automation builder with three years in the field, including live client work and a CRM and dashboard built for a logistics company. You deal with the builder directly." },
  { q: "How do we start?", a: "Request the free audit on this page or book a 30 minute intro call. We review your business first and come to the call with observations, not a generic pitch." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://nexflow.fahadrehmani.com/#organization",
      name: "NexFlow",
      url: "https://nexflow.fahadrehmani.com/",
      email: "fahad@fahadrehmani.com",
      founder: { "@type": "Person", name: "Fahad Rehmani", jobTitle: "AI Consultant and Developer" },
      description: "AI consulting and development company. Audits small businesses, finds the real operational pain point, builds the automation or custom system that fits.",
    },
    {
      "@type": "Service",
      name: "AI Business Audit and Automation Systems",
      provider: { "@id": "https://nexflow.fahadrehmani.com/#organization" },
      serviceType: "AI consulting, automation workflows, CRM and custom software",
      areaServed: "Worldwide, remote",
      url: "https://nexflow.fahadrehmani.com/",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};


const pains = [
  ["Leads go cold", "Calls, forms and messages land in different places. Nobody owns the reply, so good enquiries wait hours or never get answered."],
  ["Quotes take too long", "Every quotation is typed from scratch. By the time it goes out, the customer has hired whoever answered first."],
  ["Jobs fall between people", "Work is won, then assignment lives in someone's head or a group chat. Stalled jobs surface only when a customer complains."],
  ["Follow ups never happen", "Quotes, invoices and reviews need chasing. Manual chasing loses to the day's emergencies, every time."],
  ["No single view of the business", "Spreadsheets, inboxes and notebooks disagree. Pipeline, workload and cash owed cannot be seen in one place."],
  ["Admin eats skilled hours", "Your best people retype data between tools instead of doing the work customers pay for."],
];

const services = [
  ["Lead handling", "Every call, form and message captured, qualified, routed to the right person, followed up until answered."],
  ["Quotation systems", "Quote drafted from the enquiry in minutes, approved by you, sent, then chased on schedule until accepted or closed."],
  ["Job assignment and scheduling", "Accepted quote becomes a job, assigned by skill and availability, confirmed to customer and crew."],
  ["Follow up engines", "Quotes, invoices, reviews and rebookings chased automatically, in your voice, without your team remembering."],
  ["CRM and custom software", "Private systems built around how your company actually works, with a dashboard your team opens every day."],
  ["Websites that feed the system", "Fast, credible websites wired into lead capture and follow up, so enquiries enter the system the moment they arrive."],
];

const steps = [
  ["Audit", "We map how leads, quotes, jobs and money move through your business today, and where they stall."],
  ["Findings", "The leak in plain terms, and a ranked plan. Fix this first. This can wait. This is not worth automating."],
  ["Paid pilot", "One pain point solved end to end on real work, scoped and priced in writing before we start."],
  ["Complete system", "Pilot proven, we extend into the full operating system: intake, quoting, assignment, follow up, reporting."],
];

const flow = ["Enquiry arrives", "AI qualifies and routes", "Quote drafted, you approve", "Job assigned and confirmed", "Follow ups run themselves"];


const marquee = [
  "Leads go cold",
  "Quotes never chased",
  "Jobs nobody assigned",
  "Follow ups forgotten",
  "Invoices sitting unpaid",
  "Admin eating skilled hours",
  "No single view of the pipeline",
];

export default function NexFlowPage() {
  return (
    <main className="bg-[#FAF7F2] font-sans text-[#0F1F3D] antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{`
        @keyframes nf-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .nf-marquee-track { animation: nf-marquee 30s linear infinite; }
        @keyframes nf-pipeline-dot { 0% { left: 0%; opacity: 0; } 8% { opacity: 1; } 92% { opacity: 1; } 100% { left: calc(100% - 14px); opacity: 0; } }
        .nf-pipeline-dot { animation: nf-pipeline-dot 6s ease-in-out infinite; }
        
        .nf-dash-line { border-top: 2px dashed rgba(201,162,39,.7); }
        @media (prefers-reduced-motion: reduce) {
          .nf-marquee-track, .nf-pipeline-dot { animation: none; }
        }
      `}</style>

      {/* Sticky top bar */}
      <header className="sticky top-0 z-40 border-b border-[#0F1F3D]/10 bg-[#FAF7F2]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="/nexflow" aria-label="NexFlow home" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]">
            <NexFlowLogo dark />
          </a>
          <nav className="hidden items-center gap-8 text-[15px] font-medium md:flex" aria-label="Main">
            <a className="opacity-70 transition hover:opacity-100" href="#audit">The audit</a>
            <a className="opacity-70 transition hover:opacity-100" href="#systems">Systems</a>
            <a className="opacity-70 transition hover:opacity-100" href="/blog">Writing</a>
            <a className="opacity-70 transition hover:opacity-100" href="#faq">Questions</a>
          </nav>
          <a href={BOOKING} className="bg-[#0F1F3D] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]">
            Book intro call
          </a>
        </div>
      </header>

      {/* Hero: light editorial canvas */}
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-32 pt-12 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:pb-28 lg:pt-20">
          <div>
            <p className="text-sm font-semibold text-[#0F1F3D]/70">AI consultants for owner-run businesses</p>
            <h1 className="mt-7 font-heading text-[37px] font-bold leading-[1.16] tracking-tight sm:text-6xl lg:text-[68px] xl:text-[76px]">
              Your business is
              <br />
              <span className="relative inline-block whitespace-nowrap">
                leaking work.
                <svg className="absolute -bottom-1.5 left-0 w-full" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M3 10 C 80 3, 220 3, 297 8" stroke="#C9A227" strokeWidth="6" strokeLinecap="round" fill="none" />
                </svg>
              </span>
              <br />
              We find where,
              <br />
              then build the fix.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#0F1F3D]/72 sm:text-xl">
              Most automation sellers pitch one tool to every company. NexFlow audits how your
              leads, quotes, jobs and follow ups actually move, shows you the leak in plain
              terms, then builds the automation or custom system that closes it.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#request-audit" className="bg-[#C9A227] px-7 py-4 font-semibold text-[#0F1F3D] transition hover:bg-[#B8911F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1F3D]">
                Request the free audit
              </a>
              <a href={BOOKING} className="border-2 border-[#0F1F3D] px-7 py-[14px] font-semibold transition hover:bg-[#0F1F3D] hover:text-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]">
                Book a 30 minute call
              </a>
            </div>
            <p className="mt-8 text-sm font-medium text-[#0F1F3D]/55">
              Free audit first, then a paid pilot, then the complete system.
            </p>
          </div>

          {/* Founder photo card with audit ticket overlay */}
          <div className="relative mx-auto w-full max-w-[440px] lg:mx-0 lg:justify-self-end">
            <div className="absolute -inset-0 translate-x-5 translate-y-5 bg-[#C9A227]" aria-hidden="true" />
            <figure className="relative border border-[#0F1F3D]/10 bg-white p-3 ">
              <Image
                src="/fahad-portrait.jpg"
                alt="Fahad Rehmani, founder of NexFlow"
                width={640}
                height={708}
                priority
                className="aspect-[4/4.4] w-full object-cover object-top"
              />
              <figcaption className="flex items-baseline justify-end gap-2.5 px-2 pb-1.5 pt-3.5">
                <span className="font-heading text-lg font-bold">Fahad Rehmani</span>
                <span className="text-sm text-[#0F1F3D]/55">Founder</span>
              </figcaption>
            </figure>
            <div className="absolute -bottom-20 -left-3 w-[236px] bg-[#0F1F3D] p-4 text-[#FAF7F2] sm:-left-14">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold font-semibold text-[#C9A227]">Audit ticket</span>
                <span className="bg-white/10 px-2 py-0.5 font-mono text-[10px]">example</span>
              </div>
              <p className="mt-2.5 text-[15px] font-semibold leading-snug">Quote sent, then never chased.</p>
              <p className="mt-1 text-[13px] leading-snug text-[#FAF7F2]/65">A follow up engine closes it, scoped as a paid pilot.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pain marquee */}
      <div className="overflow-hidden bg-[#0F1F3D] py-4 text-[#FAF7F2]" aria-label="Common operational leaks">
        <div className="nf-marquee-track flex w-max items-center gap-10 pr-10">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-heading text-lg font-bold" aria-hidden={i >= marquee.length}>
              {m}
              <span className="text-[#C9A227]" aria-hidden="true">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Dark audit dashboard section with animated pipeline */}
      <section className="bg-[#0B1729] text-[#FAF7F2]" aria-labelledby="board-h">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <h2 id="board-h" className="max-w-2xl font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              An audit shows work stalling in plain sight.
            </h2>
            <p className="max-w-sm leading-relaxed text-[#FAF7F2]/65">
              Every business has a board like this, whether it is written down or living in
              someone&apos;s head. The red items are where money leaks.
            </p>
          </div>

          <div className="mt-14">
            <AuditDashboard />
          </div>

          {/* Animated pipeline */}
          <div className="relative mt-16" aria-label="How a connected system moves work">
            <div className="nf-dash-line absolute left-0 right-0 top-[26px] hidden h-[2px] lg:block" aria-hidden="true" />
            <span className="nf-pipeline-dot absolute top-[20px] hidden h-3.5 w-3.5 bg-[#C9A227] lg:block" aria-hidden="true" />
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {flow.map((f, i) => (
                <li key={f} className="relative">
                  <span className={`relative z-10 flex h-[52px] w-[52px] items-center justify-center font-heading text-lg font-bold ${i === 2 ? "bg-[#C9A227] text-[#0F1F3D]" : "border border-white/25 bg-[#0B1729] text-[#FAF7F2]"}`}>
                    {i + 1}
                  </span>
                  <p className="mt-4 max-w-[200px] font-semibold leading-snug">{f}</p>
                  {i === 2 && <p className="mt-1.5 text-sm text-[#C9A227]">Human approval stays in the loop.</p>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Pains ledger */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28" aria-labelledby="pains-h">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div>
            <h2 id="pains-h" className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Where the money actually leaks
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#0F1F3D]/68">
              Six leaks show up in owner-run businesses again and again. The audit finds
              which of these is yours, and what it is costing you, before anyone sells you
              software.
            </p>
            <a href="#request-audit" className="mt-7 inline-block font-semibold text-[#2563EB] underline-offset-4 hover:underline">
              Find your leak with the free audit
            </a>
          </div>
          <ul className="divide-y divide-[#0F1F3D]/12 border-y border-[#0F1F3D]/12">
            {pains.map(([t, d]) => (
              <li key={t} className="grid gap-1.5 py-6 sm:grid-cols-[250px_1fr] sm:gap-10">
                <h3 className="font-heading text-xl font-bold">{t}</h3>
                <p className="leading-relaxed text-[#0F1F3D]/70">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services: large numbered editorial rows */}
      <section id="systems" className="border-y border-[#0F1F3D]/10 bg-white" aria-labelledby="systems-h">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <h2 id="systems-h" className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Systems we design and build
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-[#0F1F3D]/68">
            The audit scopes each system and orders the build by payback, so you fund the
            fix that returns money first.
          </p>
          <div className="mt-14 border-t border-[#0F1F3D]/12">
            {services.map(([t, d], i) => (
              <article
                key={t}
                className="group grid items-baseline gap-2 border-b border-[#0F1F3D]/12 px-2 py-7 transition-colors duration-300 hover:bg-[#0F1F3D] hover:text-[#FAF7F2] sm:grid-cols-[90px_1fr_1.2fr_40px] sm:gap-8 sm:px-5"
              >
                <span className="font-heading text-2xl font-bold text-[#C9A227]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-2xl font-bold leading-tight sm:text-3xl">{t}</h3>
                <p className="leading-relaxed opacity-70">{d}</p>
                <span aria-hidden="true" className="hidden text-2xl text-[#C9A227] opacity-0 transition group-hover:opacity-100 sm:block">→</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process horizontal timeline */}
      <section id="audit" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28" aria-labelledby="audit-h">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="audit-h" className="max-w-2xl font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            The audit comes before the build, every time.
          </h2>
          <NexFlowMark ink="#0F1F3D" className="hidden h-14 w-14 sm:block" />
        </div>
        <ol className="relative mt-16 grid gap-12 md:grid-cols-4 md:gap-8">
          <span className="absolute left-0 right-0 top-[9px] hidden h-[2px] bg-[#0F1F3D]/15 md:block" aria-hidden="true" />
          {steps.map(([t, d], i) => (
            <li key={t} className="relative">
              <span aria-hidden="true" className={`relative z-10 block h-5 w-5 border-4 border-[#FAF7F2] ${i === 0 ? "bg-[#C9A227]" : "bg-[#2563EB]"}`} />
              <p className="mt-6 font-mono text-sm font-semibold text-[#0F1F3D]/45">Step {i + 1}</p>
              <h3 className="mt-1.5 font-heading text-2xl font-bold">{t}</h3>
              <p className="mt-3 max-w-[280px] leading-relaxed text-[#0F1F3D]/70">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-14 max-w-3xl leading-relaxed text-[#0F1F3D]/60">
          Pricing is scoped after the audit, in writing, before any build. A complete system
          is a serious investment, and we will tell you plainly if a smaller pilot is the
          right start, or if automation is not your problem at all.
        </p>
      </section>

      {/* Proof / founder split */}
      <section className="bg-[#0F1F3D] text-[#FAF7F2]" aria-labelledby="proof-h">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <h2 id="proof-h" className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              One builder, accountable for the whole system.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#FAF7F2]/78">
              NexFlow is led by Fahad Rehmani, a web developer and AI automation builder with
              three years in the field. The person who audits your business is the person who
              builds your system, and the person you call when you want it changed.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-[#FAF7F2]/65">
              Small businesses do not need another software vendor. They need one accountable
              builder who understands how work moves through their company.
            </p>
            <a href={BOOKING} className="mt-9 inline-block bg-[#C9A227] px-7 py-3.5 font-semibold text-[#0F1F3D] transition hover:bg-[#B8911F] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              Talk to Fahad directly
            </a>
          </div>
          <ul className="grid content-center gap-4">
            {[
              ["Live client work", "Systems running for a real client today, built and maintained by Fahad personally."],
              ["Logistics CRM and dashboard", "A CRM and operations dashboard built for a logistics company: pipeline, jobs and reporting in one place."],
              ["Built end to end", "Websites, CRM, automation workflows and dashboards from one builder, so nothing gets lost between vendors."],
            ].map(([t, d]) => (
              <li key={t} className="border border-white/12 bg-white/[0.04] p-6">
                <h3 className="font-heading text-xl font-bold">{t}</h3>
                <p className="mt-2 leading-relaxed text-[#FAF7F2]/68">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28" aria-labelledby="faq-h">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 id="faq-h" className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Questions owners ask before the audit
          </h2>
          <div className="divide-y divide-[#0F1F3D]/12 border-y border-[#0F1F3D]/12">
            {faqs.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="cursor-pointer list-none py-5 font-heading text-xl font-bold marker:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="float-right text-[#C9A227] transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-[#0F1F3D]/72">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Audit request */}
      <section id="request-audit" className="border-t border-[#0F1F3D]/10 bg-white" aria-labelledby="request-h">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <NexFlowMark ink="#0F1F3D" className="h-12 w-12" />
            <h2 id="request-h" className="mt-6 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Request your free audit
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#0F1F3D]/72">
              Tell us where work gets stuck. We review your business, reply from
              fahad@fahadrehmani.com with first observations, and only then talk about
              building anything.
            </p>
            <ul className="mt-9 space-y-3.5 font-medium">
              {["Written findings, ranked by what the leak costs you", "A pilot scope in writing before you spend anything", "A plain answer if automation is not your problem"].map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#C9A227]/20 text-sm font-bold text-[#7A5E10]" aria-hidden="true">✓</span>
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-9 text-[#0F1F3D]/60">
              Prefer to talk first?{" "}
              <a className="font-semibold text-[#2563EB] underline-offset-4 hover:underline" href={BOOKING}>
                Book a 30 minute intro call
              </a>
              .
            </p>
          </div>
          <div className="border border-[#0F1F3D]/12 bg-[#FAF7F2] p-6 sm:p-9">
            <AuditForm />
          </div>
        </div>
      </section>

      {/* Big CTA footer */}
      <footer className="overflow-hidden bg-[#0F1F3D] text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 lg:pt-28">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <h2 className="max-w-xl font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Stop leaking work you already won.
            </h2>
            <div className="flex flex-wrap gap-4">
              <a href="#request-audit" className="bg-[#C9A227] px-7 py-4 font-semibold text-[#0F1F3D] transition hover:bg-[#B8911F] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Request the free audit
              </a>
              <a href={BOOKING} className="border-2 border-[#FAF7F2]/40 px-7 py-[14px] font-semibold transition hover:border-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]">
                Book intro call
              </a>
            </div>
          </div>
          <nav className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/12 pt-8 text-[15px]" aria-label="Footer">
            <a className="opacity-75 hover:opacity-100" href="#audit">The audit</a>
            <a className="opacity-75 hover:opacity-100" href="#systems">Systems</a>
            <a className="opacity-75 hover:opacity-100" href="/blog">Writing</a>
            <a className="opacity-75 hover:opacity-100" href="#faq">Questions</a>
            <a className="opacity-75 hover:opacity-100" href="mailto:fahad@fahadrehmani.com">fahad@fahadrehmani.com</a>
          </nav>
          <p className="select-none whitespace-nowrap pt-10 text-center font-heading text-[19vw] font-bold leading-[0.85] tracking-tight text-[#FAF7F2]" aria-hidden="true">
            Nex<span className="text-[#C9A227]">Flow</span>
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 py-6 text-sm text-[#FAF7F2]/50">
            <span>NexFlow · AI consulting and development</span>
            <span>Audit first, then the system that fits</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
