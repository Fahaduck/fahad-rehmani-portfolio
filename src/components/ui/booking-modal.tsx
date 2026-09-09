"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Send, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { useModal } from "@/lib/modal-context";
import confetti from "canvas-confetti";

export function BookingModal() {
  const { isBookingOpen, closeBookingModal } = useModal();
  const [activeTab, setActiveTab] = useState<"calendar" | "brief">("calendar");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    scope: "",
  });

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isBookingOpen) {
        closeBookingModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isBookingOpen, closeBookingModal]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isBookingOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      // Reset form state after close animation
      const timer = setTimeout(() => {
        setIsSubmitted(false);
        setIsSubmitting(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isBookingOpen]);

  const handleSubmitBrief = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ffffff", "#e4e4e7", "#a1a1aa"],
      });
    }, 650);
  };

  return (
    <AnimatePresence>
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeBookingModal}
            className="fixed inset-0 bg-black/90 backdrop-blur-2xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-none border border-white/20 bg-[#000000] p-5 sm:p-10 shadow-2xl z-10 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeBookingModal}
              className="absolute top-6 right-6 flex h-9 w-9 items-center justify-center border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Modal Header */}
            <div className="mb-8">
              <span className="text-[11px] uppercase tracking-widest text-zinc-400 font-mono block mb-2">
                Direct Fractional Partnership
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Schedule a 15-minute discovery call
              </h3>
              <p className="text-zinc-400 text-sm mt-2 max-w-lg leading-relaxed">
                Review your current architecture, unblock development velocity, and determine mutual fit with Fahad Rehmani.
              </p>
            </div>

            {/* Tab Switcher - Sharp */}
            <div className="flex border border-white/10 bg-[#060608] p-1 mb-8 max-w-md">
              <button
                onClick={() => setActiveTab("calendar")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs sm:text-sm font-medium transition-all ${
                  activeTab === "calendar"
                    ? "bg-white text-black font-semibold shadow-sm"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Calendar className="h-3.5 w-3.5" />
                Instant 15-Min Intro
              </button>
              <button
                onClick={() => setActiveTab("brief")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs sm:text-sm font-medium transition-all ${
                  activeTab === "brief"
                    ? "bg-white text-black font-semibold shadow-sm"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Send className="h-3.5 w-3.5" />
                Quick Project Brief
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === "calendar" ? (
              <div className="space-y-6">
                <div className="border border-white/10 bg-[#060608] p-8 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center border border-white/10 bg-white/[0.04]">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Direct Calendly Scheduling</h4>
                    <p className="text-zinc-400 text-xs sm:text-sm mt-1 max-w-sm mx-auto">
                      Choose an available strategy session window directly synced with Fahad&apos;s live calendar.
                    </p>
                  </div>
                  <div className="pt-2">
                    <a
                      href="https://calendly.com/fahadrehmani/meeting-call"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white px-6 py-2.5 text-sm font-semibold text-black hover:bg-zinc-200 transition-all shadow-sm active:scale-95"
                    >
                      Open Calendly Scheduler
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-400 border-t border-white/10 pt-4 font-mono">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-zinc-500" />
                    Strict NDA & IP Confidentiality
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-zinc-500" />
                    Direct Principal Leadership
                  </div>
                </div>
              </div>
            ) : isSubmitted ? (
              <div className="border border-white/15 bg-[#060608] p-8 text-center space-y-4 py-12">
                <div className="mx-auto flex h-14 w-14 items-center justify-center border border-white/20 bg-white/10">
                  <CheckCircle2 className="h-7 w-7 text-white" />
                </div>
                <h4 className="text-xl font-bold text-white">Project Brief Received</h4>
                <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-white font-medium">{formData.name}</span>. Fahad has received your brief and will review your technical scope within 24 hours at <span className="text-white font-medium">{formData.email}</span>.
                </p>
                <div className="pt-4">
                  <button
                    onClick={closeBookingModal}
                    className="border border-white/20 bg-white/[0.04] px-6 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitBrief} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono mb-2">
                    Your Name / Organization
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins, Head of Product"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border border-white/10 bg-[#060608] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-white/40 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono mb-2">
                    Work Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border border-white/10 bg-[#060608] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-white/40 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono mb-2">
                    Project Scope & Bottleneck (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe what your team is building, target timeline, or tech debt bottlenecks..."
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    className="w-full border border-white/10 bg-[#060608] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-white/40 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-zinc-200 transition-all disabled:opacity-50 cursor-pointer active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-black" />
                        Submitting Project Brief...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Confidential Project Brief
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
