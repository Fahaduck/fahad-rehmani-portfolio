# Complete Detailed Explanatory Prompt: Fahad Rehmani Portfolio + NexFlow Website

This document explains the whole project from A to Z. Give it to any coding agent, OpenCode, Claude Code, or a human developer, together with MASTER-PROMPT.md, context.md, memory.md and skills.md. Nothing in this document is decoration. Every rule exists because a previous version broke it and the founder rejected the result.

## 1. Who this is for

Fahad Rehmani is a web developer and AI automation builder based in Bahawalpur, Punjab, Pakistan. He has three years in the field. He founded NexFlow about six months before December 2026. NexFlow is an AI consulting practice. The offer works in a fixed order. First a free audit of how a small business handles leads, quotes, jobs, follow ups and admin. Then a paid pilot that fixes one pain point end to end. Then a complete system if the pilot proves value.

NexFlow is not an AI receptionist company. Answering calls is one tool among many. Some businesses lose money on missed calls. Others lose it on slow quotations, unassigned jobs, or follow ups that never happen. The audit decides what to build. Any page, post, tool or message that presents NexFlow as a receptionist product is wrong and must be rewritten.

Defensible proof, and only this proof, may appear on the site. Live client website work. A CRM and dashboard built for a logistics company. Personal systems built end to end. Three years in the field. Founder builds and deals with clients directly. Everything else is invented and banned: no client logos, no testimonials, no user counts, no percentage improvements, no revenue figures, no years beyond three, no app counts, no scale claims. Earlier versions of this portfolio claimed four plus years, forty five shipped apps, fourteen point five million peak scale, and case metrics like plus three hundred ten percent checkout. All of it was unverifiable. All of it comes out, everywhere, including metadata, schema, blog posts, case data files and alt text.

Contact facts. Booking link https://cal.com/fahad-rehmani-6dcwr8/intro-call, thirty minute intro call. Email fahad@fahadrehmani.com. Personal email addresses never appear on the site. Prices never appear on the site. Scope and price are agreed after the audit, in writing, before work starts.

## 2. What the site must do

The site has four jobs, in this order.

First, trust. A prospect who receives a cold email, a LinkedIn message or a referral will check this site before replying. The site must read like a real practice run by a real person, with a real photo, real work, and claims that survive scrutiny. If a claim cannot be defended on a call, it does not go on the page.

Second, conversion. Every page ends at one of two actions: request the free audit through the form, or book the thirty minute call. No page ends nowhere. No page offers five competing actions. The audit form asks for name, business, email, and the problem in their words. Fields stay minimal because every extra field costs replies.

Third, search and AI discovery. Blog articles and free tools target questions small business owners already search. Pages carry clean metadata, canonical URLs, FAQ schema where questions are real, Organization and Service schema for NexFlow, an llms.txt file describing the entity for AI systems, a sitemap that includes every public route, and robots rules that allow crawling. Ranking takes weeks to months of publishing. Nobody promises positions or dates.

Fourth, AdSense readiness. The blog and tools section is built so Google AdSense can approve the domain later. That means original content with an author byline, an about page that identifies the author, a privacy policy covering cookies and advertising, terms, a contact page, clear navigation, no thin pages, no copied text, no placeholder content. Code makes the site ready. Approval itself needs the live domain, enough original posts, and real traffic. State this plainly in every report. Never guarantee approval.

## 3. Current state of the codebase, analyzed

Repository: github.com/Fahaduck/fahad-rehmani-portfolio, cloned locally as nexflow-site-src. Stack: Next.js 15, React 19, TypeScript, Tailwind CSS 3, framer-motion, lucide icons. About six thousand seven hundred lines of source before the NexFlow work.

Routes that exist. The portfolio home at slash, redesigned light and sharp in December 2026. About, case and contact pages, still carrying the old fractional engineering positioning until the current build pass fixes them. Blog index and blog article route, twenty posts stored in src/lib/data/blog-posts.ts, including three NexFlow audit articles: ai-audit-for-small-business, missed-leads-follow-up-system, quotation-to-job-assignment-automation. The NexFlow landing page at /nexflow, with middleware rewriting the nexflow subdomain root to it, so nexflow.fahadrehmani.com serves the landing while the main domain serves the portfolio. An admin page at /admin behind a password gate using the ADMIN_PASSWORD environment variable, a timing safe comparison, and an httpOnly cookie. API routes for leads and admin login. Sitemap, robots, llms.txt.

