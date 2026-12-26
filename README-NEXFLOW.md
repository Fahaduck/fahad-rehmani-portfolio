# NexFlow site: deploy and operate

NexFlow lives inside this repo. Route `/nexflow` is the company landing page.
Subdomain `nexflow.fahadrehmani.com` rewrites root to `/nexflow` via
`src/middleware.ts`. Blog, admin and API paths work on both domains.
Main domain `fahadrehmani.com` is untouched by the middleware.

Positioning rule: NexFlow is AI consultants. Audit first, find the real pain
point, build the system that fits. Never pitch NexFlow as an AI receptionist
company. No invented metrics, testimonials or logos anywhere on the site.

## Deploy on Vercel

1. Push this repo to GitHub (Fahad's account) or import it in Vercel from
   GitHub: Add New Project, select the repo, framework Next.js, deploy.
2. In the Vercel project: Settings, Domains, add `nexflow.fahadrehmani.com`.
   Vercel shows the DNS record it expects.
3. In Namecheap (Fahad does this in his own Chrome, never share the password):
   Domain List, fahadrehmani.com, Advanced DNS, Add New Record:
   - Type: CNAME Record
   - Host: `nexflow`
   - Value: `cname.vercel-dns.com`
   - TTL: Automatic
   Save. Propagation is usually minutes, sometimes a few hours.
4. Back in Vercel, wait for the domain to show Valid Configuration and SSL
   issued. Then open https://nexflow.fahadrehmani.com/ and check the
   NexFlow page loads at root, /blog works, /admin asks for password.

## Environment variables (Vercel: Settings, Environment Variables)

- `ADMIN_PASSWORD` (required): password for /admin. Choose a strong one,
  store it in a password manager, never commit it to the repo.

Local dev: create `.env.local` with `ADMIN_PASSWORD=your-password`.

## Admin dashboard

- URL: `/admin` on either domain.
- Sign in with ADMIN_PASSWORD. Session cookie lasts 12 hours.
- Shows blog post list and audit leads submitted from the same browser
  (localStorage), plus the publishing checklist.
- Blog publishing is code based for speed and SEO: add a post object to
  `src/lib/data/blog-posts.ts` (category "AI Automation" for NexFlow
  articles), include an FAQ section and an internal link to /nexflow,
  run `npm run build`, deploy, then request indexing in Google Search
  Console for the new URL.

## Audit leads

- Form on /nexflow posts to `/api/leads`.
- Dev: leads append to `data/leads.json` (gitignored).
- Production: Vercel filesystem is ephemeral, leads are written to server
  logs only. Before driving real traffic, wire one of: Vercel Postgres,
  Supabase, Turso, or an email/webhook notification inside
  `src/app/api/leads/route.ts`. Until then, the booking link
  (Cal.com) is the reliable conversion path.

## SEO / AEO / GEO

- /nexflow has canonical https://nexflow.fahadrehmani.com/, OpenGraph,
  JSON-LD Organization + Service + FAQPage.
- `public/llms.txt` describes the NexFlow entity, services, founder,
  contact and booking for AI search systems.
- `src/app/sitemap.ts` includes the subdomain root, /nexflow and all blog
  posts. `src/app/robots.ts` allows all and points to the sitemap.
- After deploy: add nexflow.fahadrehmani.com as a property in Google
  Search Console, submit sitemap.xml, request indexing for / and the
  three NexFlow articles.
- Publishing rhythm: one article per pain point and service, FAQ section
  in every article, internal links to /nexflow, author Fahad Rehmani.

## Local development

```bash
npm install
npm run dev    # http://localhost:3000/nexflow
npm run build  # must pass before deploy
```
