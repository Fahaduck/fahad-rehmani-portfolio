"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FahadLogo, NexFlowLogo } from "@/components/nexflow/logo";
import { BOOKING, EMAIL } from "@/lib/site";

const portfolioLinks = [
  ["/work", "Work"], ["/about", "About"], ["/blog", "Blog"], ["/tools", "Tools"], ["/nexflow", "NexFlow"],
] as const;
const nexflowLinks = [
  ["/audit", "Audit"], ["/systems", "Systems"], ["/tools", "Tools"], ["/blog", "Blog"], ["/faq", "FAQ"],
] as const;

export function isNexflowPath(p: string) {
  return p.startsWith("/nexflow") || p.startsWith("/audit") || p.startsWith("/systems") || p.startsWith("/faq");
}

export function SiteNav() {
  const p = usePathname() || "/";
  const [open, setOpen] = useState(false);
  if (p.startsWith("/admin")) return null;
  const nf = isNexflowPath(p);
  const links = nf ? nexflowLinks : portfolioLinks;
  return (
    <nav className="relative z-40 border-b-2 border-ink bg-bone">
      <div className="flex items-center justify-between px-5 py-4 sm:px-12 sm:py-5">
        <Link href={nf ? "/nexflow" : "/"} aria-label={nf ? "NexFlow home" : "Fahad Rehmani home"}>
          {nf ? <NexFlowLogo /> : <FahadLogo />}
        </Link>
        <div className="hidden items-center gap-8 font-semibold md:flex">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={`hover:text-orange ${p === href ? "text-orange" : ""}`}>{label}</Link>
          ))}
          <a href={BOOKING} className="border-2 border-ink px-[18px] py-2.5 font-extrabold hover:border-orange hover:bg-orange hover:text-white">Book a call</a>
        </div>
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <a href={BOOKING} className="inline-flex min-h-[44px] items-center whitespace-nowrap border-2 border-ink px-2.5 py-2 text-[13px] font-extrabold">Book a call</a>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="inline-flex min-h-[44px] items-center whitespace-nowrap border-2 border-ink px-2.5 py-2 text-[13px] font-extrabold">{open ? "Close" : "Menu"}</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-line px-5 py-2 md:hidden">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-[48px] items-center border-b border-line/60 py-3 text-lg font-bold last:border-0">{label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export function SiteFooter() {
  const p = usePathname() || "/";
  if (p.startsWith("/admin")) return null;
  const nf = isNexflowPath(p);
  return (
    <footer className="bg-ink px-5 py-14 text-bone sm:px-12">
      <p className="text-[40px] font-black leading-[0.95] tracking-[-0.04em] sm:text-[64px]">
        {nf ? <>Find the leak<br />before you buy<br />the tool.</> : <>Your business is<br />leaking work.</>}
      </p>
      <p className="mt-6 text-lg leading-relaxed">
        Start with the free audit. <Link href="/audit" className="inline-block py-2 font-extrabold text-orange underline underline-offset-4">Request it here</Link> or write to{" "}
        <a href={`mailto:${EMAIL}`} className="inline-block break-all py-2 font-extrabold text-orange underline underline-offset-4">{EMAIL}</a>
      </p>
      <div className="mt-10 flex flex-wrap gap-x-7 gap-y-0 border-t border-white/20 pt-4 font-mono text-xs tracking-[0.12em] uppercase [&>a]:inline-flex [&>a]:min-h-[44px] [&>a]:items-center">
        <Link href="/work">Work</Link><Link href="/about">About</Link><Link href="/nexflow">NexFlow</Link>
        <Link href="/audit">Audit</Link><Link href="/systems">Systems</Link><Link href="/tools">Tools</Link>
        <Link href="/blog">Blog</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link>
        <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
      </div>
      <p className="mt-6 font-mono text-xs text-bone/60">Fahad Rehmani, founder of NexFlow. Bahawalpur, Pakistan. Working worldwide.</p>
    </footer>
  );
}

export function PageHead({ kicker, title, intro }: { kicker: string; title: React.ReactNode; intro: string }) {
  return (
    <header className="px-5 pt-14 sm:px-12 sm:pt-20">
      <p className="font-mono text-xs uppercase tracking-[0.16em]"><b className="text-orange">{kicker}</b></p>
      <h1 className="mt-5 max-w-5xl text-[42px] font-black leading-[1.02] tracking-[-0.045em] sm:text-[76px]">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#33322f] sm:text-xl">{intro}</p>
    </header>
  );
}

export function AuditCta() {
  return (
    <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
      <Link href="/audit" className="inline-flex min-h-[56px] items-center justify-center bg-ink px-7 py-4 text-center text-lg font-extrabold text-bone hover:bg-orange hover:text-white sm:justify-start">Request the free audit</Link>
      <span className="text-[15px] text-mut sm:max-w-[260px]">Price is scoped after the audit, never guessed before it.</span>
    </div>
  );
}
