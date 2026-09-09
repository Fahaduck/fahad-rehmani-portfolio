import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data/blog-posts";
import { BlogPostClient } from "@/components/pages/blog-post-client";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found — Fahad Rehmani",
    };
  }

  const url = `https://fahadrehmani.com/blog/${post.slug}`;

  return {
    title: `${post.title} — Fahad Rehmani`,
    description: post.excerpt,
    keywords: [...post.targetKeywords, ...post.tags, "Fahad Rehmani"],
    authors: [{ name: post.author.name, url: "https://fahadrehmani.com" }],
    openGraph: {
      title: `${post.title} — Fahad Rehmani`,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: "2026-01-01T00:00:00Z",
      authors: [post.author.name],
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && (p.category === post.category || p.featured))
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: "2026-01-15T08:00:00+00:00",
    dateModified: "2026-03-01T08:00:00+00:00",
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
      url: "https://fahadrehmani.com",
      image: "https://fahadrehmani.com/fahad-portrait.jpg",
    },
    publisher: {
      "@type": "Organization",
      name: "Fahad Rehmani Fractional Engineering Studio",
      url: "https://fahadrehmani.com",
      logo: {
        "@type": "ImageObject",
        url: "https://fahadrehmani.com/icon.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://fahadrehmani.com/blog/${post.slug}`,
    },
    image: `https://fahadrehmani.com${post.image}`,
    keywords: post.targetKeywords.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPostClient post={post} relatedPosts={relatedPosts} />
    </>
  );
}
