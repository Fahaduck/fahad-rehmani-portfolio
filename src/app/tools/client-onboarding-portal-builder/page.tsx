import type { Metadata } from "next";
import dynamic from "next/dynamic";
const OnboardingBuilder = dynamic(() => import("@/components/tools/tools2").then((m) => m.OnboardingBuilder), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Client onboarding portal builder", description: "Generate an agency client onboarding timeline, checklist and welcome messages.", alternates: { canonical: "https://fahadrehmani.com/tools/client-onboarding-portal-builder" } };
export default function Page() { return <OnboardingBuilder />; }
