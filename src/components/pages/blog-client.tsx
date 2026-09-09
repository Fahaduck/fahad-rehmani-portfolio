"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { blogPosts } from "@/lib/data/blog-posts";
import { BlogCategory } from "@/types/blog";
import { useModal } from "@/lib/modal-context";
import { ArrowRight, Search, Clock, Calendar, ArrowUpRight } from "lucide-react";

const categories: BlogCategory[] = [
  "All",
  "Fractional Leadership",
  "Next.js & React",
  "Performance & Edge",
  "Startup Playbooks",
  "Engineering Philosophy",
];

export function BlogClient() {
  const { openBookingModal } = useModal();
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.targetKeywords.some((kw) =>
          kw.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        post.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const flagshipPost = useMemo(() => {
    return blogPosts.find((p) => p.slug === "how-i-partner-with-funded-startups-fractional-tech-lead") || blogPosts[0];
  }, []);

  return (
    <div className="w-full bg-[#000000] text-white min-h-screen pt-32 sm:pt-40 pb-24 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Block */}
        <div className="max-w-4xl space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
              Knowledge Base & Field Notes
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white font-heading leading-[1.05]">
              Architectural insights & engineering playbooks
            </h1>
          </div>
          <p className="text-zinc-400 text-base sm:text-lg lg:text-xl font-sans leading-relaxed">
            Battle-tested strategies on Next.js 15, React 19, web performance, and fractional technical leadership. Written by Fahad Rehmani from 4+ years of unblocking velocity for funded product teams.
          </p>
        </div>

        {/* Featured Flagship Founder Post (When no active search and on 'All' or 'Fractional Leadership') */}
        {searchQuery.trim() === "" &&
          (selectedCategory === "All" || selectedCategory === "Fractional Leadership") && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-none border border-white/15 bg-[#060608] hover:border-white/25 transition-all overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10">
                <div className="lg:col-span-5 relative aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] w-full max-w-sm mx-auto lg:max-w-none border border-white/10 bg-[#080808] overflow-hidden">
                  <Image
                    src={flagshipPost.image}
                    alt="Fahad Rehmani — Fractional Tech Lead"
                    fill
                    className="object-cover object-top contrast-105 brightness-95"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-white/90">
                    <span className="font-semibold">Fahad Rehmani</span>
                    <span>Founder Playbook</span>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400">
                    <span className="text-white font-semibold uppercase tracking-wider">
                      {flagshipPost.category}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {flagshipPost.readingTime}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {flagshipPost.publishedAt}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white font-heading leading-tight">
                    <Link
                      href={`/blog/${flagshipPost.slug}`}
                      className="hover:text-zinc-300 transition-colors"
                    >
                      {flagshipPost.title}
                    </Link>
                  </h2>

                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                    {flagshipPost.excerpt}
                  </p>

                  {/* Target Keywords Indicator */}
                  <div className="pt-2">
                    <span className="text-[11px] font-mono uppercase text-zinc-500 block mb-1.5">
                      Target Focus
                    </span>
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
                      {flagshipPost.targetKeywords.slice(0, 4).map((kw) => (
                        <span
                          key={kw}
                          className="border border-white/10 bg-white/[0.03] px-2.5 py-1"
                        >
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/blog/${flagshipPost.slug}`}
                      className="inline-flex items-center gap-2 rounded-none bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-black hover:bg-zinc-200 transition-all"
                    >
                      <span>Read full playbook</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={openBookingModal}
                      className="inline-flex items-center gap-2 rounded-none border border-white/15 px-6 py-3 text-xs sm:text-sm font-medium text-white hover:bg-white/5 transition-all"
                    >
                      <span>Schedule a call</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        {/* Filter Controls & Search Toolbar */}
        <div className="space-y-6 pt-4 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search 20 articles by topic, Next.js, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-none border border-white/10 bg-[#060608] pl-11 pr-4 py-3 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Post Count Telemetry */}
            <div className="text-xs font-mono text-zinc-500">
              Showing {filteredPosts.length} of {blogPosts.length} Publications
            </div>
          </div>

          {/* Category Tabs - Sharp Architectural Segments */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-mono transition-all cursor-pointer ${
                    isActive
                      ? "bg-white text-black font-semibold"
                      : "border border-white/10 bg-[#060608] text-zinc-400 hover:text-white hover:border-white/20"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 20-Post Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3) }}
                className="rounded-none border border-white/10 bg-[#060608] hover:border-white/20 transition-all flex flex-col justify-between group overflow-hidden"
              >
                <div>
                  {/* Thumbnail Image Frame */}
                  <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/9] w-full bg-[#080808] border-b border-white/10 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover object-center contrast-105 brightness-90 group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3 text-[10px] font-mono text-zinc-300 bg-black/80 px-2 py-0.5 border border-white/10">
                      {post.readingTime}
                    </div>
                  </Link>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 space-y-4">
                    {/* Header Metadata */}
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span className="text-white font-semibold uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span>{post.publishedAt}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white font-heading leading-snug group-hover:text-zinc-200 transition-colors">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Keywords Tagging */}
                    <div className="pt-2">
                      <div className="flex flex-wrap gap-1.5 text-[11px] font-mono text-zinc-400">
                        {post.targetKeywords.slice(0, 3).map((kw) => (
                          <span
                            key={kw}
                            className="border border-white/5 bg-white/[0.02] px-2 py-0.5"
                          >
                            #{kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 sm:p-8 pt-0 border-t border-white/5 flex items-center justify-between mt-4">
                  <span className="text-xs font-mono text-zinc-500">
                    By {post.author.name}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-mono text-white hover:text-zinc-300 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                  >
                    Read article <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* No Results Fallback */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-20 border border-white/10 bg-[#060608] space-y-4">
            <p className="text-zinc-400 font-mono text-sm">
              No publications matched your search query &quot;{searchQuery}&quot;.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="rounded-none bg-white px-6 py-2 text-xs font-semibold text-black hover:bg-zinc-200"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Conversion Sales Funnel Banner */}
        <div className="rounded-none border border-white/15 bg-[#060608] p-8 sm:p-12 text-center space-y-6">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
            Direct Technical Partnership
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-heading max-w-3xl mx-auto leading-tight">
            Need an embedded principal engineer in your corner?
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            I partner directly with funded startups and product teams to unblock velocity, modernize Next.js architectures, and eliminate technical debt. Limited to 1–2 engagements per quarter.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={openBookingModal}
              className="rounded-none bg-white px-8 py-3.5 text-xs sm:text-sm font-semibold text-black hover:bg-zinc-200 transition-all cursor-pointer"
            >
              Book a 30-minute discovery call
            </button>
            <a
              href="mailto:inquire@fahadrehmani.com"
              className="rounded-none border border-white/15 px-8 py-3.5 text-xs sm:text-sm font-medium text-white hover:bg-white/5 transition-all"
            >
              inquire@fahadrehmani.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
