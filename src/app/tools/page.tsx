import type { Metadata } from "next";
import { tools } from "@/lib/site";
import { PageHead, AuditCta } from "@/components/site/chrome";
import { ToolsSearch } from "@/components/site/search-lists";
export const metadata: Metadata = { title: "Free tools for small business owners", description: "Fourteen calculators, trackers and generators for leads, quotes, invoices, contracts, appointments, onboarding, ads and compliance. Free, no login, runs in your browser.", alternates: { canonical: "https://fahadrehmani.com/tools" } };
export default function Page() {
  return <div className="pb-20">
    <PageHead kicker="Free tools" title={<>Free tools.<br />Use them now.</>} intro="Small tools for the leaks we find in audits. Each one runs in your browser, asks for no login, and takes a minute." />
    <section className="px-5 pt-14 sm:px-12">
      <ToolsSearch tools={tools} />
      <div className="mt-14"><AuditCta /></div>
    </section>
  </div>;
}
