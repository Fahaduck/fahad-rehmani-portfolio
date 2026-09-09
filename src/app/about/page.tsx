import React from "react";
import type { Metadata } from "next";
import { AboutClient } from "@/components/pages/about-client";

export const metadata: Metadata = {
  title: "About & Philosophy — Fahad Rehmani",
  description:
    "Origin story, engineering principles, and why direct fractional technical leadership delivers permanent product momentum.",
};

export default function AboutPage() {
  return <AboutClient />;
}
