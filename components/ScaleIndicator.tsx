"use client";

import { useEffect, useState } from "react";
import type { ScaleId } from "@/lib/types";

const SCALES: { id: ScaleId; label: string }[] = [
  { id: "city", label: "City" },
  { id: "neighborhood", label: "Neighborhood" },
  { id: "home", label: "Home" },
];

export function ScaleIndicator() {
  const [active, setActive] = useState<ScaleId | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = SCALES.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActive(visible[0].target.id as ScaleId);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0, 0.1, 0.5, 1],
      },
    );

    sections.forEach((el) => observer.observe(el));

    const onScroll = () => setScrolled(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollTo = (id: ScaleId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Desktop: vertical, fixed left margin */}
      <aside
        aria-label="Scale navigation"
        className="hidden md:block fixed left-6 lg:left-10 top-1/2 -translate-y-1/2 z-20"
      >
        <ul className="flex flex-col gap-7">
          {SCALES.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(s.id)}
                  className="group flex items-center gap-3"
                  aria-current={isActive ? "true" : undefined}
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-3 h-3 bg-[var(--color-terracotta)]"
                        : "w-2 h-2 bg-[var(--color-warm-gray-soft)] group-hover:bg-[var(--color-ink-soft)]"
                    }`}
                  />
                  <span
                    className={`text-[10px] uppercase tracking-[0.22em] transition-all duration-300 ${
                      isActive
                        ? "text-[var(--color-ink)] opacity-100"
                        : "text-[var(--color-warm-gray)] opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Mobile: small chip top-right when scrolled */}
      <div
        aria-hidden={!scrolled || !active}
        className={`md:hidden fixed top-[68px] right-4 z-20 transition-opacity duration-300 ${
          scrolled && active ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {active && (
          <div className="text-[10px] uppercase tracking-[0.22em] px-3 py-1.5 rounded-full bg-[var(--color-ink)] text-[var(--color-cream)]">
            {SCALES.find((s) => s.id === active)?.label}
          </div>
        )}
      </div>
    </>
  );
}
