# NexFlow Brand Identity

## Idea
NexFlow audits how work moves through a business, finds where it leaks, then
builds the system that fixes that leak. The identity is drawn from that world:
dispatch boards, job tickets, pipelines, ledgers. Not generic AI imagery,
no robots, no gradients, no glow, no purple.

## Logo
The mark is three work channels (leads, quotes, jobs) flowing left to right
through one audit gate, then leaving as one clean line. The gate is the audit:
everything passes through inspection before it becomes a system. The middle
channel is gold, the leak the audit finds first. Flat strokes, round terminals,
works at 16px favicon size and in single colour.

Lockup: mark left, wordmark right. "Nex" in ink navy, "Flow" in gold, set in
Syne Bold with tight tracking. Clear space equals the height of the gate.
Never stretch, never add effects, never place on busy photography.

Files: `src/components/nexflow/logo.tsx` (inline SVG component, currentColor
aware), `public/nexflow-icon.svg` (favicon / app icon, navy tile).

## Colour
- Ink navy `#0F1F3D` primary text, dark panels, header
- Paper cream `#FAF7F2` page ground, light panels
- Signal blue `#2563EB` links, secondary actions, pipeline in motion
- Audit gold `#C9A227` the found leak, primary CTA, logo accent. One gold
  moment per screen, it marks where money is leaking or where to act.
- Ledger line `rgba(15,31,61,.14)` hairline rules, ticket borders
- Leak red `#B42318` used only inside product mockups to flag a stalled item,
  never as brand decoration

## Type
- Display: Syne Bold, tight tracking, sentence case, big editorial sizes.
  Headlines state the argument plainly, no single word colour tricks.
- Body: Inter, 17 to 19px, line length under 70 characters.
- Data: JetBrains Mono for ticket labels, timestamps, pipeline states. Mono is
  functional here, it is how dispatch boards label work, not decoration.

## Layout principles
- Asymmetric editorial grid, content offset, dashboard mock overlaps section
  boundaries so the page feels like a working board, not stacked slides.
- Ledger rows with hairline rules instead of identical rounded cards.
- Corner radius small and consistent (6 to 10px), shadows only under the
  dashboard mock to lift it off the page.
- One memorable element per page: the audit dashboard with the leak flagged.
  Everything else stays quiet.
- Motion: one subtle pulse on the leak flag, hover states that answer the
  pointer. Reduced motion respected.

## Voice
Plain, specific, owner language: leads, quotes, jobs, follow ups, money
leaking. No banned AI vocabulary, no invented numbers, no testimonials we
cannot show. Every claim must be provable or labelled as an example.
