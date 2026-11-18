"use client";

import Reveal from "@/components/ui/Reveal";
import FloatingCard from "@/components/ui/FloatingCard";

const ROWS = [
  { label: "Ingestion throughput", value: 92 },
  { label: "Signal clarity", value: 78 },
  { label: "Model confidence", value: 96 },
  { label: "Drift detected", value: 12 },
];

export default function ProductShowcase() {
  return (
    <section id="product" className="relative bg-charcoal px-6 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-2">
          <Reveal>
            <span className="text-xs font-medium uppercase tracking-[0.35em] text-ochre-light">
              The dashboard
            </span>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tightest text-ivory md:text-5xl">
              One clear surface for material that used to be scattered.
            </h2>
            <p className="mt-5 max-w-md text-balance text-sand-dark">
              Ochre compresses a dozen brittle dashboards into a single
              living view — the same way pressure turns sediment into
              stone.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <FloatingCard className="w-full">
              <div className="p-7">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-clay-light/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-sand-dark/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-ochre-light/60" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-stone-light">
                    Ochre / Overview
                  </span>
                </div>
                <div className="space-y-4">
                  {ROWS.map((row) => (
                    <div key={row.label}>
                      <div className="mb-1.5 flex justify-between text-xs text-sand-dark">
                        <span>{row.label}</span>
                        <span className="font-mono text-ochre-light">
                          {row.value}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-ochre-gradient"
                          style={{ width: `${row.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FloatingCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
