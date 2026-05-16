"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import type { FlourishingTag, Pattern, ScaleId } from "@/lib/types";
import { PatternCard } from "./PatternCard";

export function PatternGrid({ patterns }: { patterns: Pattern[] }) {
  const searchParams = useSearchParams();

  const filtered = useMemo(() => {
    const scale = searchParams.get("scale") as ScaleId | null;
    const rawTags = searchParams.get("tags");
    const tags: FlourishingTag[] = rawTags
      ? (rawTags.split(",").filter(Boolean) as FlourishingTag[])
      : [];

    return patterns.filter((p) => {
      if (scale && p.scale !== scale) return false;
      if (tags.length > 0) {
        // AND logic: pattern must have every selected tag
        const has = new Set(p.flourishing_tags);
        for (const t of tags) {
          if (!has.has(t)) return false;
        }
      }
      return true;
    });
  }, [patterns, searchParams]);

  if (filtered.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center">
        <p className="font-serif font-light text-3xl text-[var(--color-ink)] tracking-tight">
          No patterns match these filters.
        </p>
        <p className="mt-4 text-base text-[var(--color-ink-soft)]">
          Try removing one.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 md:gap-y-20">
      {filtered.map((pattern) => (
        <PatternCard key={pattern.slug} pattern={pattern} />
      ))}
    </div>
  );
}
