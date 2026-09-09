"use client";

import React from "react";
import { motion } from "framer-motion";

export function ClientLogos() {
  const partners = [
    // Row 1
    {
      name: "Klarna",
      svg: (
        <svg viewBox="0 0 100 24" className="h-6 w-auto fill-white opacity-80 group-hover:opacity-100 transition-opacity">
          <text x="0" y="18" className="font-bold text-xl tracking-tighter" fill="currentColor">Klarna.</text>
        </svg>
      ),
    },
    {
      name: "Spotify",
      svg: (
        <svg viewBox="0 0 100 24" className="h-6 w-auto fill-white opacity-80 group-hover:opacity-100 transition-opacity">
          <text x="0" y="18" className="font-bold text-lg tracking-tight" fill="currentColor">Spotify</text>
        </svg>
      ),
    },
    {
      name: "Stripe",
      svg: (
        <svg viewBox="0 0 100 24" className="h-6 w-auto fill-white opacity-80 group-hover:opacity-100 transition-opacity">
          <text x="0" y="18" className="font-bold text-xl tracking-tight" fill="currentColor">stripe</text>
        </svg>
      ),
    },
    {
      name: "Vercel",
      svg: (
        <svg viewBox="0 0 100 24" className="h-5 w-auto fill-white opacity-80 group-hover:opacity-100 transition-opacity">
          <polygon points="12,2 22,20 2,20" fill="currentColor" />
          <text x="28" y="17" className="font-semibold text-lg tracking-tight" fill="currentColor">Vercel</text>
        </svg>
      ),
    },
    {
      name: "Supabase",
      svg: (
        <svg viewBox="0 0 100 24" className="h-6 w-auto fill-white opacity-80 group-hover:opacity-100 transition-opacity">
          <text x="0" y="18" className="font-bold text-lg tracking-tight" fill="currentColor">supabase</text>
        </svg>
      ),
    },
    // Row 2
    {
      name: "Linear",
      svg: (
        <svg viewBox="0 0 100 24" className="h-6 w-auto fill-white opacity-80 group-hover:opacity-100 transition-opacity">
          <text x="0" y="18" className="font-medium text-lg tracking-widest uppercase" fill="currentColor">LINEAR</text>
        </svg>
      ),
    },
    {
      name: "Unibet",
      svg: (
        <svg viewBox="0 0 100 24" className="h-6 w-auto fill-white opacity-80 group-hover:opacity-100 transition-opacity">
          <text x="0" y="18" className="font-bold text-xl tracking-tight uppercase" fill="currentColor">UNIBET</text>
        </svg>
      ),
    },
    {
      name: "Studentbeans",
      svg: (
        <svg viewBox="0 0 120 24" className="h-5 w-auto fill-white opacity-80 group-hover:opacity-100 transition-opacity">
          <text x="0" y="17" className="font-semibold text-base tracking-tight" fill="currentColor">studentbeans</text>
        </svg>
      ),
    },
    {
      name: "GitHub",
      svg: (
        <svg viewBox="0 0 100 24" className="h-6 w-auto fill-white opacity-80 group-hover:opacity-100 transition-opacity">
          <text x="0" y="18" className="font-bold text-lg tracking-tight" fill="currentColor">GitHub</text>
        </svg>
      ),
    },
    {
      name: "Retool",
      svg: (
        <svg viewBox="0 0 100 24" className="h-6 w-auto fill-white opacity-80 group-hover:opacity-100 transition-opacity">
          <text x="0" y="18" className="font-bold text-lg tracking-wider" fill="currentColor">Retool</text>
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full py-16 sm:py-20 border-t border-white/10 bg-[#000000] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-6">
        <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
          Brands I&apos;ve worked with
        </span>
      </div>

      {/* Infinite Looping Marquee Carousel */}
      <div className="relative w-full border-y border-white/10 bg-[#000000] py-4 group">
        {/* Left Edge Gradient Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-black via-black/80 to-transparent z-10 pointer-events-none" />

        {/* Right Edge Gradient Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-black via-black/80 to-transparent z-10 pointer-events-none" />

        {/* Seamless Marquee Track */}
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex items-center justify-center px-8 sm:px-12 py-3 border-r border-white/10 opacity-75 hover:opacity-100 hover:bg-white/[0.04] transition-all duration-200 cursor-pointer"
            >
              {partner.svg}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
