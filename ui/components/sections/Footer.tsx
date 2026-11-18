import { NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <span className="font-display text-lg font-bold text-ivory">
          ochre.
        </span>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-stone-light transition-colors hover:text-ivory"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className="text-xs text-stone-light">
          © {new Date().getFullYear()} ochre. Built from first principles.
        </p>
      </div>
    </footer>
  );
}
