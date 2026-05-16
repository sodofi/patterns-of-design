export type ScaleId = "city" | "neighborhood" | "home";

export type FlourishingTag =
  | "community"
  | "nature"
  | "autonomy"
  | "sensory_richness"
  | "safety"
  | "restoration";

export interface PatternExample {
  place: string;
  specifics: string;
}

export interface PrimarySource {
  author: string;
  work: string;
  year: number | string;
  url: string;
}

export interface ImageDiagram {
  filename: string;
  caption: string;
  alt: string;
  credit: string;
  source_url: string;
}

export interface Pattern {
  id: string;
  slug: string;
  scale: ScaleId;
  rank: number;
  name: string;
  essence: string;
  flourishing_tags: FlourishingTag[];
  description: string;
  example: PatternExample;
  why_it_works: string;
  what_kills_it: string;
  sources: string[];
  image_caption: string;
  image_alt: string;
  image_search_urls: string[];
  illustration_prompt: string;
  related_patterns: string[];
  primary_source?: PrimarySource;
  image_diagram?: ImageDiagram;
}

export interface Scale {
  id: ScaleId;
  rank: number;
  title: string;
  intro: string;
  hero_image_caption: string;
  hero_image_search_urls: string[];
  what_kills_it: string;
  anti_pattern_image_caption: string;
  anti_pattern_image_search_urls: string[];
}

export interface FutureImage {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  prompt: string;
}

export type BibliographyPriority = "P1" | "P2" | "P3";

export interface BibliographyItem {
  id: string;
  priority: BibliographyPriority;
  title: string;
  authors: string;
  year: number | string | null;
  publisher: string;
  note: string;
  category: string;
  url?: string;
}

export interface FlourishingTagMeta {
  label: string;
  description: string;
  color: string;
}

export interface ProjectMeta {
  title: string;
  subtitle: string;
  tagline: string;
  thesis: string;
  author: string;
  year: number;
  long_term_ambition: string;
  voice_note: string;
}

export interface IllustrationStyle {
  master_prompt: string;
  use_note: string;
}

export interface FutureVersions {
  v2_features: string[];
  v1_scope_note: string;
}

export interface PatternsData {
  project: ProjectMeta;
  illustration_style: IllustrationStyle;
  scales: Scale[];
  patterns: Pattern[];
  future_images: FutureImage[];
  bibliography: BibliographyItem[];
  flourishing_tags: Record<FlourishingTag, FlourishingTagMeta>;
  open_research_threads: string[];
  future_versions: FutureVersions;
}
