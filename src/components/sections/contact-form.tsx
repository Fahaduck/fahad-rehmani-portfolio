"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Send, CheckCircle2, Loader2, Mail, ShieldCheck, Clock, ArrowUpRight } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Fractional Tech Lead",
    budget: "$10k – $25k",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate async network submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger celebratory confetti triumph
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#ffffff", "#cccccc", "#888888"],
        });
      } catch {
        // Safe ignore
      }
    }, 850);
  };

  return (
    <div className="w-full rounded-none border border-white/10 bg-[#060608] p-6 sm:p-10 shadow-2xl backdrop-blur-md flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
            Confidential Inquiry
          </span>

          <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
            <Clock className="h-3 w-3 text-zinc-400" />
            <span>Response &lt; 4 Hours</span>
          </div>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-heading mb-2">
          Submit an engineering brief
        </h3>
        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans mb-8">
          Tell me about your roadmap, velocity blockers, or technical goals. All disclosures remain strictly confidential under mutual NDA principles.
        </p>

        {isSubmitted ? (
          <div className="rounded-none border border-white/15 bg-black/60 p-8 text-center space-y-4 py-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-none border border-white/20 bg-white/10 text-white">
              <CheckCircle2 className="h-7 w-7 text-white" />
            </div>
            <h4 className="text-xl font-bold text-white font-heading">
              Inquiry Received
            </h4>
            <p className="text-zinc-300 text-sm max-w-md mx-auto leading-relaxed font-sans">
              Thank you, <span className="text-white font-semibold">{formData.name}</span>. Fahad has received your technical brief and will follow up directly at <span className="text-white font-semibold">{formData.email}</span> within 4 hours.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    name: "",
                    email: "",
                    company: "",
                    service: "Fractional Tech Lead",
                    budget: "$10k – $25k",
                    message: "",
                  });
                }}
                className="rounded-none border border-white/20 bg-white/[0.04] px-6 py-2.5 text-xs font-mono text-white hover:bg-white/10 transition-colors"
              >
                Send Another Brief
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Vance"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-none border border-white/10 bg-black/70 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-white/40 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono mb-2">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-none border border-white/10 bg-black/70 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-white/40 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono mb-2">
                  Company / Product
                </label>
                <input
                  type="text"
                  placeholder="e.g. Acme Cloud Systems"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full rounded-none border border-white/10 bg-black/70 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-white/40 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono mb-2">
                  Service / Engagement
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full rounded-none border border-white/10 bg-black/70 px-4 py-3 text-sm text-white focus:border-white/40 focus:outline-none transition-colors"
                >
                  <option value="Fractional Tech Lead">Fractional Tech Lead / CTO</option>
                  <option value="Architecture Sprint">Architecture & Code Audit Sprint</option>
                  <option value="Performance Optimization">Performance & TTFB Optimization</option>
                  <option value="Team Mentorship">Team Velocity & Engineering Mentorship</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono mb-2">
                Estimated Scope / Budget Range
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {["$5k – $10k", "$10k – $25k", "$25k+", "Flexible"].map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setFormData({ ...formData, budget: tier })}
                    className={`rounded-none border py-2 px-3 text-xs font-mono transition-all ${
                      formData.budget === tier
                        ? "border-white bg-white text-black font-semibold"
                        : "border-white/10 bg-black/50 text-zinc-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono mb-2">
                Technical Challenge / Project Overview *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe your current tech stack, current bottlenecks, target timeline, or what problem you need solved..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full rounded-none border border-white/10 bg-black/70 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-white/40 focus:outline-none transition-colors resize-none font-sans"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 rounded-none bg-white px-8 py-3.5 text-sm font-semibold text-black hover:bg-zinc-200 transition-all duration-200 shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-black" />
                    <span>Processing Brief...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit Confidential Brief</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Footer Assurance */}
      <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-white" />
          <span>Strict NDA & IP Confidentiality Guarantee</span>
        </div>

        <a
          href="https://www.linkedin.com/in/fahad-rehmani/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-white hover:underline"
        >
          LinkedIn Profile
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
