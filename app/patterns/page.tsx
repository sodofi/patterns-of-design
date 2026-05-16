import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllPatternsInOrder, getFlourishingTagsMeta } from "@/lib/data";
import type { FlourishingTag } from "@/lib/types";
import { FilterBar } from "@/components/FilterBar";
import { PatternGrid } from "@/components/PatternGrid";
import { numberWord } from "@/lib/numbers";

export const metadata: Metadata = {
  title: "Patterns",
  description:
    "Browse the full pattern library. Filter by scale and by what each pattern produces.",
};

export default function PatternsPage() {
  const patterns = getAllPatternsInOrder();
  const tagMeta = getFlourishingTagsMeta();

  const tagCounts = Object.keys(tagMeta).reduce(
    (acc, tag) => {
      const t = tag as FlourishingTag;
      acc[t] = patterns.filter((p) => p.flourishing_tags.includes(t)).length;
      return acc;
    },
    {} as Record<FlourishingTag, number>,
  );

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-12 md:pb-16">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          The library
        </p>
        <h1 className="mt-4 font-serif font-light text-4xl md:text-6xl tracking-tight leading-[1.05] text-[var(--color-ink)] max-w-3xl">
          {numberWord(patterns.length)} patterns. Three scales.
        </h1>
        <p className="mt-6 text-lg md:text-xl leading-relaxed font-light text-[var(--color-ink-soft)] max-w-2xl">
          Filter by what they produce.
        </p>
      </section>

      <Suspense fallback={<div className="h-20" />}>
        <FilterBar tagCounts={tagCounts} />
      </Suspense>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 opacity-50">
              {patterns.map((p) => (
                <div
                  key={p.slug}
                  className="aspect-[4/3] bg-[var(--color-cream-deep)]"
                />
              ))}
            </div>
          }
        >
          <PatternGrid patterns={patterns} />
        </Suspense>
      </section>
    </>
  );
}
