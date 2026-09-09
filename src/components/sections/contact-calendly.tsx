"use client";

import React, { useState } from "react";
import { Calendar, Clock, Video, Globe2, ArrowRight, Check } from "lucide-react";

export function ContactCalendly() {
  // Generate dates for current and upcoming business days
  const today = new Date();
  const availableDates: Date[] = [];
  let d = new Date(today);
  // Start from tomorrow or today
  d.setDate(d.getDate() + 1);

  while (availableDates.length < 10) {
    const dayOfWeek = d.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      availableDates.push(new Date(d));
    }
    d.setDate(d.getDate() + 1);
  }

  const [selectedDate, setSelectedDate] = useState<Date>(availableDates[0]);
  const [selectedTime, setSelectedTime] = useState<string>("02:00 PM");

  const timeSlots = [
    "10:00 AM",
    "11:30 AM",
    "02:00 PM",
    "03:30 PM",
    "05:00 PM",
    "06:30 PM",
  ];

  const handleBookingRedirect = () => {
    // Direct link to Fahad's Calendly
    window.open("https://calendly.com/fahadrehmani/meeting-call", "_blank", "noopener,noreferrer");
  };

  const formatDateLabel = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="w-full rounded-none border border-white/10 bg-[#060608] p-4 sm:p-10 shadow-2xl backdrop-blur-md space-y-8">
      {/* Header Metadata - No Badges */}
      <div className="space-y-3 border-b border-white/10 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
            Direct Strategy Session
          </span>

          <span className="text-xs font-mono text-zinc-500">
            Fahad Rehmani &bull; Fractional Tech Lead
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-heading">
          Select date & strategy session window
        </h3>

        <p className="text-zinc-400 text-sm max-w-xl font-sans leading-relaxed">
          Choose a preferred time slot below for a 30-minute strategic architecture and roadmap consultation.
        </p>

        {/* Meeting Specs - Sharp Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs font-mono text-zinc-300">
          <div className="flex items-center gap-2 rounded-none border border-white/10 bg-black/50 p-3">
            <Clock className="h-4 w-4 text-white" />
            <span>30 Minutes Duration</span>
          </div>
          <div className="flex items-center gap-2 rounded-none border border-white/10 bg-black/50 p-3">
            <Video className="h-4 w-4 text-white" />
            <span>Google Meet Link</span>
          </div>
          <div className="flex items-center gap-2 rounded-none border border-white/10 bg-black/50 p-3">
            <Globe2 className="h-4 w-4 text-white" />
            <span>UTC+5 (PKT) / Auto-detect</span>
          </div>
        </div>
      </div>

      {/* Interactive Date & Slot Selector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Date Selection: 7 Columns */}
        <div className="lg:col-span-7 space-y-3">
          <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono">
            Available Dates
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
            {availableDates.map((date) => {
              const isSelected =
                selectedDate.toDateString() === date.toDateString();
              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  onClick={() => setSelectedDate(date)}
                  className={`rounded-none border p-2.5 sm:p-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-white bg-white text-black shadow-lg"
                      : "border-white/10 bg-black/60 text-zinc-300 hover:border-white/30 hover:bg-white/[0.03]"
                  }`}
                >
                  <span className="block font-mono text-[10px] sm:text-[11px] uppercase tracking-wider opacity-70">
                    {date.toLocaleDateString("en-US", { weekday: "short" })}
                  </span>
                  <span className="block text-xs sm:text-sm font-bold mt-0.5 font-heading">
                    {date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slot Selection: 5 Columns */}
        <div className="lg:col-span-5 space-y-3">
          <label className="block text-xs uppercase tracking-wider text-zinc-400 font-mono">
            Available Times (PKT)
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            {timeSlots.map((slot) => {
              const isSelected = selectedTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTime(slot)}
                  className={`rounded-none border p-3 text-center text-xs font-mono transition-all cursor-pointer ${
                    isSelected
                      ? "border-white bg-white text-black font-semibold shadow-md"
                      : "border-white/10 bg-black/60 text-zinc-300 hover:border-white/30 hover:bg-white/[0.03]"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>

          {/* Booking Summary Box */}
          <div className="mt-4 rounded-none border border-white/10 bg-black/40 p-4 space-y-2">
            <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-mono block">
              Selected Window
            </span>
            <div className="text-sm font-semibold text-white flex items-center gap-2">
              <Check className="h-4 w-4 text-white" />
              <span>
                {formatDateLabel(selectedDate)} at {selectedTime}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Action Button */}
      <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xs font-mono text-zinc-400">
          Syncs directly to Fahad Rehmani&apos;s live calendar.
        </span>

        <a
          href="https://calendly.com/fahadrehmani/meeting-call"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-none bg-white px-8 py-3.5 text-sm font-semibold text-black hover:bg-zinc-200 transition-all duration-200 shadow-md active:scale-95 cursor-pointer"
        >
          <span>Confirm Call on Calendly</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
