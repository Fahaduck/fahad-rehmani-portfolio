import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/posts-store";
import { PageHead, AuditCta } from "@/components/site/chrome";
import { BlogSearch } from "@/components/site/search-lists";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Blog, systems for small business owners",
  description: "Original articles on AI audits, lead handling, quotations, follow ups and reviews. Written by Fahad Rehmani, founder of NexFlow.",
  alternates: { canonical: "https://fahadrehmani.com/blog" },
};

export default async function Page() {
  const posts = await getPublishedPosts();
  return <div className="pb-20">
    <PageHead kicker="Blog" title={<>Find the leak.<br />Fix the system.</>} intro="Original articles for owners of service businesses. Worked examples are labelled as examples, claims carry sources or they do not run." />
    <section className="px-5 pt-14 sm:px-12">
      <BlogSearch posts={posts.map((p) => ({ slug: p.slug, title: p.title, category: p.category, publishedAt: p.publishedAt, readingTime: p.readingTime, excerpt: p.excerpt }))} />
      <div className="mt-14"><AuditCta /></div>
    </section>
  </div>;
}
