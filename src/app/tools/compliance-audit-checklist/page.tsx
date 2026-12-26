import type { Metadata } from "next";
import dynamic from "next/dynamic";
const ComplianceChecklist = dynamic(() => import("@/components/tools/tools2").then((m) => m.ComplianceChecklist), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Compliance audit checklist", description: "Privacy and compliance self check for legal, healthcare and finance small firms.", alternates: { canonical: "https://fahadrehmani.com/tools/compliance-audit-checklist" } };
export default function Page() { return <ComplianceChecklist />; }
