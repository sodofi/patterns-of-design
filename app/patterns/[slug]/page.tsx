import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllPatterns,
  getBibliographyByIds,
  getPatternBySlug,
  getPatternNeighbors,
  getRelatedPatterns,
  getScale,
} from "@/lib/data";
import { ScaleTag } from "@/components/ScaleTag";
import { FlourishingTag } from "@/components/FlourishingTag";
import { PatternImage } from "@/components/PatternImage";
import { PatternCard } from "@/components/PatternCard";
import { WorksKillsToggle } from "@/components/WorksKillsToggle";
import { DropCap } from "@/components/DropCap";

export function generateStaticParams() {
  return getAllPatterns().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const pattern = getPatternBySlug(slug);
    if (!pattern) return { title: "Pattern not found" };
    return {
      title: pattern.name,
      description: `${pattern.essence} ${pattern.description.split(/(?<=\. )/).slice(0, 2).join("")}`.slice(0, 200),
      openGraph: {
        title: pattern.name,
        description: pattern.essence,
        images: [`/images/patterns/${pattern.slug}.jpg`],
      },
    };
  });
}

export default async function PatternDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);
  if (!pattern) notFound();

  const scale = getScale(pattern.scale);
  const related = getRelatedPatterns(pattern.related_patterns);
  const sources = getBibliographyByIds(pattern.sources);
  const { prev, next } = getPatternNeighbors(slug);

  return (
    <article>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-6 md:px-10 pt-10 md:pt-14"
      >
        <ol className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[var(--color-warm-gray)]">
          <li>
            <Link
              href="/patterns"
              className="hover:text-[var(--color-terracotta)] transition-colors"
            >
              Patterns
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link
              href={`/patterns?scale=${scale.id}`}
              className="hover:text-[var(--color-terracotta)] transition-colors"
            >
              {scale.title}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-[var(--color-ink-soft)] truncate">{pattern.name}</li>
        </ol>
      </nav>

      {/* Title block */}
      <header className="max-w-7xl mx-auto px-6 md:px-10 pt-12 md:pt-16">
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <ScaleTag scale={pattern.scale} />
          {pattern.flourishing_tags.map((tag) => (
            <FlourishingTag key={tag} tag={tag} />
          ))}
        </div>
        <h1 className="font-serif font-light text-4xl md:text-7xl tracking-tight leading-[1.02] text-[var(--color-ink)] max-w-5xl">
          {pattern.name}
        </h1>
        <p className="mt-8 text-xl md:text-2xl font-light leading-relaxed text-[var(--color-ink-soft)] max-w-3xl">
          {pattern.essence}
        </p>
      </header>

      {/* Hero image */}
      <section className="max-w-5xl mx-auto px-6 md:px-10 mt-16 md:mt-20">
        <PatternImage
          src={`/images/patterns/${pattern.slug}.jpg`}
          alt={pattern.image_alt}
          label={pattern.name}
          aspect="16/9"
          priority
        />
        <p className="mt-4 text-sm text-[var(--color-ink-soft)] leading-relaxed">
          {pattern.image_caption}
        </p>
      </section>

      {/* Description + illustration */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-24 md:mt-32 grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        <div className="lg:col-span-3 space-y-10">
          <DropCap>{pattern.description}</DropCap>
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)] mb-3">
              In practice
            </div>
            <p className="prose-editorial">
              <span className="font-serif italic text-[var(--color-terracotta)]">
                {pattern.example.place}.{" "}
              </span>
              {pattern.example.specifics}
            </p>
          </div>
        </div>
        <aside className="lg:col-span-2">
          <div className="lg:sticky lg:top-32">
            <PatternImage
              src={`/images/illustrations/${pattern.slug}.png`}
              alt={`Hand-drawn diagram of ${pattern.name}`}
              label={pattern.name}
              aspect="3/4"
            />
            <p className="mt-3 text-sm text-[var(--color-ink-soft)] italic">
              How it works in plan.
            </p>
          </div>
        </aside>
      </section>

      {/* From the source (optional) */}
      {(pattern.primary_source || pattern.image_diagram) && (
        <section className="max-w-7xl mx-auto px-6 md:px-10 mt-24 md:mt-32">
          <div className="border-t border-[var(--color-rule)] pt-12 md:pt-16">
            <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
              From the source
            </div>
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
              {pattern.image_diagram && (
                <div className="lg:col-span-3">
                  <PatternImage
                    src={`/images/diagrams/${pattern.image_diagram.filename}`}
                    alt={pattern.image_diagram.alt}
                    label={pattern.image_diagram.caption}
                    aspect="4/3"
                  />
                  <p className="mt-3 text-sm text-[var(--color-ink-soft)] leading-relaxed">
                    {pattern.image_diagram.caption}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--color-warm-gray)]">
                    {pattern.image_diagram.credit}
                  </p>
                </div>
              )}
              {pattern.primary_source && (
                <div className="lg:col-span-2">
                  <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-warm-gray)]">
                    Primary source
                  </div>
                  <div className="mt-3 font-serif font-light text-2xl md:text-3xl tracking-tight text-[var(--color-ink)] leading-tight">
                    {pattern.primary_source.work}
                  </div>
                  <div className="mt-2 text-base text-[var(--color-ink-soft)]">
                    {pattern.primary_source.author}
                    {pattern.primary_source.year
                      ? `, ${pattern.primary_source.year}`
                      : ""}
                  </div>
                  {pattern.primary_source.url && (
                    <a
                      href={pattern.primary_source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block text-xs uppercase tracking-[0.18em] text-[var(--color-terracotta)] hover:text-[var(--color-ink)] transition-colors"
                    >
                      Read at the source →
                    </a>
                  )}
                  {pattern.image_diagram?.source_url && (
                    <a
                      href={pattern.image_diagram.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block text-xs uppercase tracking-[0.18em] text-[var(--color-warm-gray)] hover:text-[var(--color-terracotta)] transition-colors"
                    >
                      View original diagram →
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Works / Kills toggle */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-24 md:mt-32">
        <WorksKillsToggle
          works={pattern.why_it_works}
          kills={pattern.what_kills_it}
        />
      </section>

      {/* Related patterns */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-10 mt-24 md:mt-32">
          <div className="border-t border-[var(--color-rule)] pt-12 md:pt-16">
            <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
              Related patterns
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {related.map((p) => (
                <PatternCard key={p.slug} pattern={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sources */}
      {sources.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 md:px-10 mt-24 md:mt-32">
          <div className="border-t border-[var(--color-rule)] pt-12 md:pt-16">
            <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
              Sources
            </div>
            <ul className="mt-8 space-y-8">
              {sources.map((source) => (
                <li
                  key={source.id}
                  className="border-l-2 border-[var(--color-rule)] pl-5"
                >
                  <div className="font-serif font-light text-xl md:text-2xl tracking-tight text-[var(--color-ink)] leading-tight">
                    {source.title}
                  </div>
                  <div className="mt-2 text-sm text-[var(--color-ink-soft)]">
                    {source.authors}
                    {source.year ? `, ${source.year}` : ""}
                    {source.publisher ? `. ${source.publisher}` : ""}
                  </div>
                  {source.note && (
                    <p className="mt-3 text-base text-[var(--color-ink-soft)] leading-relaxed">
                      {source.note}
                    </p>
                  )}
                  {source.url && (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-xs uppercase tracking-[0.14em] text-[var(--color-terracotta)] hover:text-[var(--color-ink)] transition-colors"
                    >
                      Read →
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Prev / next nav */}
      <nav
        aria-label="Pattern navigation"
        className="max-w-7xl mx-auto px-6 md:px-10 mt-24 md:mt-32"
      >
        <div className="border-t border-[var(--color-rule)] pt-12 md:pt-16 grid grid-cols-2 gap-6">
          <div>
            {prev ? (
              <Link href={`/patterns/${prev.slug}`} className="group block">
                <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-warm-gray)]">
                  ← Previous pattern
                </div>
                <div className="mt-3 font-serif font-light text-2xl md:text-3xl tracking-tight text-[var(--color-ink)] group-hover:text-[var(--color-terracotta)] transition-colors">
                  {prev.name}
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
          <div className="text-right">
            {next ? (
              <Link href={`/patterns/${next.slug}`} className="group block">
                <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-warm-gray)]">
                  Next pattern →
                </div>
                <div className="mt-3 font-serif font-light text-2xl md:text-3xl tracking-tight text-[var(--color-ink)] group-hover:text-[var(--color-terracotta)] transition-colors">
                  {next.name}
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </nav>
    </article>
  );
}
