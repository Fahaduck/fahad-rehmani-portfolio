"use client";

import React from "react";
import { CaseGrid } from "@/components/sections/case-grid";
import { ArchivesTable } from "@/components/sections/archives-table";
import { SignatureCloser } from "@/components/sections/signature-closer";

export function CaseClient() {
  return (
    <div className="w-full bg-[#000000]">
      <CaseGrid />
      <ArchivesTable />
      <SignatureCloser
        headline="I take on one or two assignments at a time."
        subtext="I work with a few select clients where I can make a transformative impact. Let's see if we are a good fit."
        buttonText="Book a discovery call"
      />
    </div>
  );
}
