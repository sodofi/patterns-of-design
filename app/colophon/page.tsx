import type { Metadata } from "next";
import { getBibliography, getProject } from "@/lib/data";

export const metadata: Metadata = {
  title: "Colophon",
  description: "Credits, thanks, and the materials this site was made from.",
};

export default function ColophonPage() {
  const project = getProject();
  const p1Thinkers = Array.from(
    new Set(
      getBibliography()
        .filter((b) => b.priority === "P1")
        .flatMap((b) => b.authors.split(/,\s*|\s+and\s+/))
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  );

  return (
    <article className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-28">
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
        Colophon
      </p>
      <h1 className="mt-4 font-serif font-light text-4xl md:text-7xl tracking-tight leading-[1.02] text-[var(--color-ink)]">
        Credits and materials.
      </h1>

      <section className="mt-20 md:mt-24">
        <h2 className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          The project
        </h2>
        <p className="mt-4 text-lg md:text-xl leading-relaxed text-[var(--color-ink)] font-light">
          By {project.author}. {project.year}.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          Thanks to the thinkers
        </h2>
        <p className="mt-4 text-base text-[var(--color-ink-soft)] leading-relaxed">
          The work of these writers is the floor this library stands on.
        </p>
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-base text-[var(--color-ink)]">
          {p1Thinkers.map((name) => (
            <li key={name} className="font-serif font-light text-lg">
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          The spiritual parent
        </h2>
        <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--color-ink-soft)]">
          Christopher Alexander wrote{" "}
          <span className="italic">A Pattern Language</span> in 1977. Every pattern
          here is a descendant of that book.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          Photographs
        </h2>
        <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--color-ink-soft)]">
          All photographs are sourced from Wikimedia Commons or Unsplash and credited individually on each pattern page.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          Illustrations
        </h2>
        <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--color-ink-soft)]">
          The hand-drawn diagrams that accompany each pattern were generated with AI image models, working from prompts derived from each pattern. The intent is to feel like a page from a single architect&rsquo;s notebook. The prompts are visible on the future page so anyone can re-run the work.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          Typography
        </h2>
        <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--color-ink-soft)]">
          Headlines are set in{" "}
          <span className="font-serif italic">Fraunces</span>. Body text is set in Inter. Both are served through Google Fonts.
        </p>
      </section>

      <div className="hairline mt-24" />
      <p className="mt-8 text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
        Built with Next.js, hosted on Vercel.
      </p>
    </article>
  );
}
