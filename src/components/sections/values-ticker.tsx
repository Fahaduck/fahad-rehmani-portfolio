"use client";

import React from "react";

export function ValuesTicker() {
  const items = [
    "Vision & strategy",
    "Product thinking from ear to toe",
    "Design & engineering in lockstep",
    "Leverage for the team",
    "Connect architecture to results",
    "Pragmatism over dogma",
    "Mentorship for senior engineers",
    "Working upstream in the unclear",
    "Zero technical bloat",
    "Speed as a core feature",
  ];

  return (
    <div className="w-full py-10 border-y border-white/10 bg-[#000000] overflow-hidden">
      <div className="flex select-none whitespace-nowrap animate-marquee">
        {[...items, ...items].map((text, i) => (
          <div key={i} className="flex items-center gap-6 mx-4">
            <span className="text-lg sm:text-2xl font-bold tracking-tight text-white/90 font-heading">
              {text}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          </div>
        ))}
      </div>
    </div>
  );
}
