"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { BlogPost } from "@/types/blog";
import { useModal } from "@/lib/modal-context";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Calendar,
  Share2,
  Check,
  ArrowUpRight,
  Sparkles,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

export function BlogPostClient({
  post,
  relatedPosts,
}: {
  post: BlogPost;
  relatedPosts: BlogPost[];
}) {
  const { openBookingModal } = useModal();
  const [copied, setCopied] = useState(false);

  // Reading Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Convert raw markdown string into clean HTML sections
  const renderFormattedContent = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeBuffer: string[] = [];

    lines.forEach((line, idx) => {
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre
              key={`code-${idx}`}
              className="my-6 max-w-full overflow-x-auto rounded-none border border-white/15 bg-[#080808] p-4 sm:p-5 font-mono text-xs text-zinc-200"
            >
              <code>{codeBuffer.join("\n")}</code>
            </pre>
          );
          codeBuffer = [];
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBuffer.push(line);
        return;
      }

      if (line.startsWith("## ")) {
        const text = line.replace("## ", "");
        const id = text
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-");
        elements.push(
          <h2
            key={`h2-${idx}`}
            id={id}
            className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-heading mt-12 mb-4 scroll-mt-28 break-words"
          >
            {text}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        const text = line.replace("### ", "");
        elements.push(
          <h3
            key={`h3-${idx}`}
            className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-100 font-heading mt-8 mb-3 break-words"
          >
            {text}
          </h3>
        );
      } else if (line.startsWith("- ")) {
        const text = line.replace("- ", "");
        elements.push(
          <li
            key={`li-${idx}`}
            className="text-zinc-300 text-sm sm:text-base leading-relaxed ml-4 list-disc my-1.5 break-words"
          >
            {text}
          </li>
        );
      } else if (line.trim().length > 0) {
        elements.push(
          <p
            key={`p-${idx}`}
            className="text-zinc-300 text-sm sm:text-base leading-relaxed my-4 break-words"
          >
            {line}
          </p>
        );
      }
    });

    return elements;
  };

  return (
    <div className="w-full bg-[#000000] text-white min-h-screen relative">
      {/* Top Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-white z-50 origin-left"
        style={{ scaleX }}
      />

      <article className="pt-32 sm:pt-40 pb-24 px-6 sm:px-8 max-w-7xl mx-auto space-y-12">
        {/* Back Link & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 text-xs font-mono">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Publications</span>
          </Link>

          <div className="flex items-center gap-2 text-zinc-500">
            <span>Publications</span>
            <span>/</span>
            <span className="text-zinc-300">{post.category}</span>
          </div>
        </div>

        {/* Article Header */}
        <header className="max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400">
            <span className="text-white font-semibold uppercase tracking-wider">
              {post.category}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {post.readingTime}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {post.publishedAt}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-heading leading-[1.08]">
            {post.title}
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg lg:text-xl font-sans leading-relaxed">
            {post.subtitle}
          </p>

          {/* Author Byline & Availability Anchor */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 rounded-none border border-white/20 bg-[#080808] overflow-hidden">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div>
                <span className="font-heading font-semibold text-white text-sm sm:text-base block">
                  {post.author.name}
                </span>
                <span className="text-xs font-mono text-zinc-400 block">
                  {post.author.role}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/30 transition-all cursor-pointer"
                title="Copy share link"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-green-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Share</span>
                  </>
                )}
              </button>
              <button
                onClick={openBookingModal}
                className="inline-flex items-center gap-1.5 bg-white text-black px-4 py-1.5 text-xs font-semibold hover:bg-zinc-200 transition-all cursor-pointer"
              >
                <span>Book Call</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* Featured Header Hero Image */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-none border border-white/15 bg-[#080808] overflow-hidden shadow-2xl">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover object-center contrast-105 brightness-95"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-white/90">
            <span>Target Focus: {post.category}</span>
            <span>Verified 4+ Years Experience</span>
          </div>
        </div>

        {/* Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-6">
          {/* Main Article Body (col-span-8) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Table of Contents: Mobile only */}
            {post.toc.length > 0 && (
              <div className="block lg:hidden rounded-none border border-white/10 bg-[#060608] p-6 space-y-3 font-mono text-xs">
                <span className="text-zinc-500 uppercase tracking-widest block">
                  Table of Contents
                </span>
                <ul className="space-y-2">
                  {post.toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-zinc-300 hover:text-white transition-colors"
                      >
                        → {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Article Rendered Content */}
            <div className="article-body">{renderFormattedContent(post.content)}</div>

            {/* Mid-Article Sales Funnel Box */}
            <div className="my-12 rounded-none border border-white/20 bg-[#060608] p-8 sm:p-10 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400">
                <ShieldCheck className="h-4 w-4 text-white" />
                <span>Confidential Engineering Advisory</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-white font-heading">
                {post.callout.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {post.callout.text}
              </p>
              <div className="pt-2">
                <button
                  onClick={openBookingModal}
                  className="rounded-none bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-black hover:bg-zinc-200 transition-all cursor-pointer"
                >
                  {post.callout.ctaText}
                </button>
              </div>
            </div>

            {/* Target Keywords Metadata Tagging */}
            <div className="pt-8 border-t border-white/10 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block">
                Targeted Keywords & Indexing
              </span>
              <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
                {post.targetKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="border border-white/10 bg-white/[0.03] px-3 py-1"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Author Biography Card */}
            <div className="pt-8 border-t border-white/10">
              <div className="rounded-none border border-white/10 bg-[#060608] p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="relative h-20 w-20 shrink-0 rounded-none border border-white/20 bg-[#080808] overflow-hidden">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                    Written by
                  </span>
                  <h4 className="text-lg font-bold text-white font-heading">
                    {post.author.name}
                  </h4>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                    {post.author.bio}
                  </p>
                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-400 pt-1">
                    <a
                      href="https://www.linkedin.com/in/fahad-rehmani/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      LinkedIn
                    </a>
                    <span>•</span>
                    <a
                      href="https://github.com/fahaduck"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      GitHub (fahaduck)
                    </a>
                    <span>•</span>
                    <a
                      href="mailto:inquire@fahadrehmani.com"
                      className="hover:text-white transition-colors"
                    >
                      inquire@fahadrehmani.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Desktop Sidebar (col-span-4) */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="sticky top-28 space-y-8">
              {/* Desktop Table of Contents */}
              {post.toc.length > 0 && (
                <div className="hidden lg:block rounded-none border border-white/10 bg-[#060608] p-6 space-y-4 font-mono text-xs">
                  <span className="text-zinc-500 uppercase tracking-widest block text-[11px]">
                    Table of Contents
                  </span>
                  <nav className="space-y-2.5">
                    {post.toc.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="block text-zinc-400 hover:text-white transition-colors leading-snug"
                      >
                        {item.title}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Fractional Booking Sidebar Funnel */}
              <div className="rounded-none border border-white/15 bg-[#060608] p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2 text-xs font-mono text-white">
                  <CalendarDays className="h-4 w-4" />
                  <span className="font-semibold uppercase tracking-wider">
                    Direct Partnership
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white font-heading leading-snug">
                  Scale your product with an embedded Tech Lead
                </h4>

                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Available for select fractional partnerships starting Q2/Q3. 30-minute discovery calls are conducted directly with Fahad.
                </p>

                <div className="space-y-3 pt-2">
                  <button
                    onClick={openBookingModal}
                    className="w-full rounded-none bg-white py-3 text-xs font-semibold text-black hover:bg-zinc-200 transition-all cursor-pointer text-center block"
                  >
                    Book Discovery Call
                  </button>
                  <a
                    href="mailto:inquire@fahadrehmani.com"
                    className="w-full rounded-none border border-white/15 py-3 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/30 transition-all text-center block"
                  >
                    inquire@fahadrehmani.com
                  </a>
                </div>

                <div className="pt-2 border-t border-white/10 text-[11px] font-mono text-zinc-500 space-y-1">
                  <div>✓ Response SLA: &lt; 4 Hours</div>
                  <div>✓ Direct Principal Commitment</div>
                  <div>✓ Next.js 15 & High Concurrency</div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Publications */}
        {relatedPosts.length > 0 && (
          <div className="pt-16 border-t border-white/10 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                  Continue Reading
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white font-heading mt-1">
                  Related Publications
                </h3>
              </div>
              <Link
                href="/blog"
                className="text-xs font-mono text-white hover:text-zinc-300 flex items-center gap-1"
              >
                All 20 articles <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="rounded-none border border-white/10 bg-[#060608] p-6 hover:border-white/20 transition-all block group"
                >
                  <div className="text-[11px] font-mono text-zinc-400 uppercase mb-2">
                    {rel.category} • {rel.readingTime}
                  </div>
                  <h4 className="text-base font-bold text-white font-heading group-hover:text-zinc-200 transition-colors line-clamp-2 mb-2">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-zinc-400 line-clamp-2 mb-4">
                    {rel.excerpt}
                  </p>
                  <span className="text-xs font-mono text-white flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Read article <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
