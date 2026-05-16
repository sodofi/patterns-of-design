import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-32 md:py-40 text-center">
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
        404
      </p>
      <h1 className="mt-6 font-serif font-light text-5xl md:text-7xl tracking-tight text-[var(--color-ink)]">
        That page is not here.
      </h1>
      <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
        Try the{" "}
        <Link className="text-[var(--color-terracotta)] hover:underline" href="/patterns">
          pattern library
        </Link>{" "}
        instead.
      </p>
    </div>
  );
}
