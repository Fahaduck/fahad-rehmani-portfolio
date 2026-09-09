"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { caseStudies } from "@/lib/data/case-studies";
import { useModal } from "@/lib/modal-context";
import { ArrowUpRight } from "lucide-react";

export function CaseGrid() {
  const { openBookingModal } = useModal();

  return (
    <section className="w-full pt-36 sm:pt-44 pb-20 px-6 sm:px-8 bg-[#000000]">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Page Header */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
            Selected Engagements
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white font-heading leading-[1.05]">
            Case — Five projects. Strategic results.
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed pt-2">
            A curated selection of technical interventions where senior architectural leadership unblocked product momentum and delivered verifiable commercial lift.
          </p>
        </div>

        {/* 5 Photographic Cards Grid - Sharp Column Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {caseStudies.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative rounded-none border border-white/10 bg-[#060608] hover:border-white/20 transition-all duration-300 overflow-hidden flex flex-col justify-end ${
                index === 4 ? "md:col-span-2 aspect-[16/9] sm:aspect-[21/9]" : "aspect-[3/4]"
              }`}
            >
              {/* Background Photography */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-center brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent z-10" />
              </div>

              {/* Bottom Content Overlay */}
              <div className="relative z-20 p-6 sm:p-10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                      {item.client}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {item.year}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-zinc-300 font-semibold">
                    {item.metrics}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white leading-snug font-heading group-hover:text-zinc-100 transition-colors">
                  {item.title}
                </h2>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-2xl">
                  {item.subtitle}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 text-xs font-mono">
                  <div className="flex flex-wrap gap-2 text-zinc-400">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-zinc-400">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={openBookingModal}
                    className="inline-flex items-center gap-1.5 text-white hover:text-zinc-200 transition-colors"
                  >
                    Discuss Scope
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
