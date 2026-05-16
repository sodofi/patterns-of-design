import rawData from "@/data/patterns.json";
import type {
  BibliographyItem,
  FlourishingTag,
  FlourishingTagMeta,
  FutureImage,
  Pattern,
  PatternsData,
  ProjectMeta,
  Scale,
  ScaleId,
} from "./types";

const data = rawData as unknown as PatternsData;

const byRank = <T extends { rank: number }>(a: T, b: T) => a.rank - b.rank;

export function getProject(): ProjectMeta {
  return data.project;
}

export function getIllustrationStyle() {
  return data.illustration_style;
}

export function getAllPatterns(): Pattern[] {
  return [...data.patterns];
}

export function getPatternBySlug(slug: string): Pattern | null {
  return data.patterns.find((p) => p.slug === slug) ?? null;
}

export function getPatternsByScale(scale: ScaleId): Pattern[] {
  return data.patterns.filter((p) => p.scale === scale).sort(byRank);
}

export function getAllScales(): Scale[] {
  return [...data.scales].sort(byRank);
}

export function getScale(id: ScaleId): Scale {
  const scale = data.scales.find((s) => s.id === id);
  if (!scale) throw new Error(`Unknown scale: ${id}`);
  return scale;
}

export function getRelatedPatterns(slugs: string[]): Pattern[] {
  return slugs
    .map((slug) => getPatternBySlug(slug))
    .filter((p): p is Pattern => p !== null);
}

export function getAllFutureImages(): FutureImage[] {
  return [...data.future_images];
}

export function getFutureImage(id: string): FutureImage | null {
  return data.future_images.find((f) => f.id === id) ?? null;
}

export function getBibliography(): BibliographyItem[] {
  return [...data.bibliography];
}

export function getBibliographyItem(id: string): BibliographyItem | null {
  return data.bibliography.find((b) => b.id === id) ?? null;
}

export function getBibliographyByIds(ids: string[]): BibliographyItem[] {
  return ids
    .map((id) => getBibliographyItem(id))
    .filter((b): b is BibliographyItem => b !== null);
}

export function getFlourishingTagsMeta(): Record<FlourishingTag, FlourishingTagMeta> {
  return data.flourishing_tags;
}

export function getOpenResearchThreads(): string[] {
  return data.open_research_threads;
}

export function getFutureVersions() {
  return data.future_versions;
}

/**
 * Returns patterns in canonical site order: by scale rank, then by pattern rank.
 * Used by /journey, prev/next nav on detail pages, and anywhere a global sequence matters.
 */
export function getAllPatternsInOrder(): Pattern[] {
  const scales = getAllScales();
  const scaleRank: Record<string, number> = {};
  scales.forEach((s) => {
    scaleRank[s.id] = s.rank;
  });
  return [...data.patterns].sort((a, b) => {
    const scaleDiff = (scaleRank[a.scale] ?? 99) - (scaleRank[b.scale] ?? 99);
    if (scaleDiff !== 0) return scaleDiff;
    return a.rank - b.rank;
  });
}

export function getPatternNeighbors(slug: string): {
  prev: Pattern | null;
  next: Pattern | null;
} {
  const ordered = getAllPatternsInOrder();
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ordered[idx - 1] : null,
    next: idx < ordered.length - 1 ? ordered[idx + 1] : null,
  };
}
