import type { Metadata } from "next";
import { faqs } from "@/lib/site";
import { PageHead, AuditCta } from "@/components/site/chrome";
export const metadata: Metadata = { title: "FAQ", description: "Straight answers about the NexFlow free audit, paid pilot and complete system.", alternates: { canonical: "https://fahadrehmani.com/faq" } };
export default function Page() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return <div className="pb-20">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <PageHead kicker="FAQ" title="Straight answers." intro="What the audit costs, who builds the system, and what happens if the pilot does not work." />
    <section className="max-w-4xl px-5 pt-12 sm:px-12">
      {faqs.map((f) => (
        <div key={f.q} className="border-t border-line py-6">
          <h2 className="text-2xl font-extrabold tracking-[-0.02em]">{f.q}</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-mut">{f.a}</p>
        </div>
      ))}
      <div className="mt-12"><AuditCta /></div>
    </section>
  </div>;
}
