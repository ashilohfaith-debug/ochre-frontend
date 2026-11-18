'use client';

/**
 * OCHRE — Landing Page
 * -----------------------------------------------------------------------
 * DESIGN TOKENS (see globals-additions.css for the CSS custom properties)
 *   Color   → --ochre-ink #14100c · --ochre-paper #f2e8d8 · --ochre-500 #c9812f
 *             --ochre-300 #e8b063 · --ochre-700 #7a4a1e · --ochre-mineral #4a3d2e
 *   Type    → Display: Fraunces (optical-size serif, editorial)
 *             Body:    General Sans
 *             Utility: JetBrains Mono (labels, facet numbers, data)
 *   Layout  → Asymmetric split hero, alternating benefit rows, horizontal
 *             process rail. Editorial spacing, hairline dividers.
 *   Signature → "The Facet Mark": a single-stroke wireframe crystal (your
 *             existing brand asset) that acts as structure, not decoration —
 *             it rotates with scroll + cursor in the hero, and its six facets
 *             become the navigation for the Interactive Showcase section.
 *
 * NOTE — testimonial copy below is placeholder. Swap in real quotes before
 * shipping; do not launch with fabricated attributions.
 * -----------------------------------------------------------------------
 */

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from 'framer-motion';

/* ------------------------------------------------------------------ */
/*  FACET MARK — the reusable wireframe crystal (signature element)    */
/* ------------------------------------------------------------------ */

