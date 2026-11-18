# Ochre Landing Page — Integration Notes

## Files
- `page.tsx` → drop into `app/page.tsx` in your Next.js project (App Router). It's a
  single client component; split it into files under `components/` if you want smaller
  units, but it works as-is.
- `globals-additions.css` → merge these custom properties and font imports into your
  existing `globals.css`. In production, swap the Google/Fontshare `@import` calls for
  `next/font` (better performance, no FOUC).

## Install
```bash
npm install framer-motion
```
Tailwind is used only for layout utilities (grid, flex, spacing, rounded corners) —
all color and type values come from the CSS variables, so your `tailwind.config`
doesn't need new color tokens unless you want them there too.

## Design plan (why it looks like this)
- **Palette** — warm espresso base (`#14100c`) instead of the cream-paper +
  terracotta combination that's become the default "AI startup" look. Ochre gold
  (`#c9812f`, `#e8b063`) does the accent work in layered tones rather than one flat
  highlight color.
- **Type** — Fraunces (display) for its optical-size warmth and editorial italic,
  paired with General Sans (body) and JetBrains Mono for labels/facet numbers —
  a deliberate three-role system rather than one sans-serif doing everything.
- **Signature element** — `FacetMark`, a single-stroke wireframe crystal built from
  your actual brand asset. It isn't decoration: it rotates with scroll + cursor in
  the hero, and its six facets double as the navigation in the Interactive Showcase
  section (hover a facet, the copy panel changes). That's the one place the design
  spends its boldness — everything else stays quiet.
- **Motion** — scroll-linked rotation (Hero, Process line), cursor-reactive tilt
  (Hero mark) and radial hover glow (cards) replace generic fade-ins. Respects
  `prefers-reduced-motion` via the CSS in `globals-additions.css`.
- **No fabricated logos** — the proof strip lists audience categories instead of
  invented client names/logos, since no real logos were provided.

## Before you ship
- Swap the placeholder testimonials for real, attributed quotes.
- Replace the invented product copy (Ochre's actual feature set/positioning) with
  your real messaging — the copy here is a structural placeholder that follows the
  facet metaphor, not final marketing copy.
- If you want the R3F particle-morph system from your other Ochre build layered
  into the hero instead of the CSS `FacetMark`, the mark can be swapped for a
  `<Canvas>` while keeping the same layout/timing.
