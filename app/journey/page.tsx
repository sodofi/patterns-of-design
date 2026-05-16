import type { Metadata } from "next";
import Link from "next/link";
import {
  getAllFutureImages,
  getAllScales,
  getPatternsByScale,
} from "@/lib/data";
import { ScaleOpener } from "@/components/ScaleOpener";
import { PatternMoment } from "@/components/PatternMoment";
import { ScaleKillsSection } from "@/components/ScaleKillsSection";
import { ScaleIndicator } from "@/components/ScaleIndicator";
import { FutureMoment } from "@/components/FutureMoment";
import { MotionReveal } from "@/components/MotionReveal";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "A scroll from the city, through the neighborhood, into the home, and out to a future built by these patterns.",
};

export default function JourneyPage() {
  const scales = getAllScales();
  const futures = getAllFutureImages();

  return (
    <>
      <ScaleIndicator />

      {/* Opening hook */}
      <section className="max-w-3xl mx-auto px-6 md:px-10 pt-24 md:pt-40 pb-12">
        <MotionReveal>
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
            The journey
          </p>
          <h1 className="mt-6 font-serif font-light text-5xl md:text-7xl tracking-tight leading-[1.02] text-[var(--color-ink)]">
            From the city down to the kitchen, and out to a future.
          </h1>
          <p className="mt-8 text-lg md:text-xl leading-relaxed font-light text-[var(--color-ink-soft)]">
            Scroll slowly. The patterns build on each other.
          </p>
        </MotionReveal>
      </section>

      {/* Three scales, each: opener → patterns → what kills it */}
      {scales.map((scale) => {
        const patterns = getPatternsByScale(scale.id);
        return (
          <div key={scale.id}>
            <ScaleOpener scale={scale} />
            {patterns.map((pattern, idx) => (
              <PatternMoment
                key={pattern.slug}
                pattern={pattern}
                align={idx % 2 === 0 ? "left" : "right"}
              />
            ))}
            <ScaleKillsSection scale={scale} />
          </div>
        );
      })}

      {/* Transition to the future */}
      <section className="max-w-4xl mx-auto px-6 md:px-10 py-32 md:py-48 text-center">
        <MotionReveal>
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
            What if
          </p>
          <p className="mt-8 font-serif font-light italic text-3xl md:text-5xl tracking-tight leading-[1.15] text-[var(--color-ink)]">
            What if we built places that lived by all of these?
          </p>
        </MotionReveal>
      </section>

      {/* Future section */}
      {futures.map((future, idx) => (
        <FutureMoment key={future.id} future={future} priority={idx === 0} />
      ))}

      {/* Outro */}
      <section className="max-w-3xl mx-auto px-6 md:px-10 py-32 md:py-40 text-center">
        <MotionReveal>
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
            The end of the journey, the start of the work
          </p>
          <p className="mt-8 font-serif font-light text-3xl md:text-4xl tracking-tight leading-snug text-[var(--color-ink)]">
            The patterns are not new. They have been written about for a hundred years. The work is to build with them.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            <Link
              href="/patterns"
              className="inline-block text-sm uppercase tracking-[0.18em] text-[var(--color-terracotta)] hover:text-[var(--color-ink)] transition-colors"
            >
              Browse the library →
            </Link>
            <Link
              href="/about"
              className="inline-block text-sm uppercase tracking-[0.18em] text-[var(--color-terracotta)] hover:text-[var(--color-ink)] transition-colors"
            >
              The bibliography →
            </Link>
          </div>
        </MotionReveal>
      </section>
    </>
  );
}