function FacetMark({
  size = 420,
  rotate = 0,
  tiltX = 0,
  tiltY = 0,
  activeFacet = null,
  onFacetHover,
  strokeColor = 'var(--ochre-300)',
}: {
  size?: number;
  rotate?: number;
  tiltX?: number;
  tiltY?: number;
  activeFacet?: number | null;
  onFacetHover?: (i: number | null) => void;
  strokeColor?: string;
}) {
  // Six facet polygons approximating the elongated hexagonal crystal
  // used across the brand (matches the wireframe reference art).
  const facets = [
    { id: 0, d: 'M60,150 L210,40 L340,110 L210,230 Z' },
    { id: 1, d: 'M340,110 L470,40 L500,150 L370,230 Z' },
    { id: 2, d: 'M210,230 L340,110 L370,230 L250,320 Z' },
    { id: 3, d: 'M60,150 L210,230 L250,320 L100,280 Z' },
    { id: 4, d: 'M250,320 L370,230 L500,150 L420,330 Z' },
    { id: 5, d: 'M100,280 L250,320 L420,330 L260,400 Z' },
  ];

  return (
    <svg
      viewBox="0 0 560 460"
      width={size}
      height={(size * 460) / 560}
      style={{
        transform: `perspective(1200px) rotateY(${rotate + tiltY}deg) rotateX(${tiltX}deg)`,
        transformStyle: 'preserve-3d',
        overflow: 'visible',
      }}
      aria-hidden="true"
    >
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        {facets.map((f) => (
          <path
            key={f.id}
            d={f.d}
            stroke={strokeColor}
            strokeWidth={activeFacet === f.id ? 2.5 : 1.4}
            opacity={activeFacet === null || activeFacet === f.id ? 1 : 0.28}
            fill={activeFacet === f.id ? 'var(--ochre-500)' : 'transparent'}
            fillOpacity={activeFacet === f.id ? 0.08 : 0}
            onMouseEnter={() => onFacetHover?.(f.id)}
            onMouseLeave={() => onFacetHover?.(null)}
            style={{ transition: 'all 320ms ease', cursor: onFacetHover ? 'pointer' : 'default' }}
            pointerEvents={onFacetHover ? 'auto' : 'none'}
          />
        ))}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  NAV                                                                */
/* ------------------------------------------------------------------ */

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className="flex items-center justify-between border-b"
        style={{
          padding: '1.25rem var(--edge-pad)',
          borderColor: 'var(--ochre-line)',
          backdropFilter: 'blur(10px)',
          background: 'rgba(20, 16, 12, 0.6)',
        }}
      >
        <div className="flex items-center gap-3">
          <FacetMark size={28} />
          <span
            className="tracking-[0.2em] text-sm uppercase"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--ochre-paper)' }}
          >
            Ochre
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-10">
          {['Product', 'Process', 'Proof', 'Pricing'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm transition-colors"
              style={{ color: 'var(--ochre-paper-dim)', fontFamily: 'var(--font-body)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ochre-300)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ochre-paper-dim)')}
            >
              {item}
            </a>
          ))}
        </nav>
        <a
          href="#cta"
          className="text-sm px-5 py-2 rounded-full border transition-all"
          style={{
            borderColor: 'var(--ochre-500)',
            color: 'var(--ochre-paper)',
            fontFamily: 'var(--font-body)',
          }}
        >
          Request access
        </a>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 70]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 60, damping: 20 });
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 60, damping: 20 });

  function handleMouseMove(e: React.MouseEvent) {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen grid md:grid-cols-[1.1fr_0.9fr] items-center pt-32 pb-20 overflow-hidden"
      style={{ padding: '8rem var(--edge-pad) 5rem' }}
    >
      {/* faint mineral grid, structural not decorative — echoes cut lines */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(var(--ochre-paper) 1px, transparent 1px), linear-gradient(90deg, var(--ochre-paper) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.3em] mb-6"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--ochre-500)' }}
        >
          Structured reasoning, at scale
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="leading-[1.02]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(2.75rem, 6vw, 5.25rem)',
            color: 'var(--ochre-paper)',
          }}
        >
          Every problem
          <br />
          <span style={{ fontStyle: 'italic', color: 'var(--ochre-300)' }}>has more than</span>
          <br />
          one face.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mt-8 max-w-md text-lg leading-relaxed"
          style={{ color: 'var(--ochre-paper-dim)', fontFamily: 'var(--font-body)' }}
        >
          Ochre cuts a single question into every angle that matters, then holds
          them in view at once — so your team decides with the whole shape in
          front of them, not one slice of it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="mt-10 flex items-center gap-6"
        >
          <a
            href="#cta"
            className="px-7 py-3 rounded-full text-sm font-medium transition-transform hover:-translate-y-0.5"
            style={{ background: 'var(--ochre-500)', color: 'var(--ochre-ink)' }}
          >
            See it in action
          </a>
          <a
            href="#process"
            className="text-sm underline underline-offset-4"
            style={{ color: 'var(--ochre-paper-dim)' }}
          >
            How it works
          </a>
        </motion.div>
      </div>

      {/* signature centerpiece */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="relative flex items-center justify-center"
        style={{ perspective: 1200 }}
      >
        <motion.div style={{ rotateX: tiltX, rotateY: tiltY }}>
          <FacetMark size={460} rotate={0} />
        </motion.div>
        <motion.div className="absolute" style={{ rotate: scrollRotate, opacity: 0.35 }}>
          <FacetMark size={520} strokeColor="var(--ochre-700)" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PROOF STRIP — audience categories, not fabricated logos            */
/* ------------------------------------------------------------------ */

function ProofStrip() {
  const cohorts = ['Research teams', 'Product studios', 'Risk & fintech infra', 'Policy desks', 'Ops leadership'];
  return (
    <section
      id="proof"
      className="border-y"
      style={{ borderColor: 'var(--ochre-line)', padding: '2.5rem var(--edge-pad)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-6">
        <span
          className="text-xs uppercase tracking-[0.25em]"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--ochre-mineral)' }}
        >
          Built for
        </span>
        <div className="flex flex-wrap gap-x-10 gap-y-3">
          {cohorts.map((c) => (
            <span
              key={c}
              className="text-sm"
              style={{ color: 'var(--ochre-paper-dim)', fontFamily: 'var(--font-body)' }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FEATURE GRID — premium cards, animated border, magnetic lift       */
/* ------------------------------------------------------------------ */

function FeatureCard({ index, title, body }: { index: string; title: string; body: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  function handleMove(e: React.MouseEvent) {
    const rect = cardRef.current!.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="relative rounded-2xl p-8 overflow-hidden"
      style={{
        background: 'var(--ochre-ink-soft)',
        border: '1px solid var(--ochre-line)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(280px circle at ${pos.x}% ${pos.y}%, rgba(201,129,47,0.16), transparent 70%)`,
        }}
      />
      <span
        className="block text-xs mb-6"
        style={{ fontFamily: 'var(--font-mono)', color: 'var(--ochre-500)' }}
      >
        {index}
      </span>
      <h3
        className="text-xl mb-3"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--ochre-paper)' }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--ochre-paper-dim)' }}>
        {body}
      </p>
    </motion.div>
  );
}

function FeatureGrid() {
  const items = [
    {
      index: 'FACET.01',
      title: 'Angle detection',
      body: 'Ochre identifies which perspectives actually change the decision, and quietly drops the ones that don\u2019t.',
    },
    {
      index: 'FACET.02',
      title: 'Held tension',
      body: 'Conflicting findings stay visible side by side instead of being averaged into a false consensus.',
    },
    {
      index: 'FACET.03',
      title: 'Traceable cuts',
      body: 'Every conclusion links back to the exact reasoning path that produced it, in plain language.',
    },
    {
      index: 'FACET.04',
      title: 'Team-shared view',
      body: 'One board, updated live, so a room of six is reading the same shape instead of six different summaries.',
    },
  ];
  return (
    <section id="product" style={{ padding: 'var(--section-pad) var(--edge-pad)' }}>
      <SectionHeading
        eyebrow="What it does"
        title="Four ways Ochre keeps you honest"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
        {items.map((it) => (
          <FeatureCard key={it.index} {...it} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION HEADING — shared editorial header                          */
/* ------------------------------------------------------------------ */

function SectionHeading({ eyebrow, title, align = 'left' }: { eyebrow: string; title: string; align?: 'left' | 'center' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={align === 'center' ? 'text-center' : ''}
    >
      <span
        className="text-xs uppercase tracking-[0.3em]"
        style={{ fontFamily: 'var(--font-mono)', color: 'var(--ochre-500)' }}
      >
        {eyebrow}
      </span>
      <h2
        className="mt-4"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)',
          color: 'var(--ochre-paper)',
          fontWeight: 400,
        }}
      >
        {title}
      </h2>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  INTERACTIVE SHOWCASE — facets of the mark double as a nav          */
/* ------------------------------------------------------------------ */

function InteractiveShowcase() {
  const [active, setActive] = useState<number | null>(0);
  const panels = [
    { title: 'Ingest', body: 'Drop in the brief, the dataset, or the thread — Ochre reads it whole, not in chunks.' },
    { title: 'Cut', body: 'It separates the question into the facets that genuinely carry different answers.' },
    { title: 'Weigh', body: 'Each facet is scored against your stated priorities, not a generic rubric.' },
    { title: 'Contrast', body: 'Where facets disagree, Ochre surfaces the disagreement instead of smoothing it over.' },
    { title: 'Trace', body: 'Click any conclusion to see the exact chain of reasoning behind it.' },
    { title: 'Share', body: 'Push the finished view to your team as a live board, not a static export.' },
  ];
  const activeIdx = active ?? 0;

  return (
    <section
      className="grid md:grid-cols-2 gap-16 items-center"
      style={{ padding: 'var(--section-pad) var(--edge-pad)', background: 'var(--ochre-ink-soft)' }}
    >
      <div className="flex justify-center">
        <FacetMark size={380} activeFacet={active} onFacetHover={setActive} />
      </div>
      <div>
        <span
          className="text-xs uppercase tracking-[0.3em]"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--ochre-500)' }}
        >
          Hover a facet
        </span>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-4"
          >
            <h3
              style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ochre-paper)' }}
            >
              {panels[activeIdx].title}
            </h3>
            <p className="mt-3 max-w-sm leading-relaxed" style={{ color: 'var(--ochre-paper-dim)' }}>
              {panels[activeIdx].body}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  BENEFITS — alternating editorial rows                              */
/* ------------------------------------------------------------------ */

function BenefitRow({ reverse, label, title, body }: { reverse?: boolean; label: string; title: string; body: string }) {
  return (
    <div className={`grid md:grid-cols-2 gap-12 items-center ${reverse ? 'md:[&>*:first-child]:order-2' : ''}`}>
      <motion.div
        initial={{ opacity: 0, x: reverse ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7 }}
      >
        <span
          className="text-xs uppercase tracking-[0.3em]"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--ochre-500)' }}
        >
          {label}
        </span>
        <h3
          className="mt-4 mb-4"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)', color: 'var(--ochre-paper)' }}
        >
          {title}
        </h3>
        <p className="leading-relaxed max-w-md" style={{ color: 'var(--ochre-paper-dim)' }}>
          {body}
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7 }}
        className="flex justify-center"
      >
        <div
          className="w-full aspect-[4/3] rounded-2xl flex items-center justify-center"
          style={{ background: 'var(--ochre-ink-soft)', border: '1px solid var(--ochre-line)' }}
        >
          <FacetMark size={220} strokeColor="var(--ochre-500)" />
        </div>
      </motion.div>
    </div>
  );
}

function Benefits() {
  return (
    <section className="space-y-28" style={{ padding: 'var(--section-pad) var(--edge-pad)' }}>
      <SectionHeading eyebrow="Why it matters" title="Clarity without flattening the problem" />
      <div className="space-y-28 mt-8">
        <BenefitRow
          label="Speed"
          title="Decisions in hours, not review cycles"
          body="What used to take three meetings and a shared doc now takes one working session, because everyone's looking at the same cut of the problem."
        />
        <BenefitRow
          reverse
          label="Rigor"
          title="Nothing gets averaged away"
          body="Ochre never collapses disagreement into a false middle. If two facets point in different directions, you'll see both, clearly labeled."
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PROCESS TIMELINE — real sequence, animated connecting line          */
/* ------------------------------------------------------------------ */

function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.4'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const steps = [
    { n: '01', t: 'Submit the brief', d: 'Paste the question, the data, or the open thread.' },
    { n: '02', t: 'Facets are cut', d: 'Ochre finds the angles that would actually change the answer.' },
    { n: '03', t: 'Weigh & contrast', d: 'Each facet is scored and checked against the others.' },
    { n: '04', t: 'Decide together', d: 'Your team reviews one live board and signs off.' },
  ];

  return (
    <section id="process" ref={ref} style={{ padding: 'var(--section-pad) var(--edge-pad)' }}>
      <SectionHeading eyebrow="Process" title="From brief to decision, in four cuts" />
      <div className="relative mt-20">
        <div
          className="hidden md:block absolute top-6 left-0 right-0 h-px"
          style={{ background: 'var(--ochre-line)' }}
        />
        <motion.div
          className="hidden md:block absolute top-6 left-0 h-px origin-left"
          style={{ background: 'var(--ochre-500)', right: 0, scaleX: lineScale }}
        />
        <div className="grid md:grid-cols-4 gap-10">
          {steps.map((s) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="w-3 h-3 rounded-full mb-6"
                style={{ background: 'var(--ochre-500)' }}
              />
              <span
                className="text-xs"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--ochre-mineral)' }}
              >
                {s.n}
              </span>
              <h4
                className="mt-2 mb-2"
                style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--ochre-paper)' }}
              >
                {s.t}
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ochre-paper-dim)' }}>
                {s.d}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  TESTIMONIALS — placeholder copy, replace before shipping            */
/* ------------------------------------------------------------------ */

function Testimonials() {
  // PLACEHOLDER — swap for real, attributed quotes before launch.
  const quotes = [
    { q: 'We stopped losing the minority view in every synthesis doc we wrote.', a: 'Head of Strategy, mid-market fintech' },
    { q: 'The traceability alone changed how our reviewers sign off on findings.', a: 'Research Lead, applied ML team' },
    { q: 'It\u2019s the first tool that argues with itself before it argues with us.', a: 'VP Product, B2B infra' },
  ];
  return (
    <section id="testimonials" style={{ padding: 'var(--section-pad) var(--edge-pad)', background: 'var(--ochre-ink-soft)' }}>
      <SectionHeading eyebrow="In practice" title="What teams notice first" />
      <div className="mt-16 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
        {quotes.map((item, i) => (
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="min-w-[320px] md:min-w-[380px] snap-start rounded-2xl p-8"
            style={{ background: 'var(--ochre-ink)', border: '1px solid var(--ochre-line)' }}
          >
            <p
              className="leading-relaxed mb-6"
              style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontStyle: 'italic', color: 'var(--ochre-paper)' }}
            >
              &ldquo;{item.q}&rdquo;
            </p>
            <cite className="text-xs not-italic" style={{ color: 'var(--ochre-mineral)', fontFamily: 'var(--font-mono)' }}>
              {item.a}
            </cite>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA                                                                */
/* ------------------------------------------------------------------ */

function CTA() {
  return (
    <section
      id="cta"
      className="relative text-center overflow-hidden"
      style={{ padding: 'calc(var(--section-pad) * 1.3) var(--edge-pad)' }}
    >
      <div
        className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 40%, rgba(201,129,47,0.18), transparent 70%)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10"
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 5vw, 4rem)',
            color: 'var(--ochre-paper)',
            maxWidth: '800px',
            margin: '0 auto',
          }}
        >
          See your next decision from every angle that matters.
        </h2>
        <a
          href="#"
          className="inline-block mt-10 px-8 py-4 rounded-full text-sm font-medium"
          style={{ background: 'var(--ochre-500)', color: 'var(--ochre-ink)' }}
        >
          Request early access
        </a>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer
      className="border-t"
      style={{ borderColor: 'var(--ochre-line)', padding: '4rem var(--edge-pad) 2.5rem' }}
    >
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FacetMark size={22} />
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ochre-paper)' }}>OCHRE</span>
          </div>
          <p className="text-sm max-w-[220px]" style={{ color: 'var(--ochre-paper-dim)' }}>
            Structured reasoning for teams who don&rsquo;t want the easy answer,
            they want the true shape.
          </p>
        </div>
        {[
          { h: 'Product', items: ['Overview', 'Interactive demo', 'Pricing'] },
          { h: 'Company', items: ['About', 'Careers', 'Contact'] },
          { h: 'Resources', items: ['Docs', 'Changelog', 'Security'] },
        ].map((col) => (
          <div key={col.h}>
            <h5 className="text-sm mb-4" style={{ color: 'var(--ochre-paper)' }}>{col.h}</h5>
            <ul className="space-y-2">
              {col.items.map((it) => (
                <li key={it}>
                  <a href="#" className="text-sm" style={{ color: 'var(--ochre-paper-dim)' }}>{it}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        className="mt-16 pt-6 border-t text-xs flex justify-between"
        style={{ borderColor: 'var(--ochre-line)', color: 'var(--ochre-mineral)', fontFamily: 'var(--font-mono)' }}
      >
        <span>© {new Date().getFullYear()} Ochre</span>
        <span>Every facet accounted for</span>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function OchreLandingPage() {
  return (
    <main style={{ background: 'var(--ochre-ink)' }}>
      <Nav />
      <Hero />
      <ProofStrip />
      <FeatureGrid />
      <InteractiveShowcase />
      <Benefits />
      <ProcessTimeline />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
