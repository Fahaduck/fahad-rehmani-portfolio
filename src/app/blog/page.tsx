import React from "react";
import type { Metadata } from "next";
import { BlogClient } from "@/components/pages/blog-client";

export const metadata: Metadata = {
  title: "Engineering Field Notes & Architectural Playbooks — Fahad Rehmani",
  description:
    "20 in-depth architectural guides, Next.js 15 performance playbooks, and fractional leadership blueprints by Fahad Rehmani. Written from 4+ years scaling web products.",
  keywords: [
    "fractional tech lead",
    "Next.js 15 App Router architecture",
    "React 19 Server Components",
    "reduce TTFB Next.js",
    "fractional CTO vs agency",
    "lean software architecture",
    "Fahad Rehmani blog",
  ],
  openGraph: {
    title: "Engineering Field Notes & Architectural Playbooks — Fahad Rehmani",
    description:
      "20 in-depth architectural guides and fractional leadership blueprints by Fahad Rehmani.",
    url: "https://fahadrehmani.com/blog",
    siteName: "Fahad Rehmani",
    images: [
      {
        url: "/fahad-portrait.jpg",
        width: 1200,
        height: 1500,
        alt: "Fahad Rehmani — Architectural Playbooks",
      },
    ],
  },
  alternates: {
    canonical: "https://fahadrehmani.com/blog",
  },
};

export default function BlogPage() {
  return <BlogClient />;
}
