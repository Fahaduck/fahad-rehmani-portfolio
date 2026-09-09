"use client";

import React from "react";
import { motion } from "framer-motion";

export function Manifesto() {
  const principles = [
    {
      num: "01",
      title: "Code is the cost, not the asset.",
      content:
        "Every line of code deployed to production represents a surface area for bugs, maintenance overhead, and mental cognitive load for your team. The most sophisticated engineers do not celebrate how much code they wrote—they celebrate the simplicity of the system they left behind.",
    },
    {
      num: "02",
      title: "Architecture is simply communication.",
      content:
        "System architecture is not an abstract academic diagram. It is a shared mental model that allows a team of engineers to build concurrently without stepping on each other. If an engineer cannot explain the data flow in two sentences, the architecture is broken.",
    },
    {
      num: "03",
      title: "Speed without stability is just debt.",
      content:
        "Hacking together unvalidated features to meet arbitrary deadlines creates technical quicksand. True velocity comes from resilient primitives, automated testing gates, and decoupled modules that allow you to deploy ten times a day without fear.",
    },
    {
      num: "04",
      title: "The best PR is the one that deletes code.",
      content:
        "Removing obsolete microservices, consolidating fragmented dependencies, and simplifying state machines often yields 10x greater performance improvements than introducing yet another external library.",
    },
    {
      num: "05",
      title: "Hire senior judgment, not hourly typing.",
      content:
        "Junior developers can write syntax; senior leaders prevent you from building the wrong system entirely. One hour of architectural foresight frequently saves six months of costly technical refactoring down the line.",
    },
    {
      num: "06",
      title: "Ship early, measure obsessively.",
      content:
        "Software in staging provides zero business value. We release production-grade increments, instrument end-to-end telemetry and Core Web Vitals, and let real user interactions guide our next engineering sprint.",
    },
  ];

  return (
    <section className="w-full py-28 sm:py-36 px-6 sm:px-8 bg-[#000000]">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="space-y-3">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
            Engineering Manifesto
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-heading">
            Six things 4+ years have taught me.
          </h2>
        </div>

        <div className="border-t border-white/10 divide-y divide-white/10">
          {principles.map((p, index) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="py-10 sm:py-12 space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-semibold text-zinc-500">
                  [{p.num}]
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-heading">
                  {p.title}
                </h3>
              </div>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed pl-8 max-w-3xl">
                {p.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