Known weaknesses to fix, not hide. The leads API stores to a local JSON file in development and only logs in production, so a real database or email webhook must be wired before traffic arrives. The Cal.com booking link is the reliable conversion path until then. Older blog posts and the case studies data file still contain invented metrics. The admin panel lists posts and leads and carries checklists, but publishing still means editing the data file and redeploying. That is acceptable for now and must be described honestly, never sold as a full CMS.

## 4. Design guidelines, complete

The founder rejected three versions. Version one read like a presentation deck. Version two had a logo and dashboard but still felt templated. Version three had badges, pill labels, rounded cards and soft shadows, and he named it correctly: it looked AI generated. The portfolio home redesign set the approved direction. Follow it everywhere.

Canvas. Light theme only for now. Cream background #FAF7F2, ink navy #0F1F3D for text and dark sections, signal blue #2563EB for links and primary actions where needed, one gold #C9A227 used sparingly, a gold rule under a photo, a gold underline stroke, a gold node in a process line. One gold moment per screen. Leak red appears only inside example dashboards to flag stalled work. No purple. No indigo. No gradients anywhere. No glow. No glassmorphism. No mascots.

Shape. Sharp corners everywhere. Border radius zero on buttons, panels, inputs, images and tables. No badges. No pills. No cards with shadows. No floating panels. Structure comes from hairline rules, ruled rows, table lines, and spacing. A section is a heading, a rule, and rows. Work is a table: name, description, role. Services are numbered editorial rows that may invert to navy on hover. Pains are ledger rows. FAQ items are ruled rows that expand.

Typography. Syne for headings, bold, tight tracking, large sizes, headline lines broken deliberately so the argument reads in order. Inter for body, generous line height, line length under eighty characters. JetBrains Mono only for ticket data inside example dashboards and small factual labels. Sentence case everywhere. All caps tracked micro labels are banned; they were a slop tell caught in audit. No eyebrow labels above headings unless the label carries real information. No single word colored inside a headline as decoration. The gold underline under one phrase in the NexFlow hero is the one allowed exception because it marks the leak, the subject of the page.

Layout. Editorial, asymmetric where it helps. Hero: argument on the left, founder photo or audit dashboard on the right, photo with caption and gold rule, never a tilted card with shadow. Dashboard example: three columns, leads in, quotes out, jobs running, stalled items flagged, labelled example in plain text, audit finding stated under it. Process: horizontal line with nodes, audit node gold. Footer: navy, giant NexFlow wordmark, dual call to action, contact facts. Mobile first: headline and both calls to action fit the first screen at three hundred ninety pixels wide, buttons full width stacked, no horizontal scroll, sticky bar solid cream so text stays readable over dark sections.

Motion. Subtle and functional. A marquee of pain points may run on the NexFlow page with reduced motion respected. A dot may travel the pipeline line. Leak flags may pulse. Nothing bounces, nothing parallaxes for show, nothing delays reading. Every animation disables under prefers-reduced-motion.

Logo. The mark shows work channels flowing through an audit gate and leaving as one clean line, the middle channel gold because the leak is what the audit finds first. Thick flat strokes, reads at favicon size, navy rounded square favicon is the single allowed rounded shape because platform icons require it. Wordmark: Nex in ink, Flow in gold, Syne bold. Component lives in src/components/nexflow/logo.tsx with dark and light variants. Brand system documented in BRAND-NEXFLOW.md: color roles, type, layout principles, voice rules. Update that file when the system changes, never let code and document drift apart.

Accessibility. Visible labels on every form field, autocomplete attributes, focus rings that can be seen, alt text that describes the photo, semantic headings in order, buttons that are buttons and links that are links, color contrast that passes on cream and navy, keyboard reachable FAQ and navigation.

## 5. Writing guidelines, complete

Write like a sharp human editor, not a template. Banned words and phrases: delve, tapestry, testament, landscape, game-changer, in today's fast-paced world, leverage as a verb of praise, unlock, seamless, elevate, revolutionize, cutting-edge, world-class, and any fake profound wrap up. Banned structures: binary contrast crutches of the form it is not X, it is Y; dramatic one line fragments stacked for effect; colon reveal setups; em dash chains; decorative emoji; divider lines made of dashes or equals signs in copy. Vary sentence length and rhythm. Do not force every section into heading plus three bullets plus summary.

