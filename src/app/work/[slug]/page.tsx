import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { work } from "@/lib/site";
import { PageHead, AuditCta } from "@/components/site/chrome";
export function generateStaticParams() { return work.map((w) => ({ slug: w.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const w = work.find((x) => x.slug === slug);
  return w ? { title: w.name, description: w.what, alternates: { canonical: `https://fahadrehmani.com/work/${w.slug}` } } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const w = work.find((x) => x.slug === slug);
  if (!w) notFound();
  return <div className="pb-20">
    <PageHead kicker={w.kind} title={w.name} intro={w.what} />
    <section className="max-w-3xl px-5 pt-10 sm:px-12">
      <p className="text-lg leading-[1.75] text-[#33322f]">{w.detail}</p>
      <p className="mt-6 text-lg leading-[1.75] text-[#33322f]">Want the same treatment for your business? Start with the audit. It costs nothing and the written plan is yours either way.</p>
      <div className="mt-10"><AuditCta /></div>
      <Link href="/work" className="mt-10 inline-block font-extrabold text-orange">← All work</Link>
    </section>
  </div>;
}
