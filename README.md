# CONSTANCIO // FORGE

The personal engineering index and encyclopedic dossier of **Alexandre Constancio** — production data/software systems, auditable AI tooling, and bilingual essays.

- **Live:** https://aleconstancio.github.io
- **Stack:** SvelteKit `adapter-static`, Svelte 5 runes, pure native CSS design tokens in `src/app.css` (no Tailwind toolchain, zero WebGL), build-time Markdown essays via `import.meta.glob` + `marked` + `shiki`, and client-side sandbox components (Probat Ed25519, MAGI loop, Mycelium OKLCH/APCA probe).
- **Modules:** [Probat](https://github.com/aleconstancio/probat) · [MAGI](https://github.com/aleconstancio/magi) · [COACH](https://github.com/aleconstancio/coach) · Mycelium (contrast kernel/probe in this repository).
- **Essays:** 10 bilingual PT/EN pairs in `src/content/essays/`, with RSS and sitemap generated as prerendered endpoints.

## Develop

```bash
bun install
bun run dev
bun run check
bun run build
bun run preview
```

## Verify

```bash
just verify
# equivalent to: bun test src/ && bun run check && bun run build && bun run test
```

Playwright runs against the production build and checks the no-dip transition contract, the `⌘K` palette (including COACH), the client-side Probat anti-TOCTOU sandbox, the live APCA probe, the projects lens filter, redirect metadata, and desktop/mobile screenshots. It uses the NixOS system Chromium when available (`PLAYWRIGHT_CHROMIUM_PATH` overrides).

## Structure

```
src/lib/content/profile.ts     shared identity, URLs, and dossier PDF paths
src/lib/content/pt.ts|en.ts    bilingual copy, projects, and track record
src/lib/content/essays.ts      build-time essay frontmatter parser
src/content/essays/*.md        paired PT/EN essays (frontmatter: linksTo, projects)
src/lib/components/            topbar, palette, infobox, and sandbox components
src/routes/                    /, /projetos, /ensaios, /ensaios/[slug], /dossier
                               (redirect to /), rss.xml, sitemap.xml
static/dossier/                public one-page CV PDFs (copied, not linked)
```

## License

Personal site content © 2026 Alexandre Constancio. Probat, MAGI, and COACH are MIT-licensed in their own repositories; the Mycelium APCA kernel/probe and site source live here.
