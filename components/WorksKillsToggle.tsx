"use client";

import { useState } from "react";

type Tab = "works" | "kills";

export function WorksKillsToggle({
  works,
  kills,
}: {
  works: string;
  kills: string;
}) {
  const [tab, setTab] = useState<Tab>("works");
  const isWorks = tab === "works";

  return (
    <section className="w-full">
      <div
        role="tablist"
        aria-label="What works versus what kills it"
        className="inline-flex bg-[var(--color-cream-deep)] p-1 rounded-full border border-[var(--color-rule)]"
      >
        <button
          role="tab"
          id="tab-works"
          aria-selected={isWorks}
          aria-controls="panel-works"
          tabIndex={isWorks ? 0 : -1}
          onClick={() => setTab("works")}
          className={`text-xs uppercase tracking-[0.16em] px-5 py-2 rounded-full transition-colors ${
            isWorks
              ? "bg-[var(--color-terracotta)] text-[var(--color-cream)]"
              : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
          }`}
        >
          What works
        </button>
        <button
          role="tab"
          id="tab-kills"
          aria-selected={!isWorks}
          aria-controls="panel-kills"
          tabIndex={!isWorks ? 0 : -1}
          onClick={() => setTab("kills")}
          className={`text-xs uppercase tracking-[0.16em] px-5 py-2 rounded-full transition-colors ${
            !isWorks
              ? "bg-[var(--color-warm-gray)] text-[var(--color-cream)]"
              : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
          }`}
        >
          What kills it
        </button>
      </div>

      <div
        className={`mt-6 transition-colors duration-300 ${
          isWorks ? "bg-[var(--color-cream)]" : "bg-[var(--color-warm-gray-soft)]"
        }`}
      >
        <div className="relative px-6 md:px-12 py-12 md:py-16">
          <div
            role="tabpanel"
            id="panel-works"
            aria-labelledby="tab-works"
            hidden={!isWorks}
            className={`prose-editorial max-w-3xl transition-opacity duration-200 ${
              isWorks ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-warm-gray)] mb-4">
              What works
            </div>
            <p>{works}</p>
          </div>
          <div
            role="tabpanel"
            id="panel-kills"
            aria-labelledby="tab-kills"
            hidden={isWorks}
            className={`prose-editorial max-w-3xl transition-opacity duration-200 ${
              !isWorks ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="text-xs uppercase tracking-[0.22em] text-[var(--color-ink-soft)] mb-4">
              What kills it
            </div>
            <p className="text-[var(--color-ink)]">{kills}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
