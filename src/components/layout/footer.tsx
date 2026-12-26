"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const light = true;
  return (
    <footer className={`w-full border-t py-12 px-6 sm:px-8 ${light ? "border-[#0F1F3D]/15 bg-[#FAF7F2]" : "border-white/10 bg-[#000000]"}`}>
      <div className={`max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono ${light ? "text-[#0F1F3D]/60" : "text-zinc-500"}`}>
        {/* Left */}
        <div className="flex items-center gap-3">
          <span className={`h-1.5 w-1.5 ${light ? "bg-[#C9A227]" : "rounded-full bg-white/40"}`} />
          <span>{light ? "Fahad Rehmani, founder of NexFlow" : "Available for select fractional Q2/Q3 partnerships"}</span>
        </div>

        {/* Center */}
        <div>
          © {new Date().getFullYear()} Fahad Rehmani. All rights reserved.
        </div>

        {/* Right Links */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2">
          <a
            href="https://www.linkedin.com/in/fahad-rehmani/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:opacity-70 transition-colors"
          >
            LinkedIn
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href="https://github.com/fahaduck"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:opacity-70 transition-colors"
          >
            GitHub
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href="mailto:fahad@fahadrehmani.com"
            className="flex items-center gap-1 hover:opacity-70 transition-colors"
          >
            Email
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <Link
            href="/case"
            className="hover:opacity-70 transition-colors"
          >
            Case Studies
          </Link>
          <Link
            href="/about"
            className="hover:opacity-70 transition-colors"
          >
            About
          </Link>
          <Link
            href="/blog"
            className="hover:opacity-70 transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="hover:opacity-70 transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    <div className="mx-auto flex max-w-6xl gap-6 px-6 pb-8 text-sm sm:px-8"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/tools">Free tools</a></div></footer>
  );
}
