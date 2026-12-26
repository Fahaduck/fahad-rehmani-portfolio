import type { Metadata } from "next";
import dynamic from "next/dynamic";
const OverdueReminder = dynamic(() => import("@/components/tools/tools").then((m) => m.OverdueReminder), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Overdue invoice reminder writer", description: "Polite to firm reminder messages for late invoices, ready to copy and send.", alternates: { canonical: "https://fahadrehmani.com/tools/overdue-invoice-reminder" } };
export default function Page() { return <OverdueReminder />; }
