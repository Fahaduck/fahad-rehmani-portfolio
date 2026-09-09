import React from "react";
import type { Metadata } from "next";
import { AboutClient } from "@/components/pages/about-client";

export const metadata: Metadata = {
  title: "About & Engineering Philosophy",
  description:
    "Origin story, engineering principles, and why direct fractional technical leadership delivers permanent product momentum for funded startups.",
  openGraph: {
    title: "About Fahad Rehmani — Fractional Tech Lead & Principal Architect",
    description:
      "Origin story, engineering principles, and why direct fractional technical leadership delivers permanent product momentum.",
    url: "https://fahadrehmani.com/about",
    siteName: "Fahad Rehmani",
    images: [
      {
        url: "https://fahadrehmani.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fahad Rehmani — About & Engineering Philosophy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Fahad Rehmani — Fractional Tech Lead",
    description:
      "Origin story, engineering principles, and why direct fractional technical leadership delivers permanent product momentum.",
    images: ["https://fahadrehmani.com/twitter-image"],
  },
  alternates: {
    canonical: "https://fahadrehmani.com/about",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
