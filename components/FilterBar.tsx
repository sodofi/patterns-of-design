"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useMemo } from "react";
import type { FlourishingTag, ScaleId } from "@/lib/types";
import { getFlourishingTagsMeta } from "@/lib/data";

const scales: { id: ScaleId | "all"; label: string }[] = [
  { id: "all", label: "All scales" },
  { id: "city", label: "City" },
  { id: "neighborhood", label: "Neighborhood" },
  { id: "home", label: "Home" },
];

const tagMeta = getFlourishingTagsMeta();
const allTags = Object.keys(tagMeta) as FlourishingTag[];

export function FilterBar({
  tagCounts,
}: {
  tagCounts: Record<FlourishingTag, number>;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentScale = (searchParams.get("scale") as ScaleId | null) ?? "all";
  const currentTags = useMemo(() => {
    const raw = searchParams.get("tags");
    if (!raw) return new Set<FlourishingTag>();
    return new Set(raw.split(",").filter(Boolean) as FlourishingTag[]);
  }, [searchParams]);

  const updateUrl = useCallback(
    (scale: ScaleId | "all", tags: Set<FlourishingTag>) => {
      const params = new URLSearchParams();
      if (scale !== "all") params.set("scale", scale);
      if (tags.size > 0) params.set("tags", Array.from(tags).join(","));
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router],
  );

  const setScale = (scale: ScaleId | "all") => updateUrl(scale, currentTags);

  const toggleTag = (tag: FlourishingTag) => {
    const next = new Set(currentTags);
    if (next.has(tag)) next.delete(tag);
    else next.add(tag);
    updateUrl(currentScale, next);
  };

  const reset = () => updateUrl("all", new Set());
  const hasActiveFilters = currentScale !== "all" || currentTags.size > 0;

  return (
    <div className="border-y border-[var(--color-rule)] bg-[var(--color-cream)] sticky top-[68px] md:top-[76px] z-20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:flex-wrap">
        <div
          role="radiogroup"
          aria-label="Filter by scale"
          className="flex flex-wrap gap-1"
        >
          {scales.map((scale) => {
            const active = currentScale === scale.id;
            return (
              <button
                key={scale.id}
                role="radio"
                aria-checked={active}
                onClick={() => setScale(scale.id)}
                className={`text-xs uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full border transition-colors ${
                  active
                    ? "bg-[var(--color-ink)] text-[var(--color-cream)] border-[var(--color-ink)]"
                    : "text-[var(--color-ink-soft)] border-[var(--color-rule)] hover:border-[var(--color-ink-soft)]"
                }`}
              >
                {scale.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="text-xs uppercase tracking-[0.14em] text-[var(--color-warm-gray)] mr-1">
            Produces
          </div>
          <div
            role="group"
            aria-label="Filter by flourishing tags"
            className="flex flex-wrap gap-1.5"
          >
            {allTags.map((tag) => {
              const info = tagMeta[tag];
              const active = currentTags.has(tag);
              const count = tagCounts[tag] ?? 0;
              return (
                <button
                  key={tag}
                  type="button"
                  role="checkbox"
                  aria-checked={active}
                  onClick={() => toggleTag(tag)}
                  className={`text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-full border transition-all ${
                    active
                      ? "text-[var(--color-cream)] border-transparent"
                      : "text-[var(--color-ink-soft)] border-[var(--color-rule)] hover:border-[var(--color-ink-soft)] bg-transparent"
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: info.color,
                          borderColor: info.color,
                        }
                      : undefined
                  }
                  title={info.description}
                >
                  {info.label}{" "}
                  <span className={active ? "opacity-80" : "text-[var(--color-warm-gray)]"}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={reset}
              className="text-xs uppercase tracking-[0.14em] text-[var(--color-terracotta)] hover:text-[var(--color-ink)] transition-colors ml-1"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
