import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { systems } from "@/lib/site";
import { PageHead, AuditCta } from "@/components/site/chrome";
export function generateStaticParams() { return systems.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = systems.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.what, alternates: { canonical: `https://fahadrehmani.com/systems/${s.slug}` } } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = systems.find((x) => x.slug === slug);
  if (!s) notFound();
  return <div className="pb-20">
    <PageHead kicker="NexFlow system" title={s.name} intro={s.what} />
    <section className="max-w-3xl px-5 pt-10 sm:px-12">
      <p className="text-lg leading-[1.75] text-[#33322f]">{s.detail}</p>
      <p className="mt-6 text-lg leading-[1.75] text-[#33322f]">This is scoped after the free audit, proven as a paid pilot on one segment of your work, then extended only if it moves the number.</p>
      <div className="mt-10"><AuditCta /></div>
      <Link href="/systems" className="mt-10 inline-block font-extrabold text-orange">← All systems</Link>
    </section>
  </div>;
}
