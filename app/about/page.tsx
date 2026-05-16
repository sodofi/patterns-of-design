import type { Metadata } from "next";
import {
  getBibliography,
  getFutureVersions,
  getOpenResearchThreads,
  getProject,
} from "@/lib/data";
import type { BibliographyItem } from "@/lib/types";
import { DropCap } from "@/components/DropCap";

export const metadata: Metadata = {
  title: "About",
  description:
    "The project, the canon it stands on, and the open questions that come next.",
};

const PRIORITY_ORDER = { P1: 0, P2: 1, P3: 2 } as const;

const CATEGORY_ORDER = [
  "Foundational pattern books",
  "City and street thinkers",
  "Neighborhood and home patterns",
  "Nature and biophilic design",
  "Historical movements and traditions",
];

function groupByCategory(items: BibliographyItem[]): Map<string, BibliographyItem[]> {
  const groups = new Map<string, BibliographyItem[]>();
  for (const item of items) {
    if (!groups.has(item.category)) groups.set(item.category, []);
    groups.get(item.category)!.push(item);
  }
  for (const [, list] of groups) {
    list.sort((a, b) => {
      const pri = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      if (pri !== 0) return pri;
      return a.title.localeCompare(b.title);
    });
  }
  return groups;
}

function PriorityBadge({ priority }: { priority: "P1" | "P2" | "P3" }) {
  const color =
    priority === "P1"
      ? "var(--color-terracotta)"
      : priority === "P2"
        ? "var(--color-moss)"
        : "var(--color-warm-gray)";
  return (
    <span
      className="inline-block text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 border rounded-full ml-2 align-middle"
      style={{ color, borderColor: color }}
    >
      {priority}
    </span>
  );
}

export default function AboutPage() {
  const project = getProject();
  const bibliography = getBibliography();
  const grouped = groupByCategory(bibliography);
  const threads = getOpenResearchThreads();
  const futureVersions = getFutureVersions();

  const orderedCategories = [
    ...CATEGORY_ORDER.filter((c) => grouped.has(c)),
    ...Array.from(grouped.keys()).filter((c) => !CATEGORY_ORDER.includes(c)),
  ];

  return (
    <article>
      <header className="max-w-3xl mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-12">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          About the project
        </p>
        <h1 className="mt-4 font-serif font-light text-4xl md:text-7xl tracking-tight leading-[1.02] text-[var(--color-ink)]">
          A library for the shape of where we live.
        </h1>
      </header>

      <section className="max-w-3xl mx-auto px-6 md:px-10 pb-20">
        <DropCap>{project.thesis}</DropCap>
      </section>

      <section className="max-w-3xl mx-auto px-6 md:px-10 pb-24 md:pb-32">
        <div className="border-l-2 border-[var(--color-terracotta)] pl-6 py-2">
          <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
            The long ambition
          </div>
          <p className="mt-3 font-serif font-light italic text-2xl md:text-3xl tracking-tight leading-snug text-[var(--color-ink)]">
            {project.long_term_ambition}
          </p>
        </div>
      </section>

      {/* Bibliography */}
      <section className="bg-[var(--color-cream-deep)] py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
              The canon
            </p>
            <h2 className="mt-4 font-serif font-light text-3xl md:text-5xl tracking-tight leading-tight text-[var(--color-ink)]">
              The thinkers this site stands on.
            </h2>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-[var(--color-ink-soft)]">
              P1 is essential, P2 is rewarding, P3 is for the deep dive.
            </p>
          </div>

          <div className="mt-16 md:mt-20 space-y-16">
            {orderedCategories.map((category) => {
              const items = grouped.get(category) ?? [];
              return (
                <div key={category}>
                  <h3 className="font-serif font-light text-2xl md:text-3xl tracking-tight text-[var(--color-ink)] border-b border-[var(--color-rule)] pb-3">
                    {category}
                  </h3>
                  <ul className="mt-8 space-y-8">
                    {items.map((item) => (
                      <li key={item.id}>
                        <div className="font-serif font-light text-xl md:text-2xl tracking-tight leading-tight text-[var(--color-ink)]">
                          {item.title}
                          <PriorityBadge priority={item.priority} />
                        </div>
                        <div className="mt-2 text-sm text-[var(--color-ink-soft)]">
                          {item.authors}
                          {item.year ? `, ${item.year}` : ""}
                          {item.publisher ? `. ${item.publisher}` : ""}
                        </div>
                        {item.note && (
                          <p className="mt-3 text-base text-[var(--color-ink-soft)] leading-relaxed max-w-2xl">
                            {item.note}
                          </p>
                        )}
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-block text-xs uppercase tracking-[0.14em] text-[var(--color-terracotta)] hover:text-[var(--color-ink)] transition-colors"
                          >
                            Read →
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open research threads */}
      <section className="max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
          Open research threads
        </p>
        <h2 className="mt-4 font-serif font-light text-3xl md:text-5xl tracking-tight leading-tight text-[var(--color-ink)]">
          Questions this site does not yet answer.
        </h2>
        <ul className="mt-12 space-y-6">
          {threads.map((thread, i) => (
            <li
              key={i}
              className="flex gap-5 items-baseline border-b border-[var(--color-rule)] pb-6"
            >
              <span className="font-serif text-[var(--color-terracotta)] text-lg shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-base md:text-lg leading-relaxed text-[var(--color-ink)]">
                {thread}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* v2 note */}
      <section className="max-w-3xl mx-auto px-6 md:px-10 pb-24 md:pb-32">
        <div className="border-t border-[var(--color-rule)] pt-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)]">
            This is v1
          </p>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--color-ink-soft)]">
            Future versions may include:
          </p>
          <ul className="mt-4 space-y-2 text-base text-[var(--color-ink)]">
            {futureVersions.v2_features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <span className="text-[var(--color-warm-gray)]">·</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
