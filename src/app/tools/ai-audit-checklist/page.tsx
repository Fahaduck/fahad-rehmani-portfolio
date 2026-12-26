import type { Metadata } from "next";
import dynamic from "next/dynamic";
const AuditChecklist = dynamic(() => import("@/components/tools/tools").then((m) => m.AuditChecklist), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "AI audit checklist for small business", description: "Tick the leaks in your business and see whether automation would pay for itself.", alternates: { canonical: "https://fahadrehmani.com/tools/ai-audit-checklist" } };
export default function Page() { return <AuditChecklist />; }