Ground every claim in a provided fact, a number from the founder, or a real constraint. If a source does not support a claim, write what is missing instead of bluffing. Example dashboard data is labelled example. Example tickets say example. Pricing stays off the page because scope follows the audit, and the copy says exactly that.

Voice. Plain, direct, owner to owner. Short sentences where the point is sharp, longer ones where the mechanism needs explaining. The reader is a busy owner who loses work in specific places: a quote sent and never chased, a job won and never assigned, a message answered two days late. Name those moments. Never name a generic transformation.

Outgoing messages to people follow an additional founder rule: no hyphens or dashes of any kind, written the way a person texts. That rule governs emails and direct messages, not website copy, but website copy still avoids em dash chains.

## 6. Skills installed and how to use them

Forty nine skills live in .opencode/skills inside the project. They are not decoration. The founder instruction is explicit: build using the skills, never sideline them. Before each kind of work, read the matching skill file and follow it. Report which skills were read.

Foundation, Addy Osmani agent skills, twenty six skills covering the full lifecycle: spec driven development, planning and task breakdown, incremental implementation, test driven development, debugging and error recovery, code review and quality, security and hardening, performance optimization, accessibility engineering, frontend ui engineering, api and interface design, context engineering, documentation, shipping and launch, and the rest. Use spec and planning before building, review and security before shipping.

Planning discipline: obra superpowers brainstorming, writing plans, verification before completion. Matt Pocock grill-me and grilling for stress testing a feature idea before code. Design: anthropics frontend-design for distinctive intentional visual design, nextlevelbuilder design, design-system and brand for identity, tokens and logo work, Vercel web design guidelines and react best practices for interface quality and Next.js performance, a locally written reverse-engineering-ui skill for extracting layout and conversion patterns from reference sites without copying assets or text. Marketing: Corey Haines copywriting, cro, offers, lead magnets, free tools, ai-seo, seo-audit, programmatic-seo, competitor profiling. Testing: webapp testing and browser testing with devtools, plus the browser-use repository cloned in the skills library for real browser checks.

Skill sources, cloned in ~/workspace/skills-library/agent-skills: addyosmani/agent-skills, obra/superpowers, mattpocock/skills, nextlevelbuilder/ui-ux-pro-max-skill, anthropics/skills, vercel-labs/agent-skills, coreyhaines31/marketingskills, browser-use/browser-use. Update path: pull the library repo, copy changed skill folders into .opencode/skills, note the change in skills.md.

The three project files. context.md holds positioning, proof rules, brand facts and writing rules. memory.md holds project history, decisions, deploy state and loop prevention rules. skills.md maps each skill to the moment it must be read. MASTER-PROMPT.md is the build order. This document is the full explanation. Keep all five current. When a decision changes, edit the file in the same session, not later.

## 7. Pages to build and finish, one by one

Portfolio home, done, reference standard. Cream, sharp, headline naming the founder and the outcome, photo with caption, work table, what I build rows, writing links, contact block. Only defensible facts.

About. Who Fahad is, three years, Pakistan base, NexFlow founder, how he works: audit first, pilot, complete system, builder deals directly. Photo, contact, link to NexFlow and blog. This page carries author identity for AdSense and search, so it must be specific and true.

Case. Real work rows only. NexFlow practice itself. Logistics CRM and dashboard, described by what it does: orders, assignment, status visibility, without naming the client or inventing results. Live client website work, described by scope. Personal systems. Each row: problem, what was built, what it connects to, current state. No percentages. No logos. If a result is unknown, the row says what was delivered and stops.

Contact. Email, booking link, audit form or link to it, response expectations stated plainly, location and working hours in Pakistan time with overlap note for US and UK owners. No fake office address. No map of a place that is not an office.

NexFlow landing. Sharp light treatment matching the portfolio. Hero argument, audit dashboard example as ruled table, pains ledger, audit process line, services rows, end to end system flow with human approval step marked gold, founder proof, FAQ with schema, audit form, navy footer with giant wordmark. Subdomain canonical https://nexflow.fahadrehmani.com, metadata, Open Graph, Twitter card, Organization, Service and FAQPage schema.

