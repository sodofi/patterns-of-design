import Link from "next/link";

const sections = [
  {
    heading: "Read",
    links: [
      { href: "/journey", label: "Journey" },
      { href: "/patterns", label: "Patterns" },
      { href: "/future", label: "Future" },
    ],
  },
  {
    heading: "Project",
    links: [
      { href: "/about", label: "About" },
      { href: "/colophon", label: "Colophon" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-32 border-t border-[var(--color-rule)] bg-[var(--color-cream-deep)]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <div className="font-serif font-light text-2xl tracking-tight">
              Patterns of Place
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-soft)] max-w-xs">
              A long-term research project by Sophia Dew. v1, 2026.
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 gap-8">
            {sections.map((section) => (
              <div key={section.heading}>
                <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-warm-gray)]">
                  {section.heading}
                </div>
                <ul className="mt-4 space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-base text-[var(--color-ink)] hover:text-[var(--color-terracotta)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
