import type { Metadata } from "next";
import { getAllFutureImages, getIllustrationStyle } from "@/lib/data";
import { FutureMoment } from "@/components/FutureMoment";

export const metadata: Metadata = {
  title: "Future",
  description:
    "Five speculative renderings of what a place built by all of these patterns could look like. The prompts are visible and copyable.",
};

export default function FuturePage() {
  const futures = getAllFutureImages();
  const illustration = getIllustrationStyle();

  return (
    <>
      <section className="max-w-3xl mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-12">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          Five futures
        </p>
        <h1 className="mt-4 font-serif font-light text-4xl md:text-7xl tracking-tight leading-[1.02] text-[var(--color-ink)]">
          What it could look like.
        </h1>
        <p className="mt-8 text-lg md:text-xl leading-relaxed font-light text-[var(--color-ink-soft)]">
          Five speculative renderings of a place built by every pattern at once. The prompts are here, copyable, so anyone can re-run the images or push them further.
        </p>
      </section>

      <div className="mt-16">
        {futures.map((future, idx) => (
          <FutureMoment key={future.id} future={future} priority={idx === 0} />
        ))}
      </div>

      {/* Illustration master prompt for the pattern diagrams */}
      <section className="bg-[var(--color-cream-deep)] py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
            For the pattern illustrations
          </p>
          <h2 className="mt-4 font-serif font-light text-3xl md:text-5xl tracking-tight leading-tight text-[var(--color-ink)]">
            The hand-drawn diagrams share a single style prompt.
          </h2>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-[var(--color-ink-soft)]">
            Every pattern&rsquo;s illustration is generated from this master style, with the pattern-specific prompt appended. Each pattern&rsquo;s exact prompt lives in <code className="text-sm bg-[var(--color-cream)] px-1.5 py-0.5 rounded">data/patterns.json</code> under <code className="text-sm bg-[var(--color-cream)] px-1.5 py-0.5 rounded">illustration_prompt</code>.
          </p>
          <details className="mt-10">
            <summary className="cursor-pointer list-none flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[var(--color-terracotta)] hover:text-[var(--color-ink)] transition-colors">
              <span className="block w-6 h-px bg-current" aria-hidden />
              <span>Show master prompt</span>
            </summary>
            <div className="mt-6 bg-[var(--color-cream)] border border-[var(--color-rule)] p-6 md:p-8">
              <p className="text-base leading-relaxed text-[var(--color-ink)] font-light">
                {illustration.master_prompt}
              </p>
              <p className="mt-6 text-sm text-[var(--color-ink-soft)] italic">
                {illustration.use_note}
              </p>
            </div>
          </details>
        </div>
      </section>
    </>
  );
}
