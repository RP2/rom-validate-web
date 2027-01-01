# AGENTS.md

Instructions for coding agents working in this repository. This file is for development agents, not a web-discovery or crawler file. For crawlers, see `/robots.txt`, `/llms.txt`, and `/platforms.json` served by the site.

## Project

RomVerify is a static Astro site that validates ROM files against No-Intro and Redump DAT files entirely in the browser. There is no backend, no database, and no analytics. Cloudflare Pages serves `dist/`. The only server code is `functions/_middleware.js` (canonical host redirect) and build-time API routes in `src/pages/*.ts`.

### Hard invariants (do not break)

- **No file uploads.** ROM processing runs in Web Workers in the browser. Only page assets and public DAT files from the Libretro mirror may be fetched. Never add a network call that sends user files or file hashes to a server.
- **No tracking.** The site has no analytics, no third-party scripts, and no cookies. Browser storage is limited to `localStorage` for theme and settings, and IndexedDB for the DAT cache. Update `/privacy/` and `/about/` if storage behavior changes.
- **RomVerify does not host ROM files** and is not affiliated with No-Intro, Redump, Libretro, or console manufacturers. Keep it that way in code, copy, and links.
- **DAT licenses.** DAT files under `public/dats/` are not MIT. Read `THIRD_PARTY_NOTICES.md` before changing DAT sources or adding bundled DATs.

## Stack

- Astro 7 (static output), React 19 islands via `@astrojs/react`, Tailwind CSS 4 (`@tailwindcss/vite`), shadcn-style UI in `src/components/ui/`.
- Path alias `@/*` → `src/*` (see `tsconfig.json`). The alias works in Astro/Vite files only. Plain `.mts` test scripts run under `tsx` and must use relative imports.
- TypeScript strict. Prettier with `prettier-plugin-astro` and `prettier-plugin-tailwindcss`.

## Commands

| Command                | Action                         |
| ---------------------- | ------------------------------ |
| `npm run dev`          | Dev server at `localhost:4321` |
| `npm run build`        | Production build to `dist/`    |
| `npm run preview`      | Preview `dist/`                |
| `npm run typecheck`    | `astro check`                  |
| `npm test`             | All `tests/test-*.mts` scripts |
| `npm run test:<name>`  | Single test script             |
| `npm run format`       | Prettier write                 |
| `npm run format:check` | Prettier check (CI)            |

CI runs `format:check`, `typecheck`, and `test`. Run the same three before you call work done.

## Layout

```
src/pages/        Routes. Static .astro pages plus .ts endpoints (robots.txt, llms.txt, platforms.json)
src/pages/platforms/  Per-platform landing pages generated from src/data/platform-pages.ts
src/pages/guides/     Guide pages generated from src/data/guides.ts
src/layouts/Layout.astro  Single layout: head meta, canonical, Open Graph, JSON-LD, header, footer
src/data/         Page metadata and landing-page content (plain TS, no @/ imports)
src/utils/        Runtime logic: platforms, datLoader, romValidator, discDetector, hashCalculators, seo helpers
src/components/   React islands (client:*) and shadcn UI primitives
tests/            Plain tsx assertion scripts, one per seam, no test framework
public/           Static assets: DAT files, images, _headers
```

## Testing rules

- Tests are plain scripts run with `tsx`, not a framework. Import the module under test, assert, print a summary, and call `process.exit(1)` on failure. Follow `tests/test-config.mts`.
- Test behavior at public seams. Do not mock internals or recompute expected values the way the implementation does.
- Data modules can be imported directly by tests. Keep them free of `@/` imports and browser-only APIs.

## SEO and discovery invariants

- Every page renders through `src/layouts/Layout.astro`. It emits canonical URL, robots meta, Open Graph/Twitter tags, and site-wide `WebSite` JSON-LD. Do not hand-write these per page.
- `trailingSlash: "always"`. All internal links end with `/`.
- Use `src/utils/seo.ts` helpers (`webPageSchema`, `articleSchema`, `breadcrumbSchema`, `faqSchema`) for page JSON-LD. Pass `structuredData` to `Layout`. `Layout` merges the site-wide `WebSite` block itself.
- Content revision dates live in `src/data/page-dates.ts`. `astro.config.mjs` uses `lastModifiedForPath` for sitemap `lastmod`. Bump the relevant date when visible page content changes. Do not use build timestamps.
- New public pages are picked up by `@astrojs/sitemap` automatically. Add a date rule in `src/data/page-dates.ts` so the page gets a `lastmod`.
- Crawl policy is in `src/pages/robots.txt.ts`. AI search crawlers are allowed on purpose so the site stays eligible for citations. `/dats/` is excluded. Do not block AI crawlers without an explicit request.
- `/llms.txt` and `/platforms.json` are generated from the same data modules as the visible pages. Update the data modules, not the endpoint output.
- Keep page content server-rendered. Do not move primary copy into client-only React components. Crawlers and agents read the static HTML.

## Hydration

- Use the lightest client directive that works. `client:idle` fits navigation and dialogs. Use `client:load` only for the upload workflow and results. Avoid adding new islands to content pages.

## Commit style

Conventional Commits, compressed to intent (for example `feat(seo): add per-platform landing pages`). Do not commit unrelated files. Never bypass commit hooks.
