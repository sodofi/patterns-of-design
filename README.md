# Patterns of Place

A visual pattern library for human flourishing through environmental design. Nineteen patterns drawn from a century of architects, urbanists, and biophilic researchers, organized into three scales: city, neighborhood, and home. A long-term research project by Sophia Dew.

## Tech stack

- **Next.js 15** (App Router, TypeScript, static export)
- **Tailwind CSS v4** with a small set of custom CSS rules for editorial typography
- **framer-motion** for the scrollytelling fade-ins on `/journey`
- **next/font** for Fraunces (serif) and Inter (sans), preloaded
- All content lives in `data/patterns.json`. No CMS, no API, no database.

## Setup

Requires Node 20 or later. Install npm dependencies once:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Open <http://localhost:3000>. Edits to `data/patterns.json` or any source file hot-reload.

## Build

```bash
npm run lint    # ESLint, no warnings allowed
npm run build   # static export to /out
```

The build produces a fully static site in `/out`. There are no API routes, no environment variables, no server-only features. The site can be hosted anywhere that serves static files.

## Deploy to Vercel

The simplest path. The repo is connected via the Vercel web UI rather than CLI.

1. Commit your changes and push to the GitHub repo connected to this project.
2. Open <https://vercel.com> and log in with the GitHub account that owns the repo.
3. Click **New Project**, find this repo in the list, and click **Import**.
4. Vercel auto-detects Next.js. The defaults are correct. Click **Deploy**.

The first deploy takes 2–4 minutes. Subsequent pushes to `main` redeploy automatically. There are no environment variables to set.

### Custom domain

In the Vercel dashboard for the project: **Settings → Domains → Add**. Vercel will give DNS records to point your registrar at. Once live, update the Plausible script in `app/layout.tsx` to use your real domain.

## How to add images

The site reads all images from `public/images/` by convention. Missing images render as calm cream-and-terracotta placeholders, so the site stays usable as you add them one by one.

### Pattern photographs (`public/images/patterns/{slug}.jpg`)

1. Open `data/patterns.json` and find the pattern you want to source.
2. Look at the `image_search_urls` array on that pattern. Each URL is a Wikimedia Commons or Unsplash search.
3. Open a URL, pick the strongest image, and download it. Wikimedia Commons is preferred when both have an option, since the license is cleaner.
4. Save the file as `public/images/patterns/{slug}.jpg`. The slug is the value of the `slug` field on that pattern (for example, `fifteen-minute-life.jpg`).
5. Run `npm run build` or refresh the dev server. The placeholder is replaced.

Target dimensions: roughly 2000 px wide, 4:3 aspect ratio, JPEG quality 85.

### Hand-drawn pattern illustrations (`public/images/illustrations/{slug}.png`)

1. Open `data/patterns.json` and copy the value of `illustration_style.master_prompt`.
2. Find the pattern you want to illustrate and copy its `illustration_prompt` field.
3. Concatenate the master prompt followed by the pattern prompt. The master prompt controls the visual language across all illustrations and must come first.
4. Generate the image using Midjourney v6+, Flux 1.1 Pro, or Imagen 3. Run all 19 in the same session if your tool supports it, so the style stays consistent.
5. Save as `public/images/illustrations/{slug}.png`.

The `/future` page also exposes the master prompt with a copy button for convenience.

### Scale heros (`public/images/scales/{scale-id}.jpg`)

The `scale-id` is `city`, `neighborhood`, or `home`. Find the scale in `data.scales`, follow its `hero_image_search_urls`, save the chosen image. Use wider crops here, around 16:9.

### Anti-pattern photographs (`public/images/anti-patterns/{scale-id}.jpg`)

Same flow, using the scale's `anti_pattern_image_search_urls`.

### Future renderings (`public/images/future/{id}.jpg`)

1. Open `data/patterns.json` and find `future_images`. There are five entries.
2. Each has an `id` (`integrated-village`, `city-scale`, `neighborhood-scale`, `home-exterior`, `home-interior`) and a full `prompt`.
3. Generate each using Midjourney, Flux, or Imagen.
4. Save as `public/images/future/{id}.jpg`.

The `/future` page shows the prompts with copy buttons so anyone can re-run them.

### Landing hero (`public/images/hero.jpg`)

