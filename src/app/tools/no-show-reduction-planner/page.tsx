import type { Metadata } from "next";
import dynamic from "next/dynamic";
const NoShowPlanner = dynamic(() => import("@/components/tools/tools2").then((m) => m.NoShowPlanner), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "No show reduction planner", description: "Size no show losses and copy a reminder sequence that recovers empty appointment slots.", alternates: { canonical: "https://fahadrehmani.com/tools/no-show-reduction-planner" } };
export default function Page() { return <NoShowPlanner />; }
