"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";

/**
 * Full-bleed hero with a dark gradient overlay and centered editorial content.
 * Falls back to a cream textured panel when the image file is missing.
 */
export function HeroImage({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children: ReactNode;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <section className="relative w-full h-[88vh] min-h-[600px] max-h-[900px] overflow-hidden bg-[var(--color-cream-deep)]">
      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
      {failed && (
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cream-deep)] via-[var(--color-warm-gray-soft)] to-[var(--color-ink-soft)]" />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/70"
        aria-hidden
      />
      <div className="relative h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-20 md:pb-28">
        {children}
      </div>
    </section>
  );
}
