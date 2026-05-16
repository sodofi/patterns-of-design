import Link from "next/link";
import type { Scale } from "@/lib/types";
import { PatternImage } from "./PatternImage";

export function ScaleCard({ scale }: { scale: Scale }) {
  return (
    <Link
      href={`/journey#${scale.id}`}
      className="group block focus:outline-none"
    >
      <div className="relative overflow-hidden">
        <PatternImage
          src={`/images/scales/${scale.id}.jpg`}
          alt={scale.hero_image_caption}
          label={scale.title}
          aspect="4/3"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/40 via-transparent to-transparent" />
      </div>
      <div className="pt-6">
        <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          Scale {String(scale.rank).padStart(2, "0")}
        </div>
        <h3 className="mt-3 font-serif font-light text-3xl md:text-4xl tracking-tight text-[var(--color-ink)] group-hover:text-[var(--color-terracotta)] transition-colors">
          {scale.title}
        </h3>
        <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--color-ink-soft)] line-clamp-5">
          {scale.intro}
        </p>
        <div className="mt-5 text-xs uppercase tracking-[0.18em] text-[var(--color-terracotta)] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 transition-all duration-200">
          Enter the {scale.title.toLowerCase()} scale →
        </div>
      </div>
    </Link>
  );
}