Blog index. Sharp light, category list, post rows with title, date, reading time, excerpt written by a human. No card grid. No badge chips for categories; categories are plain text links.

Blog article. Byline with author name linking to about, date, reading time, body with ruled headings, internal links to one tool and to NexFlow where relevant, related posts at the end, FAQ schema only when the article answers real questions. Articles target owner searches: what an AI audit covers, missed lead follow up, quotation to job assignment, review handling, after hours enquiries. Six hundred words minimum of original substance, no filler, no copied text, examples labelled example.

Admin. Password gate, post list with status, leads list, publishing checklist, AdSense checklist, deploy checklist. Honest about limits: publishing edits the data file, leads need a database in production. No fake analytics. No invented traffic numbers anywhere in admin.

Privacy and terms. Privacy covers what the form collects, why, how long it is kept, cookies, advertising cookies when AdSense is added, analytics if added, contact for data requests. Terms cover site use, tool outputs as guidance not professional advice, no guarantee of results, intellectual property. Written plainly, dated, updated when tools or ads change.

## 8. Free SaaS tools, complete specification

Tools exist for three reasons. Owners search for them, so they bring organic traffic. They are useful in under two minutes, so they earn trust and links. Each one ends at the audit, so they convert. Choose tools with existing search demand and thin competition, ground level applicable to owner run businesses, never tools nobody uses. Four tools in the first build.

Missed lead cost calculator at /tools/missed-lead-cost-calculator. Inputs: missed calls or messages per week, average job value, close rate percentage. Output: estimated monthly and yearly value of missed work, with the arithmetic shown so the owner can check it. A short section explains where the leak usually sits and what an audit would measure properly. Call to action: request the free audit. The estimate is labelled an estimate with inputs shown. No invented industry averages presented as facts; if a default value is prefilled, label it as an example the owner should replace.

Quote follow up generator at /tools/quote-follow-up-generator. Inputs: trade or service, days since the quote was sent, tone choice plain or warm. Output: three ready messages for day two, day five and day ten, each with a copy button, written like a person, no dashes in the message text per founder rule. Guidance section: why quotes stall, when to stop chasing, what a follow up system automates.

AI audit checklist at /tools/ai-audit-checklist. Input: business type selector. Output: checklist grouped by leads, quotes, jobs, follow ups, admin, each item a yes or no, score summary naming the weakest group, recommendation of what an audit would examine first. Result can be copied. Call to action under the result.

Review reply generator at /tools/review-reply-generator. Input: paste the review, choose star level and tone. Output: two reply drafts, one short, one detailed, copy buttons, guidance on replying to negative reviews without arguing. No fake review examples presented as real; sample text labelled sample.

Every tool page carries: its own title and description metadata, canonical URL, FAQ schema with real questions, a how it works section in plain language, related blog article links, link to NexFlow audit, sharp light design matching the portfolio, works without login, no data leaves the browser unless the owner submits the audit form, and that fact stated on the page. Tools index at /tools lists all four as ruled rows.

Later tools, only after the first four earn traffic: after hours enquiry cost estimator, job assignment checklist generator, invoice chase message generator. Do not build a tool farm. Thin tool pages hurt AdSense and search. Each tool must be genuinely useful alone.

## 9. Blogging and AdSense plan

Publishing rhythm the founder can sustain: two articles a month minimum, each answering one owner question with a worked example, each linking to a tool and the audit. Categories: AI audit, lead handling, quotations and jobs, follow ups, reviews and reputation, systems for trades. Author byline on every post. Dates real. Updates dated when an article changes materially.

AdSense readiness checklist, also stored in admin: live domain with SSL, privacy policy with advertising disclosure, terms, contact page, about page identifying the author, original posts with no copied text, clear navigation, no thin or placeholder pages, sitemap submitted in Search Console, robots allowing crawl, no prohibited content, ads.txt added after approval with the publisher id Google provides. Application happens on the live domain by the founder himself. Approval is Google's decision. Report readiness, never promise approval or income.

Search and AI discovery: Search Console property for the main domain and the NexFlow subdomain, sitemap submitted, indexing requested for home, NexFlow, tools and the three audit articles first. llms.txt describes Fahad, NexFlow, services, tools and articles in plain text for AI systems. Internal linking: every article links to one tool and the audit, every tool links to one article and the audit, home links to NexFlow, tools and writing. No keyword stuffing. Titles written for owners, not algorithms.

