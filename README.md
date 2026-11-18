# Ochre

A premium 3D SaaS marketing site: Next.js App Router, TypeScript, Tailwind,
Framer Motion, Three.js / React Three Fiber, and Lenis smooth scroll.

## Concept

Dust → Sand → Clay → Architecture → Intelligence. The hero is a single
scroll-driven particle system (`components/three/DustField.tsx`) that
morphs continuously between five procedurally generated point clouds as
the user scrolls through the first ~500vh of the page. Everything else —
copy, section pacing, color — is built around that same arc.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build && npm start   # production build
```

> Note: `next/font` fetches Manrope and Inter from Google Fonts at build
> time, so an internet connection is required for `npm run build`. If you
> need to build fully offline, swap the two `next/font/google` imports in
> `app/layout.tsx` for local font files via `next/font/local`.

## Project structure

```
app/                  Root layout, global styles, the single page route
components/
  layout/             SmoothScroll (Lenis), CustomCursor
  sections/           Navbar, Hero, Features, ProductShowcase,
                       HowItWorks, Testimonials, CTA, Footer
  three/              Scene (Canvas + postprocessing), DustField
                       (the morph), Lighting, CameraRig, shapes.ts
                       (point-cloud generators), particleShader.ts
  ui/                 MagneticButton, GlassCard, FloatingCard, Reveal,
                       OchreMark (SVG logo echoing the final morph stage)
hooks/                useScrollProgress, useMousePosition
lib/                  constants.ts (copy + palette), utils.ts
```

## Customizing the morph

Each stage is a pure function returning a `Float32Array` of particle
positions in `components/three/shapes.ts`:

- `generateDust` — loose ellipsoidal cloud, no defined edge
- `generateSand` — flowing horizontal ribbons
- `generateClay` — a single lobed, hand-formed mass
- `generateArchitecture` — a hollow, stepped tower
- `generateIntelligence` — a ring + core + orbiting lattice (the mark)

The vertex shader in `particleShader.ts` mixes between two adjacent
stages based on a single `uProgress` uniform (0–4), driven every frame
by the Hero section's scroll progress. To add a stage, add a generator,
an attribute, and one more `if` branch in `stagePosition()`.

## Performance notes

- Particle count is capped at 9,000 (`PARTICLE_COUNT` in `DustField.tsx`)
  — tuned for a smooth 60fps with bloom enabled on mid-range laptops.
  Lower it for low-power devices if needed.
- The Canvas is dynamically imported with `ssr: false` since WebGL has
  no server-side representation.
- Bloom uses `mipmapBlur` with `multisampling={0}` to keep the
  post-processing pass cheap.
- `prefers-reduced-motion` disables the custom cursor, slows Lenis to
  effectively instant scrolling, and shortens all CSS transitions.

## Color tokens

Defined in `tailwind.config.ts` and mirrored in `lib/constants.ts` for
use inside the WebGL shader (colors can't read Tailwind classes):

| Token | Hex |
|---|---|
| ochre | `#C6862B` |
| ochre-light | `#D9A254` |
| sand | `#E8DCC8` |
| clay | `#8A5A3B` |
| stone | `#6B655C` |
| charcoal | `#171410` |
| ivory | `#F7F3EC` |
