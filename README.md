# CONSTANCIO // FORGE

The personal engineering studio of **Alexandre Constancio** — auditable AI agent systems, data/cloud architecture, and open-source tools for deterministic execution.

- **Live:** https://aleconstancio.github.io
- **Stack:** SvelteKit `adapter-static`, Svelte 5, Tailwind v4, Three.js (dynamic, persistent shell), OKLCH `laranja` tokens.
- **Modules:** [MAGI](https://github.com/aleconstancio/magi) · [Probat](https://github.com/aleconstancio/probat) · Mycelium.
- **Essays:** bilingual PT/EN, built from Markdown with Shiki, with an RSS feed and a latticework graph.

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
# or
bun run check && bun run build && bun run test
```

Playwright runs against the production build, checks the no-dip transition contract, the `⌘K` palette, the client-side Probat anti-TOCTOU sandbox, the live APCA probe, and captures desktop/mobile screenshots.

## Structure

```
src/lib/content/site.ts       bilingual copy + track record
src/content/essays/*.md       paired PT/EN essays (frontmatter: linksTo)
src/lib/components/           persistent core, modules, command palette, lattice graph
src/routes/                   /, /work, /modules, /writing, /writing/[slug], /dossier, rss.xml, sitemap.xml
static/dossier/               public one-page CVs (copied, not linked)
```

## License

Personal site content © Alexandre Constancio. MAGI and Probat are MIT-licensed in their own repositories.
