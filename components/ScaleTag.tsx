import type { ScaleId } from "@/lib/types";

const labels: Record<ScaleId, string> = {
  city: "City",
  neighborhood: "Neighborhood",
  home: "Home",
};

export function ScaleTag({
  scale,
  size = "sm",
}: {
  scale: ScaleId;
  size?: "sm" | "xs";
}) {
  const sizeClasses =
    size === "xs"
      ? "text-[10px] px-2 py-0.5"
      : "text-xs px-2.5 py-1";
  return (
    <span
      className={`inline-block uppercase tracking-[0.14em] font-medium rounded-full border border-[var(--color-terracotta)] text-[var(--color-terracotta)] bg-[var(--color-cream)] ${sizeClasses}`}
    >
      {labels[scale]}
    </span>
  );
}
