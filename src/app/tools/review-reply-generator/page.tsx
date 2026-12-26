import type { Metadata } from "next";
import dynamic from "next/dynamic";
const ReviewReply = dynamic(() => import("@/components/tools/tools").then((m) => m.ReviewReply), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Review reply generator", description: "Paste a customer review, get reply drafts in your tone. Free, runs in your browser.", alternates: { canonical: "https://fahadrehmani.com/tools/review-reply-generator" } };
export default function Page() { return <ReviewReply />; }
