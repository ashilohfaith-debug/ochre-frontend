export const PALETTE = {
  ochre: "#C6862B",
  ochreLight: "#D9A254",
  ochreDark: "#9C6A22",
  sand: "#E8DCC8",
  clay: "#8A5A3B",
  stone: "#6B655C",
  charcoal: "#171410",
  ivory: "#F7F3EC",
};

/** The five stages of the signature particle transformation.
 *  `key` drives the morph logic and stays stable; `label` is what's
 *  shown in the hero's right-side keyword rail, spelling O-C-H-R-E. */
export const MORPH_STAGES = [
  { key: "orchestrate", label: "orchestrate" },
  { key: "collaborate", label: "collaborate" },
  { key: "harmonise", label: "harmonise" },
  { key: "reason", label: "reason" },
  { key: "engineer", label: "engineer" },
] as const;

export const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#product", label: "Product" },
  { href: "#process", label: "Process" },
  { href: "#testimonials", label: "Customers" },
];

export const FEATURES = [
  {
    title: "Structured ingestion",
    body: "Raw, unshaped data enters the system the way sand enters a kiln — formless, but full of potential.",
  },
  {
    title: "Adaptive modeling",
    body: "ochre studies the grain of your data and shapes a model around it, not the other way around.",
  },
  {
    title: "Living pipelines",
    body: "Workflows that reshape themselves as your data changes, the way clay yields to a steady hand.",
  },
  {
    title: "Permanent record",
    body: "Every decision your system makes is fired into an audit trail as durable as sandstone.",
  },
];

export const PROCESS_STEPS = [
  {
    title: "Gather",
    body: "ochre pulls signal from every source you own, however scattered, into a single reservoir.",
  },
  {
    title: "Settle",
    body: "Noise falls away. What remains settles into a clear, structured foundation.",
  },
  {
    title: "Shape",
    body: "Models are sculpted around your actual data, not a generic template.",
  },
  {
    title: "Stand",
    body: "The result is a system built to hold weight — one that lasts.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "We replaced four brittle pipelines with one ochre workflow. It hasn't broken once.",
    name: "Elena Marsh",
    role: "VP Data, Northwind Labs",
  },
  {
    quote:
      "It feels less like software and more like geology — everything settles into place.",
    name: "Rahul Bhatt",
    role: "Head of Platform, Ferrum",
  },
  {
    quote:
      "ochre is the first analytics layer our whole company actually trusts.",
    name: "Sofia Delacroix",
    role: "COO, Amaranth",
  },
];
