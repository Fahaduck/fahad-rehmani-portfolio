"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/lib/data/faqs";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-28 sm:py-36 px-6 sm:px-8 border-t border-white/10 bg-[#000000]">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-heading">
            Before you book
          </h2>
        </div>

        {/* Accordion List */}
        <div className="border-t border-white/10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-white/10">
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full py-6 sm:py-8 flex items-center justify-between text-left group cursor-pointer"
                >
                  <span className="text-base sm:text-xl font-medium tracking-tight text-white group-hover:text-zinc-300 transition-colors pr-6">
                    {faq.question}
                  </span>
                  <span className="flex-shrink-0 flex h-7 w-7 items-center justify-center rounded-none border border-white/10 text-zinc-400 group-hover:text-white group-hover:border-white/30 transition-colors">
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-zinc-400 text-sm sm:text-base leading-relaxed max-w-3xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
