import type { Metadata } from "next";
import dynamic from "next/dynamic";
const MissedLead = dynamic(() => import("@/components/tools/tools").then((m) => m.MissedLead), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Missed lead cost calculator", description: "Put in your missed calls, job value and close rate. See what unanswered leads cost per month and per year.", alternates: { canonical: "https://fahadrehmani.com/tools/missed-lead-cost-calculator" } };
export default function Page() { return <MissedLead />; }
