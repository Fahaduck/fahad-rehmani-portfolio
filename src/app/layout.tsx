import type { Metadata } from "next";
import { Inter, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { ModalProvider } from "@/lib/modal-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BookingModal } from "@/components/ui/booking-modal";
import { ChromeGate } from "@/components/layout/chrome-gate";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fahadrehmani.com"),
  title: {
    default: "Fahad Rehmani, web developer and AI automation builder",
    template: "%s — Fahad Rehmani",
  },
  description:
    "Web developer and AI automation builder with three years in the field. Founder of NexFlow, auditing small businesses and building the systems their pain points need.",
  keywords: [
    "Fahad Rehmani",
    "Fractional Tech Lead",
    "Fractional CTO",
    "Principal Engineer",
    "Next.js 15 Specialist",
    "React 19 Architecture",
    "TypeScript Architect",
    "Web Performance Optimization",
    "Fractional Engineering Leader",
    "Startup Technical Advisor",
    "Edge Runtime Next.js",
    "Core Web Vitals INP",
    "Sub-Second TTFB",
  ],
  authors: [{ name: "Fahad Rehmani", url: "https://fahadrehmani.com" }],
  creator: "Fahad Rehmani",
  publisher: "Fahad Rehmani",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://fahadrehmani.com",
    title: "Fahad Rehmani, web developer and AI automation builder",
    description:
      "Web developer and AI automation builder with three years in the field. Founder of NexFlow, auditing small businesses and building the systems their pain points need.",
    siteName: "Fahad Rehmani",
    images: [
      {
        url: "https://fahadrehmani.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fahad Rehmani, web developer and AI automation builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fahad Rehmani, web developer and AI automation builder",
    description:
      "Web developer and AI automation builder with three years in the field. Founder of NexFlow, auditing small businesses and building the systems their pain points need.",
    images: ["https://fahadrehmani.com/twitter-image"],
    creator: "@fahadrehmani",
    site: "@fahadrehmani",
  },
  alternates: {
    canonical: "https://fahadrehmani.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://fahadrehmani.com/#person",
      name: "Fahad Rehmani",
      jobTitle: "Fractional Tech Lead & Principal Web Architect",
      url: "https://fahadrehmani.com",
      image: "https://fahadrehmani.com/fahad-portrait.jpg",
      sameAs: [
        "https://www.linkedin.com/in/fahad-rehmani/",
        "https://github.com/fahaduck",
      ],
      description:
        "Fractional Engineering Leader and Principal Next.js Architect with 4+ years engineering high-scale web platforms for funded startups.",
      knowsAbout: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Web Performance Optimization",
        "Fractional CTO Leadership",
        "Edge Computing",
        "PostgreSQL",
        "Microservices Architecture",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://fahadrehmani.com/#service",
      name: "Fahad Rehmani Fractional Engineering Studio",
      url: "https://fahadrehmani.com",
      email: "inquire@fahadrehmani.com",
      founder: {
        "@id": "https://fahadrehmani.com/#person",
      },
      areaServed: "Worldwide",
      priceRange: "$$$$",
      description:
        "High-leverage fractional technical leadership, Next.js architecture modernization, and velocity sprints for funded product teams.",
    },
    {
      "@type": "WebSite",
      "@id": "https://fahadrehmani.com/#website",
      url: "https://fahadrehmani.com",
      name: "Fahad Rehmani",
      publisher: {
        "@id": "https://fahadrehmani.com/#person",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#000000] text-white antialiased selection:bg-white/20 selection:text-white">
        {/* Subtle Ambient Noise Overlay */}
        <div className="fixed inset-0 z-30 pointer-events-none noise-overlay opacity-[0.02]" />

        <ModalProvider>
          <SmoothScroll />
          <div className="relative z-10 flex min-h-screen flex-col bg-[#000000]">
            <ChromeGate><Navbar /></ChromeGate>
            <main className="flex-1">{children}</main>
            <ChromeGate><Footer /></ChromeGate>
          </div>
          <ChromeGate><BookingModal /></ChromeGate>
        </ModalProvider>
      </body>
    </html>
  );
}
