"use client";

import React from "react";
import { AboutNarrative } from "@/components/sections/about-narrative";
import { ValuesTicker } from "@/components/sections/values-ticker";
import { Manifesto } from "@/components/sections/manifesto";
import { SignatureCloser } from "@/components/sections/signature-closer";

export function AboutClient() {
  return (
    <div className="w-full bg-[#000000]">
      <AboutNarrative />
      <ValuesTicker />
      <Manifesto />
      <SignatureCloser
        headline="Tell us about yourself"
        subtext="Tell me about your product vision, timeline, and current engineering bottlenecks. Let's see if we are a good fit."
        buttonText="Book a discovery call"
      />
    </div>
  );
}
