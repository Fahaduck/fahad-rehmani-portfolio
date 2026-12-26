import type { Metadata } from "next";
import dynamic from "next/dynamic";
const InvoiceChasing = dynamic(() => import("@/components/tools/tools2").then((m) => m.InvoiceChasing), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Invoice chasing autopilot planner", description: "List open invoices and generate a chase schedule and messages for each client.", alternates: { canonical: "https://fahadrehmani.com/tools/invoice-chasing-autopilot" } };
export default function Page() { return <InvoiceChasing />; }
