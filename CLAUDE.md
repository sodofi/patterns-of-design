# CLAUDE.md: Patterns of Place

You are Claude Code. Your job is to build the Patterns of Place website end to end from this spec and the accompanying `data.json`. This document is the contract. Treat it as the source of truth for design decisions, architecture, and acceptance.

If a decision is not specified here, choose the option that best matches the stated voice (calm, editorial, warm) and the stated aesthetic (warm earthy editorial). Do not invent features that aren't listed in v1 scope. Do not strip features that are.

---

## 1. Project Context

Patterns of Place is a visual pattern library for human flourishing through environmental design. It is a long-term research project by Sophia Dew, founder of Dew It Labs.

The site presents 21 design patterns (organized into 3 scales: city, neighborhood, home) that produce community and connection to nature. Each pattern includes a real-world example, evidence of why it works, an anti-pattern, and a hand-drawn illustration. The site ends with a speculative future section showing what an integrated future could look like.

**The intellectual lineage** is Christopher Alexander (A Pattern Language), Jane Jacobs, Jan Gehl, biophilic design, the Garden City movement, the 15-minute city, woonerf research, and the cohousing tradition. The full bibliography is in `data.json`.

**The audience** is design nerds. Assume they recognize the names. Don't over-explain. Reward depth.

**The voice** is calm, direct, opinionated where it matters. Editorial, not promotional. Specifically forbidden in any UI copy you write:
- Em dashes used to connect clauses (use commas, periods, or new sentences)
- Colon-label structures like "The thesis:" or "Why it matters:"
- Staccato fragment chains
- Fortune-cookie one-liners at the end of paragraphs
- "Here's the thing," "Here's what," "Here's why" transitions
- Corporate sign-off energy

All long-form copy (pattern descriptions, scale intros, project thesis, etc.) is already in `data.json`. Do not rewrite it. Only write UI microcopy where required (button labels, empty states, navigation, footer). Match the voice rules.

---

## 2. Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 + a small amount of custom CSS for typography refinements
- **Content**: Static. All data lives in `/data/patterns.json` (renamed from data.json on import).
- **Image handling**: `next/image` with `unoptimized: true` for static export. Images live in `/public/images/`.
- **Static export**: `output: 'export'` in `next.config.js`. The site must build as static HTML/CSS/JS.
- **Deployment**: Vercel via GitHub repo. The user will connect the repo manually on the Vercel web UI. Make sure `npm run build` produces a clean static export.
- **Node version**: 20+. Specify in `package.json` engines field.
- **Package manager**: npm (keep it simple, no pnpm/yarn).

### Required dependencies

- `next@^15.0.0`
- `react@^19.0.0`, `react-dom@^19.0.0`
- `typescript@^5.3.0`
- `tailwindcss@^4.0.0`, `@tailwindcss/postcss`, `postcss`
- `@types/react`, `@types/node`
- For pattern relationship rendering (used in pattern detail page sidebar): no library, use simple link list
- For scroll-triggered fade-ins on the journey page: `framer-motion@^11.0.0`

Do not install anything beyond what is needed. No CMS, no animation library other than framer-motion, no UI library, no MDX (the content is plain in JSON).

---

## 3. Design System

### Colors

CSS custom properties on `:root`:

```css
:root {
  --color-cream: #F7F2EA;          /* page background */
  --color-cream-deep: #EFE7D7;     /* card backgrounds, alternating sections */
  --color-ink: #1F1B16;            /* body text */
  --color-ink-soft: #4A413A;       /* secondary text */
  --color-terracotta: #B5532A;     /* primary accent */
  --color-terracotta-soft: #D87C52;
  --color-moss: #5A6B3D;           /* secondary accent */
  --color-moss-soft: #8FA46C;
  --color-warm-gray: #7A726B;      /* tertiary text, borders */
  --color-warm-gray-soft: #C4BDB3;
  --color-rule: #D8CFC0;           /* hairline dividers */
}
```

Map these to Tailwind via the v4 `@theme` directive in `globals.css`.

### Typography

