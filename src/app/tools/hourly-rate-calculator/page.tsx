import type { Metadata } from "next";
import dynamic from "next/dynamic";
const HourlyRate = dynamic(() => import("@/components/tools/tools").then((m) => m.HourlyRate), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Hourly rate calculator", description: "Your break even rate, charge out rate and day rate from real costs and billable hours.", alternates: { canonical: "https://fahadrehmani.com/tools/hourly-rate-calculator" } };
export default function Page() { return <HourlyRate />; }
