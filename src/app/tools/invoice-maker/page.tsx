import type { Metadata } from "next";
import dynamic from "next/dynamic";
const InvoiceMaker = dynamic(() => import("@/components/tools/tools").then((m) => m.InvoiceMaker), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Invoice maker", description: "A clean invoice with line items, tax and totals. Print it or save it as PDF. Free, no login.", alternates: { canonical: "https://fahadrehmani.com/tools/invoice-maker" } };
export default function Page() { return <InvoiceMaker />; }
