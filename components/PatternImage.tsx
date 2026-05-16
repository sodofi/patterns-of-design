"use client";

import Image from "next/image";
import { useState } from "react";
import { PlaceholderImage } from "./PlaceholderImage";

/**
 * Renders a pattern photograph if the file exists; otherwise the SVG placeholder.
 * With output: 'export', missing local images return 404 — we catch that on the client.
 */
export function PatternImage({
  src,
  alt,
  label,
  aspect = "4/3",
  className = "",
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  label: string;
  aspect?: "4/3" | "16/9" | "1/1" | "3/4";
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <PlaceholderImage label={label} aspect={aspect} className={className} />;
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-[var(--color-cream-deep)] ${className}`}
      style={{ aspectRatio: aspect.replace("/", " / ") }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes={sizes ?? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
        priority={priority}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
