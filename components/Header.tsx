import Link from "next/link";

const nav = [
  { href: "/journey", label: "Journey" },
  { href: "/patterns", label: "Patterns" },
  { href: "/future", label: "Future" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="w-full border-b border-[var(--color-rule)] bg-[var(--color-cream)]/95 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif font-light text-xl md:text-2xl tracking-tight text-[var(--color-ink)] hover:text-[var(--color-terracotta)] transition-colors"
        >
          Patterns of Place
        </Link>
        <nav aria-label="Primary">
          <ul className="flex gap-7 md:gap-10 text-sm uppercase tracking-[0.16em] text-[var(--color-ink-soft)]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-[var(--color-terracotta)] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
