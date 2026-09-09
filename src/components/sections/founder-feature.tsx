"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function FounderFeature() {
  return (
    <section className="w-full py-28 sm:py-36 px-6 sm:px-8 border-t border-white/10 bg-[#000000]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
        {/* Left Column: Black and White High-Contrast Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-none border border-white/15 bg-[#080808] overflow-hidden shadow-2xl">
            <Image
              src="/fahad-portrait.jpg"
              alt="Fahad Rehmani — Fractional Tech Lead and Principal Next.js Software Architect with 4+ years engineering high-scale web platforms"
              fill
              className="object-cover object-top contrast-105 brightness-95 hover:scale-102 transition-transform duration-500"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-mono text-white/90">
              <span className="font-semibold">Fahad Rehmani</span>
              <span>UTC+5 (PKT)</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Editorial Narrative */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7 space-y-6"
        >
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
            Founder & Principal Engineer
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-heading leading-tight">
            My name is Fahad. I&apos;ve been engineering web products for 4+ years.
          </h2>

          <div className="space-y-4 text-zinc-400 text-sm sm:text-base leading-relaxed">
            <p>
              I partner with founders and engineering leaders when conventional agency models fail. Over the past 4+ years, I have navigated high-traffic launches, legacy codebase refactors, and mission-critical full-stack sprints.
            </p>
            <p>
              My role is simple: eliminate technical friction, unblock development velocity, and introduce architectural rigor that allows your internal team to ship with confidence long after my assignment concludes.
            </p>
          </div>

          <div className="pt-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-zinc-300 transition-colors group"
            >
              <span>Read more about my background & philosophy</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
