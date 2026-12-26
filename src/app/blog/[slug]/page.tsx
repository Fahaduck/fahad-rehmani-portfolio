import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPosts } from "@/lib/posts-store";
import { Markdown } from "@/components/site/markdown";
import { AuditCta } from "@/components/site/chrome";

export const dynamic = "force-dynamic";

async function find(slug: string) {
  const posts = await getPublishedPosts();
  return { post: posts.find((p) => p.slug === slug), posts };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await find(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title, description: post.excerpt,
    keywords: [...post.targetKeywords, ...post.tags],
    authors: [{ name: post.author.name, url: "https://fahadrehmani.com/about" }],
    alternates: { canonical: `https://fahadrehmani.com/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, url: `https://fahadrehmani.com/blog/${post.slug}`, type: "article", authors: [post.author.name] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { post, posts } = await find(slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: post.title, description: post.excerpt,
    author: { "@type": "Person", name: post.author.name, jobTitle: post.author.role, url: "https://fahadrehmani.com/about" },
    publisher: { "@type": "Organization", name: "NexFlow", url: "https://nexflow.fahadrehmani.com/" },
    mainEntityOfPage: `https://fahadrehmani.com/blog/${post.slug}`,
  };
  return <div className="pb-20">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <header className="px-5 pt-14 sm:px-12 sm:pt-20">
      <p className="font-mono text-xs uppercase tracking-[0.16em]"><b className="text-orange">{post.category}</b> / {post.publishedAt} / {post.readingTime}</p>
      <h1 className="mt-5 max-w-5xl text-[40px] font-black leading-[0.98] tracking-[-0.045em] sm:text-[64px]">{post.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#33322f] sm:text-xl">{post.subtitle}</p>
      <div className="mt-8 flex items-center gap-4 border-t-2 border-ink pt-6">
        <Image src="/fahad-portrait.jpg" alt="Fahad Rehmani" width={56} height={56} loading="lazy" sizes="(max-width: 768px) 100vw, 50vw" className="h-14 w-14 object-cover object-[center_20%]" />
        <div>
          <p className="font-extrabold">Fahad Rehmani</p>
          <p className="text-sm text-mut">{post.author.role}</p>
        </div>
      </div>
    </header>
    <article className="max-w-3xl px-5 pt-6 sm:px-12">
      <Markdown content={post.content} />
      <div className="mt-14 border-2 border-ink bg-white p-7">
        <h2 className="text-2xl font-black tracking-[-0.02em]">{post.callout.title}</h2>
        <p className="mt-2 leading-relaxed text-mut">{post.callout.text}</p>
        <div className="mt-6"><AuditCta /></div>
      </div>
      {related.length > 0 && <>
        <h2 className="mb-2 mt-14 text-3xl font-black tracking-[-0.03em]">Keep reading</h2>
        {related.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="flex justify-between gap-4 border-t border-line py-5 text-lg font-bold hover:text-orange">
            <span>{p.title}</span><span>→</span>
          </Link>
        ))}
      </>}
    </article>
  </div>;
}
