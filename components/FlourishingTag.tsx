import { getFlourishingTagsMeta } from "@/lib/data";
import type { FlourishingTag as FlourishingTagId } from "@/lib/types";

const meta = getFlourishingTagsMeta();

export function FlourishingTag({
  tag,
  size = "sm",
}: {
  tag: FlourishingTagId;
  size?: "sm" | "xs";
}) {
  const info = meta[tag];
  if (!info) return null;
  const sizeClasses =
    size === "xs"
      ? "text-[10px] px-2 py-0.5"
      : "text-xs px-2.5 py-1";
  return (
    <span
      className={`inline-block uppercase tracking-[0.14em] font-medium rounded-full text-[var(--color-cream)] ${sizeClasses}`}
      style={{ backgroundColor: info.color }}
    >
      {info.label}
    </span>
  );
}