- **Headline serif**: Fraunces (Google Fonts, variable). Used for h1, h2, pattern names, scale titles.
- **Body sans**: Inter (Google Fonts, variable). Used for body, captions, metadata, navigation.
- **Editorial sizes** (Tailwind scale):
  - Display: `text-6xl md:text-8xl font-serif font-light` (landing hero, scale openers)
  - h1: `text-4xl md:text-6xl font-serif font-light tracking-tight`
  - h2: `text-3xl md:text-5xl font-serif font-light tracking-tight`
  - h3: `text-2xl md:text-3xl font-serif font-light`
  - Body large: `text-lg md:text-xl leading-relaxed font-light`
  - Body: `text-base md:text-lg leading-relaxed`
  - Caption: `text-sm text-warm-gray uppercase tracking-wider`

Load fonts via `next/font/google` in the root layout for performance.

### Spacing rhythm

This is editorial, not a SaaS marketing site. Use generous vertical rhythm. Sections should breathe.
- Section padding: `py-24 md:py-32`
- Container max-width: `max-w-7xl` for layout containers, `max-w-3xl` for prose blocks
- Body line-height: 1.7 on long-form prose

### Layout

- Prose blocks: single column, max-width about 65 characters of body text (`max-w-prose` or custom).
- Pull quotes: full-bleed at desktop, drop-cap on first letter optional.
- Photos: full-bleed at desktop on the journey page; contained at `max-w-5xl` on detail pages.
- Hand-drawn illustrations: smaller, `max-w-md`, often paired with prose at a 60/40 split.

### Components inventory (build these once, reuse)

- `<ScaleTag scale="city" />` — small uppercase pill, terracotta on cream
- `<FlourishingTag tag="community" />` — small filled pill, color from `data.flourishing_tags[tag].color`
- `<PatternCard pattern={...} />` — used on /patterns and as related patterns sidebar
- `<PullQuote>` — large serif italic quote with hairline rule
- `<DropCap>` — first-letter wrapper for prose intros
- `<ImageWithCaption src caption alt credit />`
- `<ScaleIndicator currentScale="neighborhood" />` — sticky sidebar element used on /journey
- `<FilterBar />` — used on /patterns page only
- `<WorksKillsToggle>` — used on each pattern detail page to switch between "what works" view and "what kills it" view

---

## 4. File Structure

```
patterns-of-place/
├── app/
│   ├── layout.tsx              # root layout, fonts, metadata
│   ├── page.tsx                # landing /
│   ├── journey/
│   │   └── page.tsx            # /journey
│   ├── patterns/
│   │   ├── page.tsx            # /patterns (filterable index)
│   │   └── [slug]/
│   │       └── page.tsx        # /patterns/[slug] (one per pattern)
│   ├── future/
│   │   └── page.tsx            # /future
│   ├── about/
│   │   └── page.tsx            # /about (project + bibliography)
│   ├── colophon/
│   │   └── page.tsx            # /colophon (credits, voice note)
│   ├── globals.css
│   └── not-found.tsx
├── components/
│   ├── ScaleTag.tsx
│   ├── FlourishingTag.tsx
│   ├── PatternCard.tsx
│   ├── PullQuote.tsx
│   ├── DropCap.tsx
│   ├── ImageWithCaption.tsx
│   ├── ScaleIndicator.tsx
│   ├── FilterBar.tsx
│   ├── WorksKillsToggle.tsx
│   ├── Header.tsx
│   └── Footer.tsx
├── lib/
│   ├── data.ts                 # typed loader for /data/patterns.json
│   └── types.ts                # TypeScript interfaces for Pattern, Scale, etc.
├── data/
│   └── patterns.json           # renamed from data.json on import
├── public/
│   ├── images/
│   │   ├── patterns/           # one image per pattern, name = pattern slug
│   │   ├── illustrations/      # hand-drawn illustrations, name = pattern slug
│   │   ├── scales/             # hero image per scale
│   │   ├── future/             # 5 generated future images
│   │   ├── anti-patterns/      # 3 anti-pattern images, one per scale
│   │   └── hero.jpg            # landing hero
│   └── favicon.ico
├── next.config.js
├── postcss.config.mjs
├── tailwind.config.ts          # if not using v4 inline @theme
├── tsconfig.json
├── package.json
└── README.md
```

---

