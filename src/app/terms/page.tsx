import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of Use", description: "Terms of Use for fahadrehmani.com and NexFlow.", alternates: { canonical: "https://fahadrehmani.com/terms" } };
export default function Page() {
  return <div className="prose-site mx-auto max-w-3xl px-5 py-16 sm:px-8">
    <h1 className="text-5xl font-black tracking-[-0.04em]">Terms of Use</h1>
    <p>Last updated December 2026. Content on this site is general information about automation and business systems. It is not professional advice for your specific situation.</p>
    <h2>Free tools</h2>
    <p>Calculators and generators produce estimates from your inputs. Check outputs before acting on them.</p>
    <h2>Engagements</h2>
    <p>Paid work starts only with written scope and price agreed by both sides. Nothing on this site is a binding quote.</p>
    <h2>Contact</h2>
    <p>Questions: fahad@fahadrehmani.com.</p>
  </div>;
}
