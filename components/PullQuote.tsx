import type { ReactNode } from "react";

export function PullQuote({
  children,
  attribution,
}: {
  children: ReactNode;
  attribution?: string;
}) {
  return (
    <figure className="my-16 md:my-24 max-w-3xl mx-auto">
      <div className="hairline mb-8" />
      <blockquote className="font-serif font-light italic text-2xl md:text-4xl leading-snug text-[var(--color-ink)] tracking-tight">
        {children}
      </blockquote>
      {attribution && (
        <figcaption className="mt-6 text-sm uppercase tracking-[0.18em] text-[var(--color-warm-gray)]">
          {attribution}
        </figcaption>
      )}
      <div className="hairline mt-8" />
    </figure>
  );
}
