"use client";

import React from "react";
import { motion } from "framer-motion";
import { useModal } from "@/lib/modal-context";
import { Hero3DModel } from "./hero-3d-model";

export function HeroHome() {
  const { openBookingModal } = useModal();

  return (
    <section className="relative w-full min-h-[85vh] sm:min-h-[90vh] pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 flex items-center bg-[#000000] overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column (Editorial Content) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-6 sm:space-y-8 z-10 text-left"
        >
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono block">
              Fractional Technical Leadership &bull; 4+ Years Experience
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08] font-heading break-words">
              Fractional engineering leader for product teams
            </h1>
          </div>

          <p className="text-zinc-400 text-sm sm:text-base lg:text-xl max-w-xl leading-relaxed font-sans">
            I partner with funded startups and engineering teams to unblock velocity, ship high-concurrency web products, and eliminate technical debt.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={openBookingModal}
              className="w-full sm:w-auto rounded-none bg-white px-8 py-3.5 text-sm font-semibold text-black hover:bg-zinc-200 transition-all duration-200 shadow-md active:scale-95 cursor-pointer text-center"
            >
              Book a discovery call
            </button>
          </div>
        </motion.div>

        {/* Right Column (Interactive 3D Architectural Gyroscope) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-6 flex items-center justify-center relative w-full overflow-hidden"
        >
          <Hero3DModel />
        </motion.div>
      </div>
    </section>
  );
}
