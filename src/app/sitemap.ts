import { MetadataRoute } from "next";
import { blogPosts } from "@/lib/data/blog-posts";
import { systems, tools, work } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://fahadrehmani.com";
  const now = new Date();
  const page = (url: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") =>
    ({ url, lastModified: now, changeFrequency, priority });
  return [
    page(base, 1.0, "weekly"),
    page("https://nexflow.fahadrehmani.com/", 1.0, "weekly"),
    page(`${base}/nexflow`, 0.95, "weekly"),
    page(`${base}/audit`, 0.95, "weekly"),
    page(`${base}/work`, 0.9, "weekly"),
    ...work.map((w) => page(`${base}/work/${w.slug}`, 0.8)),
    page(`${base}/about`, 0.8),
    page(`${base}/systems`, 0.9, "weekly"),
    ...systems.map((s) => page(`${base}/systems/${s.slug}`, 0.85)),
    page(`${base}/tools`, 0.9, "weekly"),
    ...tools.map((t) => page(`${base}/tools/${t.slug}`, 0.85)),
    page(`${base}/blog`, 0.9, "weekly"),
    ...blogPosts.map((p) => page(`${base}/blog/${p.slug}`, 0.85)),
    page(`${base}/faq`, 0.8),
    page(`${base}/contact`, 0.9, "weekly"),
    page(`${base}/privacy`, 0.3, "yearly"),
    page(`${base}/terms`, 0.3, "yearly"),
  ];
}
