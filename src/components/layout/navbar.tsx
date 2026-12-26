"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useModal } from "@/lib/modal-context";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const pathname = usePathname();
  const light = true;
  const { openBookingModal } = useModal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Work", href: "/#work" },
    { name: "Case", href: "/case" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        light
          ? "bg-[#FAF7F2] border-b border-[#0F1F3D]/15 py-4"
          : scrolled
            ? "bg-black/85 backdrop-blur-md border-b border-white/10 py-4"
            : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Left: Brand / Name */}
        <Link
          href="/"
          className={`group flex items-center gap-2.5 text-sm font-semibold tracking-tight transition-colors ${light ? "text-[#0F1F3D]" : "text-white hover:text-zinc-300"}`}
        >
          <span className={`h-2 w-2 ${light ? "bg-[#C9A227]" : "rounded-full bg-white group-hover:scale-110 transition-transform"}`} />
          <span className="font-heading tracking-tight uppercase text-xs sm:text-sm">
            Fahad Rehmani
          </span>
        </Link>

        {/* Center / Right Links: Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navLinks.map((link) => {
            const isActive =
              link.href === pathname ||
              (link.href.startsWith("/#") && pathname === "/" && link.href === "/");
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-colors duration-150 ${
                  light ? "text-[#0F1F3D]/70 hover:text-[#0F1F3D]" : isActive ? "text-white font-medium" : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right: CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={openBookingModal}
            className={`rounded-none px-5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${light ? "bg-[#0F1F3D] text-white hover:bg-[#2563EB]" : "bg-white text-black hover:bg-zinc-200 shadow-sm active:scale-95"}`}
          >
            Book a call
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={openBookingModal}
            className={`rounded-none px-4 py-1.5 text-xs font-semibold transition-all ${light ? "bg-[#0F1F3D] text-white" : "bg-white text-black hover:bg-zinc-200"}`}
          >
            Book
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`flex h-9 w-9 items-center justify-center border transition-colors ${light ? "border-[#0F1F3D]/25 bg-transparent text-[#0F1F3D]" : "border-white/15 bg-black text-zinc-300 hover:text-white"}`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`md:hidden border-b px-6 py-8 ${light ? "border-[#0F1F3D]/15 bg-[#FAF7F2]" : "border-white/10 bg-black/95 backdrop-blur-2xl"}`}
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-medium py-1 transition-colors ${light ? "text-[#0F1F3D]" : "text-zinc-300 hover:text-white"}`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBookingModal();
                  }}
                  className="w-full rounded-none bg-white py-3 text-sm font-semibold text-black text-center hover:bg-zinc-200 transition-colors"
                >
                  Book a discovery call
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
