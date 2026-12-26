import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { tools, work } from "@/lib/site";
import { blogPosts } from "@/lib/data/blog-posts";
import Cube3D from "@/components/site/cube3d";

export const metadata: Metadata = {
  title: "Fahad Rehmani, web developer and AI systems builder",
  description: "I build the systems that stop work leaking out of a business. Founder of NexFlow. Three years in web development and AI automation.",
  alternates: { canonical: "https://fahadrehmani.com/" },
};

export default function HomePage() {
  return (
    <div>
      <header className="overflow-hidden px-5 pt-7 sm:px-12 sm:pt-9">
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] sm:text-xs sm:tracking-[0.14em]">
          <span>Web developer / AI systems builder</span>
          <span className="hidden sm:inline">Bahawalpur, Pakistan</span>
          <span>3 years in the field</span>
        </div>
        <div className="mt-6 grid items-center gap-2 sm:mt-7 sm:gap-6 lg:grid-cols-[1fr_280px]">
          <h1 className="reveal text-[clamp(54px,16.5vw,72px)] font-black leading-[0.88] tracking-[-0.055em] sm:text-[118px] xl:text-[150px]">
            FAHAD<br /><span className="outline-text">REHMANI</span>
          </h1>
          <div className="reveal d1"><Cube3D /></div>
        </div>
      </header>

      <section className="grid items-start gap-10 px-5 py-8 sm:px-12 sm:py-[72px] lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
        <div className="reveal d1 hidden sm:block">
          <Image src="/fahad-portrait.jpg" alt="Fahad Rehmani" width={1080} height={1080} priority className="h-[460px] w-full object-cover object-[center_20%] grayscale-[15%] sm:h-[640px]" />
          <div className="flex justify-between gap-4 bg-ink px-5 py-4 text-bone">
            <span><b className="text-orange">Founder, NexFlow</b></span>
            <span className="font-mono text-xs sm:text-sm">You deal with me directly</span>
          </div>
        </div>
        <div className="reveal d2">
          <p className="text-[26px] font-semibold leading-[1.35] tracking-[-0.02em] sm:text-[30px]">
            I build the systems that stop work leaking out of a business.{" "}
            <em className="not-italic text-orange">Quotes followed up. Leads answered. Jobs assigned.</em>
          </p>
          <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-mut">
            Most owners do not have a marketing problem. They have a follow up problem they cannot see.
            I audit where the work actually leaks, then build the CRM, automation or website that fits
            that leak. No pitch before the audit, no system you do not need.
          </p>
          <Link href="/nexflow" className="mt-8 block w-full bg-ink px-7 py-4 text-center text-lg font-extrabold text-bone hover:bg-orange hover:text-white sm:inline-block sm:w-auto">
            See NexFlow, my company
          </Link>
          <p className="mt-6 max-w-[560px] leading-relaxed text-mut">
            Proof, labelled for what it is: a CRM and dashboard for a logistics company, live client
            work delivered in phases, and demo systems marked as demos.
          </p>
        </div>
      </section>

      <section className="border-t-2 border-ink px-5 py-14 sm:px-12 sm:py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mut">Selected work</p>
        <h2 className="mb-9 mt-3 text-[42px] font-black leading-[0.95] tracking-[-0.045em] sm:text-[64px]">Work, labelled<br />for what it is.</h2>
        {work.map((w, i) => (
          <Link key={w.slug} href={`/work/${w.slug}`} className="grid items-baseline gap-2 border-t border-line py-6 hover:bg-white sm:grid-cols-[80px_1fr_1fr_40px] sm:gap-6">
            <span className="font-mono font-bold text-orange">0{i + 1}</span>
            <h3 className="text-[26px] font-extrabold tracking-[-0.03em] sm:text-[30px]">{w.name}</h3>
            <p className="leading-relaxed text-mut">{w.what}</p>
            <span className="hidden text-[28px] text-orange sm:block">→</span>
          </Link>
        ))}
      </section>

      <section className="grid border-t-2 border-ink lg:grid-cols-2">
        <div className="px-5 py-12 sm:px-12 sm:py-14">
          <h2 className="mb-6 text-[40px] font-black tracking-[-0.04em] sm:text-[48px]">Writing</h2>
          <ul>
            {blogPosts.map((p) => (
              <li key={p.slug} className="border-t border-line">
                <Link href={`/blog/${p.slug}`} className="flex min-h-[52px] items-center justify-between gap-4 py-3 text-lg font-semibold hover:text-orange">
                  <span>{p.title}</span><span>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog" className="mt-4 inline-flex min-h-[44px] items-center font-extrabold text-orange">All articles →</Link>
        </div>
        <div className="bg-ink px-5 py-12 text-bone sm:px-12 sm:py-14">
          <h2 className="mb-6 text-[40px] font-black tracking-[-0.04em] sm:text-[48px]">Tools</h2>
          <ul>
            {tools.slice(0, 5).map((t) => (
              <li key={t.slug} className="border-t border-[#333]">
                <Link href={`/tools/${t.slug}`} className="flex min-h-[52px] items-center justify-between gap-4 py-3 text-lg font-semibold hover:text-orange">
                  <span>{t.name}</span><span>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/tools" className="mt-4 inline-flex min-h-[44px] items-center font-extrabold text-orange">All free tools →</Link>
        </div>
      </section>
    </div>
  );
}
