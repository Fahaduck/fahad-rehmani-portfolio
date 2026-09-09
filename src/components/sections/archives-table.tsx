"use client";

import React from "react";
import { archives } from "@/lib/data/archives";
import { motion } from "framer-motion";

export function ArchivesTable() {
  return (
    <section className="w-full py-24 sm:py-32 px-6 sm:px-8 border-t border-white/10 bg-[#000000]">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
              Historical Track Record
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading mt-2">
              Archives
            </h2>
          </div>
          <span className="text-xs font-mono text-zinc-500">
            2022 — 2026 Engagements
          </span>
        </div>

        {/* Dense Chronological Table with Touch-Safe Horizontal Scroll */}
        <div className="w-full overflow-x-auto pb-2">
          <table className="w-full min-w-[540px] text-left text-xs sm:text-sm font-mono">
            <thead>
              <tr className="border-b border-white/15 text-zinc-500 uppercase tracking-wider text-[11px]">
                <th className="py-4 pr-6 font-medium w-1/4">Client / Partner</th>
                <th className="py-4 px-6 font-medium w-3/5">Scope & Deliverables</th>
                <th className="py-4 pl-6 font-medium text-right w-auto">Year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {archives.map((row, index) => (
                <motion.tr
                  key={`${row.client}-${index}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.4) }}
                  className="group hover:bg-white/[0.03] transition-colors"
                >
                  <td className="py-4 pr-6 text-white font-medium group-hover:text-zinc-200 transition-colors">
                    {row.client}
                  </td>
                  <td className="py-4 px-6 text-zinc-400 group-hover:text-zinc-300 transition-colors">
                    {row.scope}
                  </td>
                  <td className="py-4 pl-6 text-right text-zinc-500 group-hover:text-zinc-400 font-mono">
                    {row.year}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
