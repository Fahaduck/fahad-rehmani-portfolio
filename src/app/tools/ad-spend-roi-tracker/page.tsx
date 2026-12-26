import type { Metadata } from "next";
import dynamic from "next/dynamic";
const AdRoi = dynamic(() => import("@/components/tools/tools2").then((m) => m.AdRoi), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Ad spend ROI tracker", description: "Compare ad channels by spend, leads, sales, cost per lead, close rate and ROI.", alternates: { canonical: "https://fahadrehmani.com/tools/ad-spend-roi-tracker" } };
export default function Page() { return <AdRoi />; }
