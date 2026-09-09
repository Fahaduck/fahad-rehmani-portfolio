"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { caseStudies } from "@/lib/data/case-studies";
import { ArrowUpRight } from "lucide-react";

export function FeaturedCases() {
  const [case1, case2, case3, case4, case5] = caseStudies;

  return (
    <section id="work" className="w-full py-28 sm:py-36 px-6 sm:px-8 border-t border-white/10 bg-[#000000]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
              Selected Cases
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-2 font-heading">
              Strategic engineering engagements
            </h2>
          </div>
          <Link
            href="/case"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors font-mono uppercase tracking-wider group"
          >
            View all 5 cases & archive
            <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Authentic Photographic Bento Grid - Sharp Column Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Tile 1 (Spans 2 columns on lg): Nordic Harvest */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative lg:col-span-2 min-h-[420px] sm:min-h-[460px] w-full rounded-none border border-white/10 bg-[#060608] hover:border-white/20 transition-all duration-300 overflow-hidden flex flex-col justify-end p-6 sm:p-10"
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src={case1.image}
                alt={case1.title}
                fill
                className="object-cover object-center brightness-75 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
            </div>

            <div className="relative z-20 space-y-4 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                  {case1.client}
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {case1.year}
                </span>
                <span className="text-xs font-mono text-zinc-300 font-semibold ml-auto">
                  {case1.metrics}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white leading-tight font-heading group-hover:text-zinc-100 transition-colors">
                {case1.title}
              </h3>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed line-clamp-2 font-sans">
                {case1.subtitle}
              </p>

              <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs font-mono text-white">
                <div className="flex flex-wrap gap-2">
                  {case1.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-zinc-400">
                      #{tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/case"
                  className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-white transition-colors"
                >
                  Read Case
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Tile 2 (Spans 1 column): Fundler SaaS */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative min-h-[420px] sm:min-h-[460px] w-full rounded-none border border-white/10 bg-[#060608] hover:border-white/20 transition-all duration-300 overflow-hidden flex flex-col justify-end p-6 sm:p-8"
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src={case2.image}
                alt={case2.title}
                fill
                className="object-cover object-center brightness-75 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
            </div>

            <div className="relative z-20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                  {case2.client}
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {case2.year}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug font-heading">
                {case2.title}
              </h3>

              <p className="text-xs sm:text-sm text-zinc-300 line-clamp-2 leading-relaxed font-sans">
                {case2.subtitle}
              </p>

              <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs font-mono text-white">
                <span className="font-semibold text-zinc-300">{case2.metrics}</span>
                <Link
                  href="/case"
                  className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                >
                  Details
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Tile 3 (Spans 1 column): iLab Innovation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="group relative min-h-[360px] w-full rounded-none border border-white/10 bg-[#060608] hover:border-white/20 transition-all duration-300 overflow-hidden flex flex-col justify-end p-6 sm:p-8"
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src={case3.image}
                alt={case3.title}
                fill
                className="object-cover object-center brightness-75 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
            </div>

            <div className="relative z-20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                  {case3.client}
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {case3.year}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug font-heading">
                {case3.title}
              </h3>

              <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs font-mono text-white">
                <span className="font-semibold text-zinc-300">{case3.metrics}</span>
                <Link
                  href="/case"
                  className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                >
                  Review
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Tile 4 (Spans 1 column): BonfyDeals B2B Marketplace */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative min-h-[360px] w-full rounded-none border border-white/10 bg-[#060608] hover:border-white/20 transition-all duration-300 overflow-hidden flex flex-col justify-end p-6 sm:p-8"
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src={case4.image}
                alt={case4.title}
                fill
                className="object-cover object-center brightness-75 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
            </div>

            <div className="relative z-20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                  {case4.client}
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {case4.year}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug font-heading">
                {case4.title}
              </h3>

              <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs font-mono text-white">
                <span className="font-semibold text-zinc-300">{case4.metrics}</span>
                <Link
                  href="/case"
                  className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                >
                  Review
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Tile 5 (Spans 1 column): Systembolaget Enterprise */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="group relative min-h-[360px] w-full rounded-none border border-white/10 bg-[#060608] hover:border-white/20 transition-all duration-300 overflow-hidden flex flex-col justify-end p-6 sm:p-8"
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src={case5.image}
                alt={case5.title}
                fill
                className="object-cover object-center brightness-75 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
            </div>

            <div className="relative z-20 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                  {case5.client}
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {case5.year}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug font-heading">
                {case5.title}
              </h3>

              <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs font-mono text-white">
                <span className="font-semibold text-zinc-300">{case5.metrics}</span>
                <Link
                  href="/case"
                  className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                >
                  Review
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
