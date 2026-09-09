export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "What does a fractional engineering lead do?",
    answer:
      "A fractional engineering leader acts as your high-leverage technical executive and principal builder without the full-time C-suite overhead. I embed directly with your founders and engineering team to unblock architectural bottlenecks, set technology roadmaps, make mission-critical stack decisions, and write key foundational code alongside your developers.",
  },
  {
    question: "How does pricing and commitment work?",
    answer:
      "I work on a transparent monthly retainer or milestone-based engagement, typically spanning 1 to 3 months. Retainers start with guaranteed dedicated weekly capacity, direct Slack/call access, sprint planning leadership, and code review oversight. No long-term lock-in; engagements are scoped to deliver quantifiable business velocity from week one.",
  },
  {
    question: "What tech stack do you specialize in?",
    answer:
      "My core mastery is modern TypeScript ecosystem: Next.js 15 (App Router, Server Components, Turbopack), React 19, Tailwind CSS, Node.js, PostgreSQL, Redis, Edge Computing (Vercel/Cloudflare Workers), and high-concurrency microservices. I also conduct architectural code audits across legacy monolithic frameworks to guide migration strategies.",
  },
  {
    question: "Can you mentor our existing developers?",
    answer:
      "Yes. A core deliverable of my fractional partnership is team leverage. I establish PR review standards, introduce automated CI/CD quality gates, and conduct 1-on-1 architecture pairing sessions so that when my engagement concludes, your internal engineering team operates at a permanently elevated velocity.",
  },
  {
    question: "What is your current availability?",
    answer:
      "To preserve uncompromising quality and principal-level focus, I only accept one or two client partnerships simultaneously. Currently booking for upcoming Q2/Q3 slots. If your timeline requires immediate intervention, we can review scope during a 15-minute discovery call.",
  },
];
