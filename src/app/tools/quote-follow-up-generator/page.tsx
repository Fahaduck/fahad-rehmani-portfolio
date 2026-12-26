import type { Metadata } from "next";
import dynamic from "next/dynamic";
const QuoteFollowUp = dynamic(() => import("@/components/tools/tools").then((m) => m.QuoteFollowUp), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Quote follow up generator", description: "Three follow up messages for quotes that went quiet, spaced over ten days. Free, no login.", alternates: { canonical: "https://fahadrehmani.com/tools/quote-follow-up-generator" } };
export default function Page() { return <QuoteFollowUp />; }
