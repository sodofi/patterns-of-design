import type { Scale } from "@/lib/types";
import { PatternImage } from "./PatternImage";
import { MotionReveal } from "./MotionReveal";

export function ScaleKillsSection({ scale }: { scale: Scale }) {
  return (
    <section className="bg-[var(--color-ink)] text-[var(--color-cream)] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <MotionReveal className="lg:col-span-5">
            <PatternImage
              src={`/images/anti-patterns/${scale.id}.jpg`}
              alt={scale.anti_pattern_image_caption}
              label={`What kills the ${scale.title.toLowerCase()}`}
              aspect="4/3"
            />
            <p className="mt-3 text-sm text-[var(--color-cream)]/60 italic">
              {scale.anti_pattern_image_caption}
            </p>
          </MotionReveal>
          <MotionReveal delay={0.1} className="lg:col-span-7">
            <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-cream)]/60">
              What kills the {scale.title.toLowerCase()}
            </div>
            <h3 className="mt-5 font-serif font-light text-3xl md:text-5xl tracking-tight leading-tight text-[var(--color-cream)]">
              The opposite of all of the above.
            </h3>
            <p className="mt-7 text-base md:text-lg leading-relaxed text-[var(--color-cream)]/90 max-w-2xl">
              {scale.what_kills_it}
            </p>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
