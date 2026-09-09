"use client";

import React from "react";
import { HeroHome } from "@/components/sections/hero-home";
import { ClientLogos } from "@/components/sections/client-logos";
import { ValueStatement } from "@/components/sections/value-statement";
import { FeaturedCases } from "@/components/sections/featured-cases";
import { FourPhases } from "@/components/sections/four-phases";
import { FounderFeature } from "@/components/sections/founder-feature";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { SignatureCloser } from "@/components/sections/signature-closer";

export function HomeClient() {
  return (
    <div className="w-full bg-[#000000]">
      <HeroHome />
      <ClientLogos />
      <ValueStatement />
      <FeaturedCases />
      <FourPhases />
      <FounderFeature />
      <FaqAccordion />
      <SignatureCloser />
    </div>
  );
}
