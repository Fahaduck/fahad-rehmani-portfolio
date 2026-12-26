# Master Prompt: Fahad Rehmani Portfolio + NexFlow, AdSense Ready SaaS Site

Read first: context.md, memory.md, skills.md, CHANGES-PORTFOLIO.md.
Read skills before building: .opencode/skills/design/SKILL.md, frontend-design, copywriting, cro, free-tools, lead-magnets, ai-seo, seo-audit, programmatic-seo, security-and-hardening, verification-before-completion.

## Current site copy, analyzed
Routes: / portfolio home (light sharp redesign done), /about, /case, /contact (old fractional positioning, invented claims), /blog + /blog/[slug] (20 posts in src/lib/data/blog-posts.ts, 3 NexFlow audit articles added), /nexflow landing, /admin password gate, /api/leads, /api/admin/login, middleware subdomain rewrite, sitemap, robots, llms.txt.
Stack: Next.js 15, React 19, Tailwind 3, framer-motion, lucide. Brand navy #0F1F3D, cream #FAF7F2, gold #C9A227, Syne headings, Inter body.
Truth rules: Fahad Rehmani, 3 years web dev and AI automation, NexFlow founder, audit first AI consulting, live client work, logistics CRM/dashboard. No invented metrics, testimonials, logos, years. Remove 4+ years, 45+ apps, 14.5M, percentage case metrics, fractional positioning everywhere.
Design rules: light theme, sharp corners, no badges, no pills, no rounded cards, no shadows, no gradients, no glow, no glass. Editorial ruled rows, big type, spacing carries hierarchy. Sharp human copy, no AI cliches, no binary contrast, no colon reveals.

## Build in this order
1. /about, /case, /contact: same sharp light treatment, truthful copy. Case page: real work rows only (NexFlow, logistics CRM, live client site, personal systems), no invented results.
2. /nexflow: same sharp light treatment, remove badges/cards/rounding, keep audit dashboard as ruled table, form, FAQ schema, booking CTA.
3. SaaS free tools under /tools, each client optimized, searched demand, low competition, ground level useful, email capture to audit:
   - /tools/missed-lead-cost-calculator: inputs missed calls per week, average job value, close rate; output monthly and yearly leak; CTA free audit.
   - /tools/quote-follow-up-generator: inputs trade, days since quote, tone; output ready follow up messages day 2, 5, 10; copy buttons.
   - /tools/ai-audit-checklist: business type selector, checklist of leaks with scoring, result summary, CTA.
   - /tools/review-reply-generator: paste review, choose tone, output reply drafts.
   Each tool: own metadata, FAQ schema, how it works section, related blog links, sharp light design, works without login, no fake numbers.
4. Blog system for AdSense: /blog index sharp light, categories, author page /about link, each post author byline, date, reading time, related posts, internal links to tools and /nexflow. Admin /admin: list posts, leads, publishing checklist, AdSense checklist. Add pages /privacy, /terms, /contact already, about author E-E-A-T. AdSense readiness: original content, navigation, privacy policy with cookies/ads disclosure, no thin pages, sitemap includes tools and posts, robots allows, llms.txt updated. Note in report: AdSense approval needs live domain, original posts volume, traffic; code alone does not guarantee approval.
5. Verify: npm run build passes, all routes 200, screenshot home, nexflow, one tool desktop and mobile, fix overlaps once. Loop prevention: max 2 retries same error, then stop and report.
Report: files changed, routes added, remaining risks, what needs Fahad (deploy, DNS, ADMIN_PASSWORD, leads DB, AdSense application on live domain).
