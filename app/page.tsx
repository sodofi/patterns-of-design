import Link from "next/link";
import { getAllScales, getProject } from "@/lib/data";
import { HeroImage } from "@/components/HeroImage";
import { DropCap } from "@/components/DropCap";
import { ScaleCard } from "@/components/ScaleCard";

export default function HomePage() {
  const project = getProject();
  const scales = getAllScales();

  return (
    <>
      <HeroImage
        src="/images/hero.jpg"
        alt="An aerial view of an integrated village built around the patterns."
      >
        <div className="max-w-4xl">
          <p className="text-xs md:text-sm uppercase tracking-[0.24em] text-[var(--color-cream)]/90">
            {project.subtitle}
          </p>
          <h1 className="mt-6 font-serif font-light text-5xl md:text-8xl tracking-tight leading-[0.95] text-[var(--color-cream)]">
            {project.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg md:text-xl font-light leading-relaxed text-[var(--color-cream)]/90">
            {project.tagline}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/journey"
              className="inline-block bg-[var(--color-terracotta)] text-[var(--color-cream)] px-7 py-3.5 text-sm uppercase tracking-[0.18em] hover:bg-[var(--color-cream)] hover:text-[var(--color-ink)] transition-colors"
            >
              Begin the journey
            </Link>
            <Link
              href="/patterns"
              className="inline-block border border-[var(--color-cream)] text-[var(--color-cream)] px-7 py-3.5 text-sm uppercase tracking-[0.18em] hover:bg-[var(--color-cream)] hover:text-[var(--color-ink)] transition-colors"
            >
              Browse the library
            </Link>
          </div>
        </div>
      </HeroImage>

      {/* Thesis */}
      <section className="max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32">
        <DropCap>{project.thesis}</DropCap>
      </section>

      {/* Three scales */}
      <section className="bg-[var(--color-cream-deep)] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
              Three scales
            </p>
            <h2 className="mt-4 font-serif font-light text-4xl md:text-6xl tracking-tight leading-[1.05] text-[var(--color-ink)]">
              From the city down to the kitchen.
            </h2>
            <p className="mt-6 text-lg md:text-xl leading-relaxed font-light text-[var(--color-ink-soft)]">
              The patterns nest. If the city is wrong, even good neighborhoods are isolated outposts. If the neighborhood is wrong, even good homes are private fortresses.
            </p>
          </div>
          <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {scales.map((scale) => (
              <ScaleCard key={scale.id} scale={scale} />
            ))}
          </div>
        </div>
      </section>

      {/* Quiet handoff */}
      <section className="max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          {project.long_term_ambition}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/journey"
            className="inline-block text-sm uppercase tracking-[0.18em] text-[var(--color-terracotta)] hover:text-[var(--color-ink)] transition-colors"
          >
            Read the journey →
          </Link>
          <span aria-hidden className="text-[var(--color-warm-gray-soft)]">/</span>
          <Link
            href="/about"
            className="inline-block text-sm uppercase tracking-[0.18em] text-[var(--color-terracotta)] hover:text-[var(--color-ink)] transition-colors"
          >
            About the project →
          </Link>
        </div>
      </section>
    </>
  );
}