## 10. Engineering rules

Modular code. Logo, dashboard, form, tool calculators each in their own component. No god files. No circular dependencies. No unrequested abstractions. TypeScript strict, build must pass with no type errors suppressed. Server components by default, client components only where interaction needs them, calculators and form. No heavy libraries for simple math. Images optimized, photo served at sensible size, no layout shift from late loading media.

Security. Admin password only from environment variable, never in code, never in chat. Timing safe comparison, httpOnly cookie, no admin data in client bundles. Leads API validates every field, rejects oversized payloads, never echoes secrets. No API keys in the repository. No analytics or ad scripts added without founder approval. Dependencies kept current enough to avoid known critical vulnerabilities, updates tested with a build before deploy.

Performance. First load JavaScript kept lean, the NexFlow page measured around one hundred nine kilobytes first load and should stay in that range. Fonts loaded through Next font optimization. No render blocking third party scripts. Lighthouse checks on home, NexFlow and one tool before deploy, mobile profile, fix what is cheap, report what remains.

Verification before completion, from the superpowers skill. Build passes. Every route returns two hundred on the local server. Form posts successfully in development. Wrong admin password rejected. Screenshots desktop twelve eighty by nine hundred and mobile three ninety by eight forty four for home, NexFlow and one tool, read by the builder, overlaps fixed, one iteration minimum. Schema present in served HTML. Sitemap includes new routes. A claim of done without these checks is not done.

## 11. Loop prevention and working rules

Maximum two retries for the same error. On the third failure, stop and hand off with what failed and why. No duplicate tool calls with identical arguments more than twice. If the last two status messages repeat the same plan or warning, halt and ask for manual input. Stop as soon as the verifiable exit condition is met: build passes, file written, route returns two hundred, screenshot clean. No extra polish loops unless asked. If an edit introduces a new error instead of clearing the original, revert to the last known good state instead of stacking another patch.

OpenCode note. OpenCode 1.19.6 is installed in the CLI with forty nine skills in the project and master prompts ready. Its free models hung twice with zero output in December 2026 testing. Founder rule: give the task to OpenCode first with the master prompt, and when its limit ends, Cooper takes over with the same files and order. Never claim OpenCode did work it did not do. Report model, output and files changed honestly, or report the hang plainly.

## 12. Deploy sequence and founder only steps

Code is delivered as a zip and through the GitHub repository. Deploy: push to GitHub, import into Vercel, set ADMIN_PASSWORD environment variable to a strong value the founder chooses, add domain nexflow.fahadrehmani.com in Vercel, add one DNS record at Namecheap, CNAME host nexflow value cname.vercel-dns.com, wait for SSL, verify subdomain serves the landing, main domain serves the portfolio, submit sitemaps in Search Console, wire leads storage to a database or email webhook before sending traffic, then apply for AdSense on the live domain when posts and traffic justify it.

Founder only, never delegated: passwords of any kind in chat, Namecheap and Vercel account actions in his own browser, AdSense application, Search Console ownership verification, choosing the admin password, approving any claim about his work before it publishes. The agent prepares everything up to those steps and states exactly what remains.

## 13. Audit pass before finishing

Before any delivery, run a separate audit and include it in the report. List every assumption made. List edge cases checked: mobile first screen, reduced motion, form error path pointing to email, sticky bar readability over dark sections, giant footer wordmark without horizontal scroll, calculator inputs at zero and at extreme values, copy buttons without clipboard permission. List slop tells caught and fixed: badges, pills, rounded cards, shadows, gradients, glow, glass, all caps labels, binary contrast lines, dramatic fragments, colon reveals, banned clichés, invented numbers, placeholder metrics. Scan the built pages for banned words and old claims. If the scan finds any, fix and rebuild before reporting.

## 14. What success looks like

A prospect lands on the portfolio and sees a real builder with a clear offer and proof that holds up. An owner searches a problem, lands on a tool or article, gets a useful answer in two minutes, and sees the audit as the obvious next step. Google can crawl, index and eventually approve the domain for ads because the content is original and the site is complete. The founder can show the site on a call without wincing at a claim. Every number on the site can be defended, every page ends at a next step, and nothing on the screen looks like a template wearing a logo.
