import React from "react";
import type { Metadata } from "next";
import { CaseClient } from "@/components/pages/case-client";

export const metadata: Metadata = {
  title: "Case Studies & Architectural Track Record",
  description:
    "Five flagship production case studies and historical archives of high-concurrency web platforms, Next.js 15 migrations, and performance transformations.",
  openGraph: {
    title: "Case Studies & Architectural Track Record — Fahad Rehmani",
    description:
      "Five flagship production case studies and historical archives of high-concurrency web platforms, Next.js 15 migrations, and performance transformations.",
    url: "https://fahadrehmani.com/case",
    siteName: "Fahad Rehmani",
    images: [
      {
        url: "https://fahadrehmani.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fahad Rehmani — Case Studies & Architectural Track Record",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies & Track Record — Fahad Rehmani",
    description:
      "Five production case studies and historical archives of high-scale web platforms.",
    images: ["https://fahadrehmani.com/twitter-image"],
  },
  alternates: {
    canonical: "https://fahadrehmani.com/case",
  },
};

export default function CasePage() {
  return <CaseClient />;
}
