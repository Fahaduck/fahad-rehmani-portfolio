import React from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/pages/contact-client";

export const metadata: Metadata = {
  title: "Contact & Strategy Booking — Fahad Rehmani",
  description:
    "Schedule a 30-minute discovery call via live Calendly or submit a confidential engineering brief to discuss fractional leadership for your product.",
};

export default function ContactPage() {
  return <ContactClient />;
}
