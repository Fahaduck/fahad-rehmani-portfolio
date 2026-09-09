"use client";

import React from "react";
import { motion } from "framer-motion";

export function FourPhases() {
  const phases = [
    {
      num: "01",
      title: "Diagnosis",
      description:
        "I embed with your team and audit where the engineering is leaking: velocity, latency, architecture, reliability. I trace every friction point to its root cause. Nothing gets reorganized without evidence.",
    },
    {
      num: "02",
      title: "Architecture",
      description:
        "With your product and engineering leadership, we settle what is worth building and map every technical initiative directly to its commercial impact. Bets with expected returns, not an arbitrary feature backlog.",
    },
    {
      num: "03",
      title: "Sprint",
      description:
        "I ship alongside your team and build the core production patterns they scale with. Every release is measured against the latency, concurrency, and reliability benchmarks we set. Coaching happens in the code itself.",
    },
    {
      num: "04",
      title: "Scale",
      description:
        "Architecture, system contracts, and CI/CD quality standards get thoroughly documented and owned by your internal engineers. The standard holds whether I am in the room or not.",
    },
  ];

  return (
    <section className="w-full py-28 sm:py-36 px-6 sm:px-8 border-t border-white/10 bg-[#000000]">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
            How I Work
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-heading">
            Four phases, measurable results
          </h2>
        </div>

        {/* 4 Distinct Sharp Architectural Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-none border border-white/10 bg-[#060608] p-8 sm:p-10 hover:border-white/25 transition-all duration-300 flex flex-col justify-between space-y-8"
            >
              <div className="space-y-4">
                {/* Clean Architectural Header - No Badges */}
                <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-semibold">
                    Phase {phase.num}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase">
                    Protocol
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-white font-heading pt-1">
                  {phase.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                  {phase.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 text-[11px] font-mono text-zinc-500">
                Direct Integration
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing Subtext from Reference Video */}
        <div className="text-center pt-2">
          <p className="text-sm sm:text-base text-zinc-400 font-medium">
            The hand over closes the engagement. It usually opens the next one.
          </p>
        </div>
      </div>
    </section>
  );
}
