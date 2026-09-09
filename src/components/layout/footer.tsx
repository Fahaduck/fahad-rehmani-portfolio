"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#000000] py-12 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-zinc-500 font-mono">
        {/* Left */}
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          <span>Available for select fractional Q2/Q3 partnerships</span>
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
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            LinkedIn
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href="https://github.com/fahaduck"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            GitHub
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href="mailto:inquire@fahadrehmani.com"
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            Email
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <Link
            href="/case"
            className="hover:text-white transition-colors"
          >
            Case Studies
          </Link>
          <Link
            href="/about"
            className="hover:text-white transition-colors"
          >
            About
          </Link>
          <Link
            href="/blog"
            className="hover:text-white transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="hover:text-white transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
