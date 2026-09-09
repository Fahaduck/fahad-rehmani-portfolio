export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  client: string;
  year: string;
  scope: string;
  metrics: string;
  image: string;
  tags: string[];
  featuredHome: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "mobile-checkout",
    title: "310% increased checkout velocity on Mobile Web",
    subtitle: "Re-engineered a multi-step checkout pipeline into a sub-second edge flow, unlocking record mobile conversion rates.",
    client: "Nordic Harvest",
    year: "2025",
    scope: "Mobile Web Architecture, Next.js 15, Edge Functions",
    metrics: "+310% Checkout Velocity",
    image: "/cases/case-mobile-checkout.jpg",
    tags: ["Next.js 15", "Edge Runtime", "Tailwind CSS", "TypeScript"],
    featuredHome: true,
  },
  {
    id: "fundler-ttfb",
    title: "How architecture refactoring took SaaS platform from 4s to 180ms TTFB",
    subtitle: "Eliminated cascading API waterfalls and optimized SSR caching, reducing time-to-first-byte by 95.5%.",
    client: "Fundler SaaS",
    year: "2025",
    scope: "Full-Stack Refactoring, Database Indexing, Turbopack",
    metrics: "4s → 180ms TTFB",
    image: "/cases/case-family-lifestyle.jpg",
    tags: ["React 19", "PostgreSQL", "Redis", "Turborepo"],
    featuredHome: true,
  },
  {
    id: "emergency-sprint",
    title: "Leadership buy-in in a 5-day Lean Architecture sprint",
    subtitle: "Built an institutional MVP proof-of-concept for executive stakeholders, unblocking a $4.5M engineering road-map.",
    client: "iLab Innovation",
    year: "2024",
    scope: "Fractional Tech Leadership, Rapid Prototyping",
    metrics: "5-Day Sprint to $4.5M Road-map",
    image: "/cases/case-office-developers.jpg",
    tags: ["Architecture", "Fractional Lead", "Next.js", "Design System"],
    featuredHome: true,
  },
  {
    id: "b2b-marketplace",
    title: "230% conversion lift on B2B Marketplace in three weeks",
    subtitle: "Redesigned complex multi-vendor bidding flows into frictionless real-time workflows with zero client churn.",
    client: "BonfyDeals",
    year: "2024",
    scope: "Frontend Engineering, WebSockets, Real-time UI",
    metrics: "+230% Conversion Lift",
    image: "/cases/case-woman-workstation.jpg",
    tags: ["WebSockets", "TanStack Query", "Tailwind CSS"],
    featuredHome: false,
  },
  {
    id: "enterprise-regulatory",
    title: "Next.js 15 enterprise platform handling 14.5M annual visits within strict regulatory framework",
    subtitle: "Architected a compliant, high-concurrency public digital storefront meeting WCAG AAA accessibility standards.",
    client: "Systembolaget Enterprise",
    year: "2023",
    scope: "Enterprise Platform Architecture, WCAG AAA, CI/CD",
    metrics: "14.5M Visits / 99.99% Uptime",
    image: "/cases/case-luxury-retail.jpg",
    tags: ["Next.js", "WCAG AAA", "Microfrontends", "GraphQL"],
    featuredHome: false,
  },
];
