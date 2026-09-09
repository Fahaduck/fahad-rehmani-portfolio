import React from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/pages/contact-client";

export const metadata: Metadata = {
  title: "Contact & Strategy Session Booking",
  description:
    "Schedule a 30-minute discovery call via live Calendly or submit a confidential engineering brief to discuss fractional leadership for your product.",
  openGraph: {
    title: "Book a Strategy Session — Fahad Rehmani",
    description:
      "Schedule a 30-minute discovery call via live Calendly or submit a confidential engineering brief.",
    url: "https://fahadrehmani.com/contact",
    siteName: "Fahad Rehmani",
    images: [
      {
        url: "https://fahadrehmani.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fahad Rehmani — Contact & Strategy Booking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Fahad Rehmani — Fractional Tech Lead",
    description:
      "Direct Calendly booking and confidential engineering brief submission.",
    images: ["https://fahadrehmani.com/twitter-image"],
  },
  alternates: {
    canonical: "https://fahadrehmani.com/contact",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
