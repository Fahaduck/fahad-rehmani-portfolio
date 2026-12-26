import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteNav, SiteFooter } from "@/components/site/chrome";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-sans", display: "swap", weight: ["400","500","600","700","800","900"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://fahadrehmani.com"),
  title: { default: "Fahad Rehmani, web developer and AI systems builder", template: "%s — Fahad Rehmani" },
  description: "Web developer and AI automation builder with three years in the field. Founder of NexFlow, auditing small businesses and building the systems their pain points need.",
  authors: [{ name: "Fahad Rehmani", url: "https://fahadrehmani.com" }],
  creator: "Fahad Rehmani",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website", locale: "en_US", url: "https://fahadrehmani.com",
    title: "Fahad Rehmani, web developer and AI systems builder",
    description: "Founder of NexFlow. Audit first, then the system that stops work leaking.",
    siteName: "Fahad Rehmani",
    images: [{ url: "/fahad-portrait.jpg", width: 1080, height: 1080, alt: "Fahad Rehmani" }],
  },
  twitter: { card: "summary_large_image", title: "Fahad Rehmani", description: "Founder of NexFlow. Audit first, then the system that fits." },
  icons: { icon: "/nexflow-icon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": "https://fahadrehmani.com/#person", name: "Fahad Rehmani",
      jobTitle: "AI Consultant and Developer, founder of NexFlow", url: "https://fahadrehmani.com",
      image: "https://fahadrehmani.com/fahad-portrait.jpg", email: "fahad@fahadrehmani.com",
      description: "Web developer and AI automation builder with three years in the field. Audits small businesses, finds the real pain point, builds the system that fits.",
      knowsAbout: ["AI automation", "CRM systems", "Lead handling", "Quote follow up", "Next.js", "Custom software"] },
    { "@type": "Organization", "@id": "https://nexflow.fahadrehmani.com/#organization", name: "NexFlow",
      url: "https://nexflow.fahadrehmani.com/", email: "fahad@fahadrehmani.com",
      founder: { "@id": "https://fahadrehmani.com/#person" },
      description: "AI consulting and development. Free audit, paid pilot, complete system." },
    { "@type": "WebSite", "@id": "https://fahadrehmani.com/#website", url: "https://fahadrehmani.com", name: "Fahad Rehmani" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
