import type { Scale } from "@/lib/types";
import { PatternImage } from "./PatternImage";
import { MotionReveal } from "./MotionReveal";

export function ScaleOpener({ scale }: { scale: Scale }) {
  return (
    <section
      id={scale.id}
      data-scale={scale.id}
      className="relative scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-24 md:pt-40 pb-12">
        <MotionReveal>
          <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
            Scale {String(scale.rank).padStart(2, "0")}
          </div>
          <h2 className="mt-5 font-serif font-light text-6xl md:text-9xl tracking-tight leading-[0.95] text-[var(--color-ink)]">
            {scale.title}
          </h2>
          <p className="mt-10 text-xl md:text-2xl font-light leading-relaxed text-[var(--color-ink-soft)] max-w-3xl">
            {scale.intro}
          </p>
        </MotionReveal>
      </div>
      <MotionReveal className="max-w-7xl mx-auto px-6 md:px-10 mt-8">
        <PatternImage
          src={`/images/scales/${scale.id}.jpg`}
          alt={scale.hero_image_caption}
          label={scale.title}
          aspect="16/9"
          priority
        />
        <p className="mt-3 text-sm text-[var(--color-ink-soft)] italic max-w-3xl">
          {scale.hero_image_caption}
        </p>
      </MotionReveal>
    </section>
  );
}
