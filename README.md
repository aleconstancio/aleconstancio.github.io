# Alexandre Constancio — Portfolio

Personal engineering index and encyclopedic dossier of **Alexandre Constancio** — production software and data systems, auditable AI tooling, and bilingual essays.

- **Live:** https://aleconstancio.github.io
- **Stack:** SvelteKit (`@sveltejs/adapter-static`), Svelte 5 runes, native CSS design tokens in `src/app.css` (zero Tailwind, zero WebGL, zero external runtime APIs), synchronous dark-theme hydration in `src/app.html`, build-time Markdown essays (`import.meta.glob` + `marked` + `shiki`), and client-side verification sandboxes (`Probat`, `MAGI`, `Mycelium`).
- **Navigation & Motion:** Desktop sticky topbar + mobile fixed bottom dock (`Topbar.svelte`), `⌘K` command palette, static wikilink hover previews (`WikilinkPreview.svelte`), and opaque no-dip view transitions (`src/lib/transitions.ts`).
- **Open Source:** [Probat](https://github.com/aleconstancio/probat) · [MAGI](https://github.com/aleconstancio/magi) · [CURSUS](https://github.com/aleconstancio/cursus) · Mycelium (APCA/OKLCH kernel & probe in this repository).
- **Essays:** 10 bilingual PT/EN pairs in `src/content/essays/`, with prerendered `/rss.xml` and `/sitemap.xml`.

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
# bun test src/ && bun run check && bun run build && bun run test
```

- **Unit tests (`bun test src/`):** 7 tests across `probat.test.ts` (RFC 8785 JCS, `ChallengeHash`, Ed25519 `AuditBundle`) and `contrast.test.ts` (OKLCH/APCA token verification against `src/app.css`).
- **E2E tests (`bun run test`):** 11 Playwright smoke tests on `127.0.0.1:4179` verifying the article, infobox, no-dip transitions, dark-mode reload, `⌘K` palette, Probat/Mycelium sandboxes, axis filters, mobile bottom dock (`390px` & `320px`), PDFs, legacy redirects, sitemap, and RSS. Uses system Chromium on NixOS when available (`PLAYWRIGHT_CHROMIUM_PATH` overrides).

## Structure

```text
src/lib/content/profile.ts     shared identity, URLs, and dossier PDF paths
src/lib/content/types.ts       shared TypeScript interfaces
src/lib/content/pt.ts|en.ts    bilingual copy, systems, career, and references
src/lib/content/essays.ts      build-time essay frontmatter parser
src/lib/content/essay-render.ts marked + shiki renderer with heading extraction
src/lib/transitions.ts         no-dip route & filter view-transition helpers
src/content/essays/*.md        10 paired PT/EN essays
src/lib/components/            Topbar (desktop + mobile dock), Infobox, FilterBar,
                               CommandPalette, WikilinkPreview, Footer, sandboxes
src/routes/                    /, /projetos, /ensaios, /ensaios/[slug],
                               rss.xml, sitemap.xml, and legacy noindex redirects
static/dossier/                public one-page CV PDFs (copied, not symlinked)
```

## License

Site content © 2026 Alexandre Constancio. Probat, MAGI, and CURSUS are MIT-licensed in their respective repositories; the Mycelium APCA kernel/probe and site source live here.
