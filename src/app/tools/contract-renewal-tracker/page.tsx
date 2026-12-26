import type { Metadata } from "next";
import dynamic from "next/dynamic";
const ContractRenewal = dynamic(() => import("@/components/tools/tools2").then((m) => m.ContractRenewal), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Contract renewal tracker", description: "Track contract end dates, notice deadlines and annual value. Alerts in your browser, CSV export.", alternates: { canonical: "https://fahadrehmani.com/tools/contract-renewal-tracker" } };
export default function Page() { return <ContractRenewal />; }
