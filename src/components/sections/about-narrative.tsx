"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export function AboutNarrative() {
  return (
    <section className="w-full pt-36 sm:pt-44 pb-20 px-6 sm:px-8 bg-[#000000]">
      <div className="max-w-5xl mx-auto space-y-24 sm:space-y-32">
        {/* Editorial Top Headline */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
            The Origin & Philosophy
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white font-heading leading-tight">
            I almost never became an engineer.
          </h1>
        </div>

        {/* Narrative Block 1: Candid Photo + Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full rounded-none border border-white/15 bg-[#080808] overflow-hidden shadow-2xl">
              <Image
                src="/fahad-portrait.jpg"
                alt="Fahad Rehmani — Fractional Engineering Leader and Principal Architect partnering with funded startups across Europe, the US, and Asia"
                fill
                className="object-cover object-top contrast-105 brightness-95"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed"
          >
            <p className="text-lg sm:text-xl font-medium text-white leading-snug font-heading">
              When I started writing code, I didn&apos;t follow the traditional academic path. I started with a singular curiosity: how to take complex, convoluted digital systems and make them exceptionally fast, clean, and intuitive.
            </p>
            <p>
              Over the past 4+ years, that obsession turned into a career leading frontend architecture, refactoring monolithic web apps, and partnering directly with funded founders across Europe, the US, and Asia.
            </p>
            <p>
              I discovered that the most severe software problems are rarely algorithmic; they are communicative. Code is often written to impress peers rather than solve user needs. My mission is to strip away that pretense and build lean, resilient products that deliver tangible commercial outcomes.
            </p>
          </motion.div>
        </div>

        {/* Narrative Block 2: Collaboration Photo + Why Fractional */}
        <div className="space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-none border border-white/15 bg-[#080808] overflow-hidden shadow-2xl"
          >
            <Image
              src="/about/about-developers-desk.jpg"
              alt="Engineering collaboration and pairing session"
              fill
              className="object-cover object-center grayscale contrast-110 brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs font-mono text-zinc-400">
              <span>Direct pairing over abstract bureaucracy</span>
              <span>Zero agency bloat</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-zinc-300 text-sm sm:text-base leading-relaxed pt-4">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white font-heading">
                Why direct fractional leadership beats traditional agencies.
              </h3>
              <p>
                Traditional agencies pitch you with their most senior partners, then quietly assign your project to junior contractors learning on your dime. The result is endless discovery decks, bloated timelines, and fragile codebases that require rewriting six months later.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                When you engage me as your fractional engineering lead, you get direct, hands-on principal engineering judgment from day one. I write core production code, review PRs, mentor your existing engineers, and eliminate the communication latency that stalls fast-moving teams.
              </p>
              <p className="text-white font-medium">
                No middle managers. No account reps. Just high-leverage execution aligned directly with your business goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
