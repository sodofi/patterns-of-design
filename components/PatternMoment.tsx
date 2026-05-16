import Link from "next/link";
import type { Pattern } from "@/lib/types";
import { PatternImage } from "./PatternImage";
import { FlourishingTag } from "./FlourishingTag";
import { MotionReveal } from "./MotionReveal";

export function PatternMoment({
  pattern,
  align = "left",
}: {
  pattern: Pattern;
  align?: "left" | "right";
}) {
  const imageOnLeft = align === "left";

  return (
    <section
      id={pattern.slug}
      className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-32 scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <MotionReveal
          className={`lg:col-span-7 ${imageOnLeft ? "lg:order-1" : "lg:order-2"}`}
        >
          <PatternImage
            src={`/images/patterns/${pattern.slug}.jpg`}
            alt={pattern.image_alt}
            label={pattern.name}
            aspect="4/3"
          />
          <p className="mt-3 text-sm text-[var(--color-ink-soft)] italic max-w-xl">
            {pattern.image_caption}
          </p>
        </MotionReveal>

        <MotionReveal
          delay={0.1}
          className={`lg:col-span-5 ${imageOnLeft ? "lg:order-2" : "lg:order-1"}`}
        >
          <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
            Pattern {String(pattern.rank).padStart(2, "0")}
          </div>
          <h3 className="mt-4 font-serif font-light text-4xl md:text-5xl tracking-tight leading-[1.05] text-[var(--color-ink)]">
            {pattern.name}
          </h3>
          <p className="mt-5 text-xl md:text-2xl font-light leading-snug text-[var(--color-terracotta)] font-serif italic">
            {pattern.essence}
          </p>
          <p className="mt-7 prose-editorial">{pattern.description}</p>
          <div className="mt-7 flex flex-wrap gap-1.5">
            {pattern.flourishing_tags.map((tag) => (
              <FlourishingTag key={tag} tag={tag} size="xs" />
            ))}
          </div>
          <div className="mt-8">
            <Link
              href={`/patterns/${pattern.slug}`}
              className="inline-block text-xs uppercase tracking-[0.18em] text-[var(--color-terracotta)] border border-[var(--color-terracotta)] px-4 py-2 rounded-full hover:bg-[var(--color-terracotta)] hover:text-[var(--color-cream)] transition-colors"
            >
              The full pattern →
            </Link>
          </div>
        </MotionReveal>
      </div>

      {/* Illustration as a separate moment below, smaller, centered */}
      <MotionReveal delay={0.15} className="mt-20 md:mt-28 max-w-md mx-auto">
        <PatternImage
          src={`/images/illustrations/${pattern.slug}.png`}
          alt={`Hand-drawn diagram of ${pattern.name}`}
          label={pattern.name}
          aspect="3/4"
        />
        <p className="mt-3 text-center text-sm text-[var(--color-ink-soft)] italic">
          How it works in plan.
        </p>
      </MotionReveal>
    </section>
  );
}
