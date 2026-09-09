"use client";

import React from "react";
import { useModal } from "@/lib/modal-context";
import { motion } from "framer-motion";

interface SignatureCloserProps {
  headline?: string;
  subtext?: string;
  buttonText?: string;
}

export function SignatureCloser({
  headline = "I take on one or two assignments at a time.",
  subtext = "I work with a few select clients where I can make a transformative impact. Let's see if we are a good fit.",
  buttonText = "Book a discovery call",
}: SignatureCloserProps) {
  const { openBookingModal } = useModal();

  return (
    <section id="contact" className="w-full py-28 sm:py-36 px-6 sm:px-8 border-t border-white/10 bg-[#000000]">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
            Next Step
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight font-heading"
        >
          {headline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-zinc-400 text-sm sm:text-base max-w-lg mx-auto leading-relaxed"
        >
          {subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="pt-4"
        >
          <button
            onClick={openBookingModal}
            className="rounded-none bg-white px-8 py-3.5 text-sm font-semibold text-black hover:bg-zinc-200 transition-all duration-200 shadow-md active:scale-95 cursor-pointer"
          >
            {buttonText}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