Use the `integrated-village` future rendering for the landing hero. Either copy the same file with the new name, or generate a wider variant tuned for full-bleed display.

### Open Graph card (`public/og-image.jpg`)

A 1200x630 image used by social shares. Optional for v1.

### Primary-source diagrams (`public/images/diagrams/{filename}.jpg`)

Optional per pattern. When you want to top-bill a scanned diagram from a primary source (a page from Alexander, Jacobs, Gehl, etc.) on a pattern detail page, add these two fields to that pattern in `data/patterns.json`:

```json
"primary_source": {
  "author": "Christopher Alexander",
  "work": "A Pattern Language",
  "year": 1977,
  "url": "https://archive.org/details/..."
},
"image_diagram": {
  "filename": "fifteen-minute-life-diagram.jpg",
  "caption": "Pattern 8: Mosaic of Subcultures.",
  "alt": "Hand-drawn diagram showing concentric daily-life zones.",
  "credit": "Christopher Alexander, A Pattern Language, 1977",
  "source_url": "https://archive.org/details/..."
}
```

Save the scanned image to `public/images/diagrams/{filename}` and a "From the source" section appears on that pattern's detail page. Patterns without these fields show nothing in that slot, so you can roll out coverage one pattern at a time.

## How to edit content

Every piece of long-form prose, every example, every citation lives in `data/patterns.json`. Open it in any editor, change a value, save. The next build picks up the change.

Top-level keys:

- `project` — title, subtitle, tagline, thesis, author, year, ambition, voice note
- `illustration_style` — master prompt + use note for the hand-drawn illustrations
- `scales` — the three scales (city, neighborhood, home) with intro, hero captions, anti-pattern copy
- `patterns` — the array of 19 patterns. Each has `name`, `essence`, `description`, `example`, `why_it_works`, `what_kills_it`, `sources`, `flourishing_tags`, and optional `primary_source` + `image_diagram`
- `future_images` — the five speculative renderings with prompts
- `bibliography` — every source, grouped on `/about` by `category` and sorted by `priority` (P1, P2, P3)
- `flourishing_tags` — the six outcomes the patterns produce, with label, description, and tag color
- `open_research_threads` — the open questions surfaced on `/about`
- `future_versions` — the v2 features list shown at the bottom of `/about`

Renaming a pattern's `slug` will break its URL and any inbound links. Rename with care.

## Project structure

```
patterns-of-place/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # / (landing)
│   ├── journey/page.tsx    # /journey (scrollytelling)
│   ├── patterns/
│   │   ├── page.tsx        # /patterns (filterable library)
│   │   └── [slug]/page.tsx # /patterns/[slug] (one per pattern)
│   ├── future/page.tsx     # /future (the renderings + prompts)
│   ├── about/page.tsx      # /about (project + bibliography)
│   ├── colophon/page.tsx   # /colophon
│   ├── icon.tsx            # generates favicon at build time
│   ├── layout.tsx          # root layout, fonts, metadata
│   ├── globals.css         # color palette and editorial type
│   └── not-found.tsx
├── components/             # All reusable building blocks
├── lib/
│   ├── data.ts             # typed accessors for patterns.json
│   ├── types.ts            # TypeScript interfaces
│   └── numbers.ts          # number-to-word helper
├── data/
│   └── patterns.json       # The single source of truth
├── public/
│   ├── images/             # All site imagery, organized by type
│   │   ├── hero.jpg
│   │   ├── patterns/
│   │   ├── illustrations/
│   │   ├── scales/
│   │   ├── anti-patterns/
│   │   ├── diagrams/
│   │   └── future/
│   └── og-image.jpg
├── next.config.js
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## v2 — deferred features

These were considered and deliberately left for v2:

- Scale slider that smoothly moves the user from city view down through neighborhood to home
- Pattern relationship graph showing how patterns connect (Alexander's original book uses these)
- User-submitted real-world examples of patterns in the wild
- Climate-by-pattern matrix

The v1 site ships with filter and works/kills toggle. The slider and graph are explicitly deferred.

## Credits

By Sophia Dew, 2026. All photographs are sourced from Wikimedia Commons or Unsplash. The hand-drawn illustrations are generated from prompts in `data/patterns.json` using AI image models, in the spirit of Christopher Alexander's *A Pattern Language*. Typography is set in Fraunces (serif) and Inter (sans), both served through Google Fonts.
