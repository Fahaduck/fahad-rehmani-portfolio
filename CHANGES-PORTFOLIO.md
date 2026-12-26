# Portfolio changes, 2026-12-26

## Analysis of the old portfolio
- Positioning said Fractional Engineering Leader and Principal Architect for funded startups. That is not Fahad's offer. NexFlow audit first consulting is the offer.
- Claims on the home page included 4+ years, 45+ shipped apps, 14.5M peak scale, plus client logos and case metrics like +310 percent checkout and a 4.5M dollar roadmap. None of that is defensible. Fahad has three years in web development and AI automation.
- Design was a black template with 3D hero, particles, rounded cards, badges and stat blocks. Fahad rejected that language as AI looking.

## Files changed
1. `src/components/pages/home-client.tsx` rewritten. Light cream page, sharp corners everywhere, no badges, no pills, no cards, no shadows. Big Syne headline, real photo with caption and one gold rule, Work as ruled table rows, What I build as ruled rows, Writing links to the three NexFlow articles, contact section with Cal.com and fahad@fahadrehmani.com. Copy uses only defensible facts: three years, NexFlow founder, logistics CRM and dashboard, live client website, personal systems.
2. `src/components/layout/navbar.tsx` home route only: cream bar, navy text, square gold mark, square navy Book a call button, light mobile drawer. Other routes keep their existing dark bar.
3. `src/components/layout/footer.tsx` home route only: cream footer, founder line instead of fractional partnerships line, email corrected to fahad@fahadrehmani.com.
4. `src/app/layout.tsx` site title and description corrected to web developer and AI automation builder, three years, NexFlow founder. Fractional leader wording removed from metadata.

## Not changed yet, flagged
- `/about`, `/case`, `/contact` and older blog posts still carry fractional positioning and the old claims in their own files. They need the same pass before this goes live, otherwise a visitor clicking About reads a different person.
- Case study data in `src/lib/data/case-studies.ts` still holds invented metrics. Home no longer shows them. Delete or rewrite with real work before deploy.
- `/nexflow` page untouched in this pass, still v3 with badges and rounding. It gets the same sharp light treatment next, after Fahad approves the portfolio direction.

## Verification
- `npm run build` passes.
- Home and /nexflow both serve 200 on port 3100.
- Screenshots: `~/workspace/portfolio-v2-desktop.png`, `~/workspace/portfolio-v2-mobile.png`. Read and checked, no overlap, buttons fit, photo caption clear.
