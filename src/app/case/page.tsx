import React from "react";
import type { Metadata } from "next";
import { CaseClient } from "@/components/pages/case-client";

export const metadata: Metadata = {
  title: "Case Studies & Archives — Fahad Rehmani",
  description:
    "Five production projects and historical archives of high-concurrency web platforms, Next.js architecture, and performance transformations.",
};

export default function CasePage() {
  return <CaseClient />;
}