## 5. Data Layer

`data/patterns.json` is the single source of truth. Build a typed loader.

### `lib/types.ts`

Define interfaces matching the JSON structure exactly. Key types:

```typescript
export type ScaleId = 'city' | 'neighborhood' | 'home';
export type FlourishingTag = 'community' | 'nature' | 'autonomy' | 'sensory_richness' | 'safety' | 'restoration';

export interface Pattern {
  id: string;
  slug: string;
  scale: ScaleId;
  rank: number;
  name: string;
  essence: string;
  flourishing_tags: FlourishingTag[];
  description: string;
  example: { place: string; specifics: string };
  why_it_works: string;
  what_kills_it: string;
  sources: string[];
  image_caption: string;
  image_alt: string;
  image_search_urls: string[];
  illustration_prompt: string;
  related_patterns: string[];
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

export interface BibliographyItem {
  id: string;
  priority: 'P1' | 'P2' | 'P3';
  title: string;
  authors: string;
  year: number | string | null;
  publisher: string;
  note: string;
  category: string;
  url?: string;
}
```

### `lib/data.ts`

Export typed accessors:
- `getAllPatterns(): Pattern[]`
- `getPatternBySlug(slug: string): Pattern | null`
- `getPatternsByScale(scale: ScaleId): Pattern[]` (sorted by rank ascending)
- `getAllScales(): Scale[]` (sorted by rank ascending)
- `getScale(id: ScaleId): Scale`
- `getRelatedPatterns(slugs: string[]): Pattern[]`
- `getAllFutureImages(): FutureImage[]`
- `getBibliography(): BibliographyItem[]`
- `getFlourishingTagsMeta(): Record<FlourishingTag, { label: string; description: string; color: string }>`
- `getProject(): { title: string; subtitle: string; tagline: string; thesis: string; ... }`

Use `import patternsData from '@/data/patterns.json' assert { type: 'json' }` and cast through the typed interfaces.

### Image resolution

Each pattern image will be a local file named `{slug}.jpg` in `public/images/patterns/`. Same for illustrations (`public/images/illustrations/{slug}.png`), scales (`public/images/scales/{scale-id}.jpg`), anti-patterns (`public/images/anti-patterns/{scale-id}.jpg`), and future images (`public/images/future/{id}.jpg`).

Until the user supplies real images, **generate clean placeholder SVGs** at the correct aspect ratios with the pattern name and "image pending" text in the cream color palette. The user will replace these by saving downloaded images to the correct path. Build the site so it works either way. Use the `image_search_urls` and `illustration_prompt` fields from the JSON to help the user later, but don't expose those URLs in the public site.

---

## 6. Routes and Pages

### `/` — Landing page

**Above the fold**: Full-bleed hero image (`public/images/hero.jpg`, the integrated village). Project title in large Fraunces serif over a dark gradient. Subtitle. Two buttons: "Begin the journey" → `/journey`, "Browse the library" → `/patterns`.

**Below the fold**: A single editorial prose block (`max-w-3xl`, centered) with the project thesis from `data.project.thesis`. Drop cap on the first letter. Followed by three large scale cards (City, Neighborhood, Home) with the scale hero image, scale title, and intro text. Each card links to the journey page anchored to that scale.

**Footer**: minimal. Links to /about, /colophon, /patterns, /journey, /future.

### `/journey` — The scrollytelling progression

This is the core experience. One long page divided into three scale sections in order: City, then Neighborhood, then Home. Then the future section. Then an outro.

**Each scale section starts with**:
- A full-viewport scale opener: hero image, scale title in large serif, scale intro in body-large.
- Then the patterns of that scale, in rank order, each rendered as a full-viewport "moment":
  - Photograph on one side (alternating left/right for visual rhythm)
  - Pattern name in serif, essence one-liner below
  - Description in body
  - The hand-drawn illustration in the corner or as a separate scroll moment
  - A small chip linking to the full pattern page

