import Link from "next/link";
import type { Pattern } from "@/lib/types";
import { ScaleTag } from "./ScaleTag";
import { FlourishingTag } from "./FlourishingTag";
import { PatternImage } from "./PatternImage";

export function PatternCard({ pattern }: { pattern: Pattern }) {
  return (
    <Link
      href={`/patterns/${pattern.slug}`}
      className="group block focus:outline-none"
    >
      <article className="flex flex-col h-full bg-[var(--color-cream)] transition-transform duration-300 ease-out group-hover:-translate-y-1">
        <div className="relative">
          <PatternImage
            src={`/images/patterns/${pattern.slug}.jpg`}
            alt={pattern.image_alt}
            label={pattern.name}
            aspect="4/3"
          />
          <div className="absolute top-3 left-3">
            <ScaleTag scale={pattern.scale} size="xs" />
          </div>
          <div className="absolute top-3 right-3 text-[10px] uppercase tracking-[0.18em] text-[var(--color-cream)] bg-[var(--color-ink)]/60 px-2 py-0.5 rounded-full">
            {String(pattern.rank).padStart(2, "0")}
          </div>
        </div>
        <div className="pt-5 pb-2 flex flex-col flex-grow">
          <h3 className="font-serif font-light text-2xl md:text-3xl tracking-tight leading-tight text-[var(--color-ink)]">
            {pattern.name}
          </h3>
          <p className="mt-2 text-base text-[var(--color-ink-soft)] leading-relaxed flex-grow">
            {pattern.essence}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {pattern.flourishing_tags.map((tag) => (
              <FlourishingTag key={tag} tag={tag} size="xs" />
            ))}
          </div>
          <div className="mt-5 text-xs uppercase tracking-[0.18em] text-[var(--color-terracotta)] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 transition-all duration-200">
            View pattern →
          </div>
        </div>
      </article>
    </Link>
  );
}
