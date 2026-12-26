export type BlogCategory =
  | "All"
  | "AI Automation"
  | "AI Audit"
  | "Lead Handling"
  | "Quotations and Jobs"
  | "Follow Ups"
  | "Reviews"
  | "Systems for Trades";

export interface TableOfContentsItem {
  id: string;
  title: string;
}

export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  targetKeywords: string[];
  publishedAt: string;
  readingTime: string;
  author: BlogAuthor;
  image: string;
  featured?: boolean;
  isFlagshipFounder?: boolean;
  toc: TableOfContentsItem[];
  callout: {
    title: string;
    text: string;
    ctaText: string;
  };
  content: string;
  status?: "draft" | "published";
}
