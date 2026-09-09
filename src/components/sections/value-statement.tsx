"use client";

import React from "react";
import { motion } from "framer-motion";
import { CosmosParticles } from "./cosmos-particles";

export function ValueStatement() {
  const metrics = [
    { value: "10+", label: "Partners" },
    { value: "45+", label: "Shipped Apps" },
    { value: "14.5M+", label: "Peak Scale" },
    { value: "4+", label: "Years Exp" },
  ];

  return (
    <section className="relative w-full py-28 sm:py-36 px-6 sm:px-8 border-t border-white/10 bg-[#000000] overflow-hidden">
      {/* 3D Cosmos Particle Cloud Background */}
      <CosmosParticles />

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight font-heading max-w-4xl mx-auto"
        >
          Growth comes from delivering faster than competitors
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-zinc-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
        >
          Speed is not about writing messy code quickly; it is about senior architectural foresight that eliminates redundant layers, aligns engineering with commercial objectives, and ships with zero friction.
        </motion.p>

        {/* 4-column metrics bar with hairline dividers */}
        <div className="pt-12 sm:pt-16 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-white/10 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + index * 0.05 }}
              className="py-8 px-4 text-center"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-heading">
                {metric.value}
              </div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 font-mono mt-2">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
