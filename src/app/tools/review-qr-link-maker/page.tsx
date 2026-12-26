import type { Metadata } from "next";
import dynamic from "next/dynamic";
const ReviewQr = dynamic(() => import("@/components/tools/tools").then((m) => m.ReviewQr), { loading: () => <div className="px-5 py-16 sm:px-12" aria-busy="true"><div className="h-12 w-full max-w-xl animate-pulse bg-line" /><div className="mt-8 h-64 animate-pulse bg-white/60" /></div> });
export const metadata: Metadata = { title: "Google review link and QR maker", description: "Turn your Google review link into a QR code for the counter, van or invoice.", alternates: { canonical: "https://fahadrehmani.com/tools/review-qr-link-maker" } };
export default function Page() { return <ReviewQr />; }