After all the patterns in a scale, a "what kills it" section using `<WorksKillsToggle>` style visual contrast (don't toggle here, just show both as a single dark section).

**Sticky scale indicator** in the left margin (desktop only) showing City | Neighborhood | Home with the current scale highlighted. Clicking jumps to that scale opener.

**End of journey**:
- Transition section with the line "What if we built places that lived by all of these?"
- Then the future section: each of the 5 future images as a full-viewport moment with title, subtitle, description, and the prompt visible (in a small details/disclosure section under the image, with a "Copy prompt" button).
- Final outro with a link to the bibliography on /about.

Use `framer-motion` for subtle fade-in and slight upward motion on each pattern moment when it enters viewport. Keep it understated, not flashy. Editorial sites move slowly.

### `/patterns` — The filterable library

Landing intro: "Twenty-one patterns. Three scales. Filter by what they produce."

**Filter bar** (sticky on scroll, top of content area):
- Scale filter: All | City | Neighborhood | Home (radio-style, only one active)
- Flourishing filter: pills for each tag, multi-select. Show count next to each.

**Grid**: All 21 patterns as cards in a responsive grid (3 cols desktop, 2 cols tablet, 1 col mobile). Each card has:
- Photograph (top, 4:3 aspect)
- Scale tag (top-left overlay)
- Pattern rank within scale (small, top-right)
- Pattern name (serif)
- Essence one-liner
- Flourishing tags (small)
- Hover state: subtle elevation, brief reveal of "View pattern →"

Filtering should be instant client-side, no page reload. URL query params should reflect filter state (`?scale=home&tags=community,nature`) so the state can be shared.

Empty state if no matches: a quiet message in cream with a "Reset filters" button.

### `/patterns/[slug]` — Individual pattern page

Generated at build time using `generateStaticParams` for all 21 patterns.

**Layout**:
- Breadcrumb at top: `Patterns / [Scale] / [Pattern Name]`
- Hero: large photograph with caption below in caption style
- Pattern name in large serif. Essence in body-large below.
- Scale tag + flourishing tags row.
- Two-column section (single column on mobile):
  - **Left**: Description (drop cap), example with named place, why it works.
  - **Right**: The hand-drawn illustration with a small caption "How it works in plan."
- Full-width section: `<WorksKillsToggle>` lets user switch between "What works" (the why_it_works prose) and "What kills it" (the what_kills_it prose). Visual contrast: works = cream background, kills = darker (warm-gray-soft) background.
- Related patterns section: 3 pattern cards from the related_patterns slugs.
- Sources section: list of bibliography items cited (look up by ID in the bibliography array). Each is a small card with title, authors, year, note.
- Bottom navigation: "← Previous pattern" / "Next pattern →" (ordered by scale rank then pattern rank).

### `/future` — The speculative future

Standalone page (also linked from end of journey). Five sections, one per future image. Each section:
- Full-bleed image
- Title in serif
- Subtitle in italic serif
- Description in body
- Disclosure-style "Show prompt" → reveals the full image generation prompt with a "Copy prompt" button

This page exists so the prompts are easy to find and copy without having to scroll through the journey.

### `/about` — Project + Bibliography

- Brief project intro (`data.project.thesis`)
- Long-term ambition note (`data.project.long_term_ambition`)
- "The canon" section: the bibliography grouped by `category`, sorted within each category by `priority` (P1 first). Each item:
  - Title (serif)
  - Authors, year, publisher
  - Note in body
  - Priority badge (P1 / P2 / P3)
  - External link icon if `url` is present
- Open research threads section at the end (`data.open_research_threads` as a list)
- Voice note (small footer): "This is v1. Future versions may include..." → list `data.future_versions.v2_features`

### `/colophon` — Credits

- Project author and year
- Thanks to the thinkers (list of bibliography authors, P1 only, by name)
- A note that all photographs are externally sourced and credited individually
- A note on the typefaces (Fraunces, Inter, both via Google Fonts)
- A note on the illustrations: generated using AI image models with prompts derived from each pattern
- A line crediting Christopher Alexander as the spiritual parent of the project
- Tiny footer link: "Built with Next.js, hosted on Vercel."

---

## 7. Behavior Specifications

### Filtering on `/patterns`

- Multi-select tags use AND logic by default (must have ALL selected tags). Add a small toggle "match any | match all" if it's not too much effort. If skipped, default to match all.
- Scale is single-select.
- "Reset filters" clears scale and tags.
- URL state via `useSearchParams` and `useRouter().replace` (no full reload).
- No transition animation on filter changes. Instant is honest.

### WorksKillsToggle on pattern detail

- Two-button segmented control: "What works" (default, terracotta background) | "What kills it" (warm-gray background when active).
- Toggling animates a fade-cross between the two prose blocks (~200ms).
- The active state should be visually distinct enough that a returning user immediately knows which view they're in.

### Sticky scale indicator on `/journey`

- Fixed position, left margin, vertical orientation.
- Three labels: City, Neighborhood, Home, with a small dot indicator showing current scale.
- Smooth scroll on click.
- Hidden on mobile (<768px). On mobile, use a small horizontal scale tag that appears as you scroll, fixed to the top right corner.

### Image generation placeholders

If `public/images/patterns/{slug}.jpg` does not exist, render an SVG placeholder with:
- Cream background, terracotta border
- Pattern name centered in Fraunces serif
- Text below: "Image pending"

Use a build-time check or a try/catch in the image component. Don't break the site on missing images.

### Performance

- All routes statically pre-rendered.
- Images use `next/image` even with `unoptimized: true`, so the responsive markup is correct.
- Fonts preloaded via `next/font`.
- No client-side JS on routes that don't need it (use `'use client'` only on filter bar, toggle, scale indicator, future-prompt-copy).
- Lighthouse target: Performance 95+, Accessibility 100, Best Practices 100, SEO 100.

### Accessibility

- All interactive elements keyboard-navigable.
- All images have descriptive alt text from `image_alt` field.
- Filter bar uses proper ARIA roles for radio and checkbox groups.
- WorksKillsToggle uses `role="tablist"` and `role="tab"`.
- Color contrast meets WCAG AA on all text. Terracotta on cream: verify contrast manually.
- Focus rings visible. Don't suppress them.

### SEO and metadata

In `app/layout.tsx`, set:
- Default title template: `%s | Patterns of Place`
- Default description: project tagline
- Open Graph image: `/og-image.jpg` (1200x630, generated separately from hero)
- Twitter card: summary_large_image
- Favicon: a small terracotta P-mark, or just emoji-based for v1

Per-route metadata via `generateMetadata` on each page:
- Each pattern page has its own title, description (essence + first line of description), and og:image (the pattern photo).

### Analytics

Add Plausible Analytics. Embed script in root layout. Use a placeholder domain (`patterns-of-place.com`) and leave a TODO comment for the user to swap in their real domain.

---

## 8. Build and Deploy

### Local development

```bash
npm install
npm run dev
```

### Build verification (must pass before handoff)

```bash
npm run lint           # no warnings allowed
npm run build          # must succeed with no errors
npx next start         # smoke-test the production build locally
```

### Static export

`next.config.js`:
```js
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
};
module.exports = nextConfig;
```

The build should produce a `/out` directory that contains everything needed for Vercel to serve. Vercel will detect Next.js and run `next build` automatically when the user pushes to GitHub.

### Vercel handoff

Since the user is connecting Vercel via the web UI:
1. Make sure the `README.md` includes deployment notes for a non-developer (one-paragraph: push to GitHub, log into Vercel, click New Project, select the repo, click Deploy).
2. Make sure there's nothing in the build that requires environment variables. Everything is static.
3. Verify there's no Vercel-incompatible config (no API routes, no server-only features, no ISR).

---

## 9. Acceptance Criteria

A v1 build is complete when **all** of these are true:

1. `npm run build` produces a clean static export with no errors.
2. All 21 patterns have their own static page accessible at `/patterns/{slug}`.
3. `/journey` scrolls through all 3 scales and 21 patterns in correct rank order, ending with the 5 future images.
4. `/patterns` has working scale + flourishing tag filters with URL state.
5. Each pattern detail page has a working WorksKillsToggle.
6. Sticky scale indicator works on /journey desktop.
7. All hand-drawn illustration prompts are accessible (used as alt-text fallback or accessible via the page source, so the user can find them and generate).
8. All future image prompts are visible and copyable on `/future`.
9. The bibliography on `/about` is grouped by category and sorted by priority.
10. The site uses Fraunces (serif) and Inter (sans) with correct font loading via `next/font`.
11. Color palette matches the warm earthy editorial system above.
12. The voice in all UI copy you authored matches the voice rules (no em dashes, no colon-labels, no fortune-cookie endings).
13. Lighthouse score: Performance 90+, Accessibility 100, Best Practices 100, SEO 100.
14. All interactive elements keyboard-accessible.
15. Mobile responsive at 375px, 768px, 1024px, 1440px breakpoints.
16. README documents: install, dev, build, deploy-to-Vercel steps, and how to add images.

---

## 10. Out of Scope for v1

**Do not build these.** They are deferred to v2.

- Scale slider that smoothly zooms from city to home
- Pattern relationship graph (node-link visualization)
- User-submitted examples
- Climate-by-pattern matrix
- Search across patterns
- Dark mode
- i18n / translations
- Newsletter signup
- Comments
- Authentication

If you are tempted to build something not on the v1 list, stop and add it as a TODO comment instead.

---

## 11. README Requirements

The README must include:

- Project description (one paragraph)
- Tech stack
- Setup steps (`npm install`, `npm run dev`)
- Build and deploy steps (specifically: how to push to GitHub and connect to Vercel via the Vercel web UI)
- **How to add images**: for each pattern, the README should explain that the user opens `data/patterns.json`, finds the pattern, looks at the `image_search_urls` array, downloads the best image from one of those URLs, saves it to `public/images/patterns/{slug}.jpg`, and the site picks it up automatically on next build.
- **How to generate illustrations**: same flow, but using the `illustration_prompt` field with an AI image generator (Midjourney, Flux, etc.), saving to `public/images/illustrations/{slug}.png`. The README should note that the master_prompt at `data.illustration_style.master_prompt` should be prepended to every individual illustration prompt to keep them consistent.
- **How to edit content**: all content lives in `data/patterns.json`. Editing a pattern's name, description, etc. changes the site on next build.
- **Future versions note**: deferred features (slider, graph) are listed in the README as known v2 work.

---

## 12. Build Order Suggestion

1. Scaffold Next.js project, install deps, set up Tailwind.
2. Set up typography, colors, and base layout components (Header, Footer).
3. Build `lib/types.ts` and `lib/data.ts`. Verify JSON loads correctly.
4. Build reusable components (ScaleTag, FlourishingTag, PatternCard, PullQuote, ImageWithCaption).
5. Build `/patterns` (the filterable library). Easiest validation that data layer works.
6. Build `/patterns/[slug]` with WorksKillsToggle.
7. Build `/journey` with the scrollytelling flow and sticky scale indicator.
8. Build `/future` with prompt-copy functionality.
9. Build `/`, `/about`, `/colophon`.
10. Add metadata, OG images, favicons, sitemap.
11. Build placeholder image system. Test with missing images.
12. Run lint, build, lighthouse. Fix until green.
13. Write README. Verify all instructions actually work by following them.

---

## 13. Tone of the UI Copy You Will Write

Examples of UI microcopy you may need to author:

**Filter empty state** (good): "No patterns match these filters. Try removing one."

**Filter empty state** (bad, do not write this): "Whoops! It looks like there aren't any patterns matching your current selection. Why not try adjusting your filters?"

**Pattern detail "Sources" header** (good): "Sources"

**Pattern detail "Sources" header** (bad): "Where this comes from."

**Future page disclosure** (good): "Show prompt"

**Future page disclosure** (bad): "Click here to reveal the secret prompt!"

**Footer** (good): "Patterns of Place is a long-term research project by Sophia Dew. v1, 2026."

**Footer** (bad): "Made with ♥ by Sophia. Building a better world, one pattern at a time."

When in doubt, write the shortest possible version.

---

## 14. One Final Note

This is meant to be a beautiful site. Editorial-quality. Slow, considered, warm.

If a choice arises between "ship it fast" and "ship it well," choose ship it well within the v1 scope. The audience is design nerds. They will notice the kerning, the white space, the way the photographs sit against the cream. The hand-drawn illustrations should feel like they came from the same notebook. The pull quotes should be set with care.

Build the site you'd want to spend an afternoon reading.
