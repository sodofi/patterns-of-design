"use client";

import { useState } from "react";
import Image from "next/image";
import type { FutureImage } from "@/lib/types";

export function FutureMoment({
  future,
  priority = false,
}: {
  future: FutureImage;
  priority?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(future.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard may be unavailable; ignore
    }
  };

  return (
    <section
      id={future.id}
      className="relative scroll-mt-20"
      aria-label={future.title}
    >
      <div className="relative w-full h-[80vh] min-h-[520px] max-h-[820px] overflow-hidden bg-[var(--color-cream-deep)]">
        {!failed && (
          <Image
            src={`/images/future/${future.id}.jpg`}
            alt={`${future.title}. ${future.subtitle}`}
            fill
            sizes="100vw"
            priority={priority}
            className="object-cover"
            onError={() => setFailed(true)}
          />
        )}
        {failed && (
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cream-deep)] via-[var(--color-warm-gray-soft)] to-[var(--color-moss-soft)]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"
          aria-hidden
        />
        <div className="relative h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-16 md:pb-20">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-cream)]/80">
              A future
            </p>
            <h2 className="mt-4 font-serif font-light text-5xl md:text-7xl tracking-tight leading-[0.98] text-[var(--color-cream)]">
              {future.title}
            </h2>
            <p className="mt-4 font-serif italic text-xl md:text-2xl text-[var(--color-cream)]/90">
              {future.subtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <p className="text-lg md:text-xl leading-relaxed font-light text-[var(--color-ink)]">
          {future.description}
        </p>
        <details className="mt-12 group">
          <summary className="cursor-pointer list-none flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[var(--color-terracotta)] hover:text-[var(--color-ink)] transition-colors">
            <span className="block w-6 h-px bg-current" aria-hidden />
            <span>Show prompt</span>
          </summary>
          <div className="mt-6 bg-[var(--color-cream-deep)] border border-[var(--color-rule)] p-6 md:p-8">
            <p className="text-base leading-relaxed text-[var(--color-ink)] font-light whitespace-pre-line">
              {future.prompt}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={copy}
                className="inline-block text-xs uppercase tracking-[0.18em] bg-[var(--color-ink)] text-[var(--color-cream)] px-4 py-2 hover:bg-[var(--color-terracotta)] transition-colors"
              >
                {copied ? "Copied" : "Copy prompt"}
              </button>
              <span className="text-xs uppercase tracking-[0.14em] text-[var(--color-warm-gray)]">
                For Midjourney, Flux, or Imagen
              </span>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
