import { PatternImage } from "./PatternImage";

export function ImageWithCaption({
  src,
  alt,
  label,
  caption,
  credit,
  aspect = "4/3",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  label: string;
  caption?: string;
  credit?: string;
  aspect?: "4/3" | "16/9" | "1/1" | "3/4";
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <PatternImage
        src={src}
        alt={alt}
        label={label}
        aspect={aspect}
        priority={priority}
      />
      {(caption || credit) && (
        <figcaption className="mt-3 text-sm text-[var(--color-ink-soft)] leading-relaxed">
          {caption}
          {caption && credit && <span className="text-[var(--color-warm-gray)]"> </span>}
          {credit && (
            <span className="text-[var(--color-warm-gray)] uppercase tracking-[0.14em] text-[11px] ml-1">
              {credit}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
