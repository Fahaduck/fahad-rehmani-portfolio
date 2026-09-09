"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Contact3DModel } from "@/components/ui/contact-3d-model";
import { ContactCalendly } from "@/components/sections/contact-calendly";
import { ContactForm } from "@/components/sections/contact-form";
import { SignatureCloser } from "@/components/sections/signature-closer";
import { Calendar, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";

export function ContactClient() {
  const [activeTab, setActiveTab] = useState<"calendar" | "brief">("calendar");

  return (
    <div className="relative w-full min-h-screen bg-[#000000] text-white overflow-hidden">
      {/* 3D Interactive Background Model (Reacts to cursor & scroll) */}
      <Contact3DModel />

      <div className="relative z-10 pt-32 sm:pt-40 pb-20 px-6 sm:px-8 max-w-7xl mx-auto space-y-16">
        {/* Page Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-6"
        >
          <span className="text-xs uppercase tracking-widest text-zinc-400 font-mono">
            Initiate Partnership
          </span>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05] font-heading">
            Let&apos;s build something exceptional
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg lg:text-xl leading-relaxed font-sans max-w-2xl">
            Book a direct 30-minute discovery call via live Calendly or submit a confidential engineering brief to discuss fractional leadership for your product.
          </p>

          {/* Quick Direct Channel Cards - Sharp Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 font-mono text-xs text-zinc-300">
            <div className="rounded-none border border-white/10 bg-[#060608] p-4">
              <span className="text-[10px] text-zinc-500 uppercase block mb-1">Direct Email</span>
              <a
                href="mailto:inquire@fahadrehmani.com"
                className="text-white hover:underline flex items-center gap-1 font-sans text-xs break-all"
              >
                inquire@fahadrehmani.com
              </a>
            </div>

            <div className="rounded-none border border-white/10 bg-[#060608] p-4">
              <span className="text-[10px] text-zinc-500 uppercase block mb-1">LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/fahad-rehmani/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline flex items-center gap-1 font-sans text-xs break-all"
              >
                /in/fahad-rehmani <ArrowUpRight className="h-3 w-3 shrink-0" />
              </a>
            </div>

            <div className="rounded-none border border-white/10 bg-[#060608] p-4">
              <span className="text-[10px] text-zinc-500 uppercase block mb-1">Location</span>
              <span className="text-white flex items-center gap-1 font-sans text-xs">
                <MapPin className="h-3 w-3 text-zinc-400 shrink-0" />
                Remote Worldwide
              </span>
            </div>

            <div className="rounded-none border border-white/10 bg-[#060608] p-4">
              <span className="text-[10px] text-zinc-500 uppercase block mb-1">Typical SLA</span>
              <span className="text-white flex items-center gap-1 font-sans text-xs">
                <Clock className="h-3 w-3 text-zinc-400 shrink-0" />
                &lt; 4 Hours
              </span>
            </div>
          </div>
        </motion.div>

        {/* Tab Selector Controls - Sharp Segments */}
        <div className="flex border border-white/10 bg-[#060608] p-1 w-full max-w-md">
          <button
            onClick={() => setActiveTab("calendar")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === "calendar"
                ? "bg-white text-black font-semibold shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span>Calendly Scheduler</span>
          </button>
          <button
            onClick={() => setActiveTab("brief")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === "brief"
                ? "bg-white text-black font-semibold shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Mail className="h-4 w-4" />
            <span>Project Brief Form</span>
          </button>
        </div>

        {/* Interactive Main Panels */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full"
        >
          {activeTab === "calendar" ? (
            <ContactCalendly />
          ) : (
            <ContactForm />
          )}
        </motion.div>
      </div>

      {/* Signature Closer Banner */}
      <SignatureCloser
        headline="I take on one or two assignments at a time."
        subtext="I work with a few select clients where I can make a transformative impact. Let's see if we are a good fit."
        buttonText="Book a discovery call"
      />
    </div>
  );
}
