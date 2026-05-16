/**
 * Inline SVG fallback shown when a real image hasn't been added yet.
 * Matches the cream/terracotta palette so missing images still feel intentional.
 */
export function PlaceholderImage({
  label,
  aspect = "4/3",
  className = "",
}: {
  label: string;
  aspect?: "4/3" | "16/9" | "1/1" | "3/4";
  className?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[var(--color-cream-deep)] border border-[var(--color-rule)] ${className}`}
      style={{ aspectRatio: aspect.replace("/", " / ") }}
      role="img"
      aria-label={`${label} (image pending)`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <div className="font-serif font-light text-xl md:text-2xl text-[var(--color-ink-soft)] leading-tight tracking-tight max-w-[80%]">
          {label}
        </div>
        <div className="mt-3 text-[10px] uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          Image pending
        </div>
      </div>
      <div
        className="absolute inset-2 border border-[var(--color-terracotta-soft)] opacity-40 pointer-events-none"
        aria-hidden
      />
    </div>
  );
}
