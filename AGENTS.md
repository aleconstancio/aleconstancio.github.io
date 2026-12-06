# Forge

Personal engineering studio and editorial home (`CONSTANCIO // FORGE` / `// OFICINA`) published at `https://aleconstancio.github.io`.

## Boundary & Invariants

1. **Cell isolation:** no `file:`/`link:` path to another cell. Laranja tokens are vendored values in `src/app.css`; dossier PDFs are copied into `static/dossier/` (never symlinked to `carreira/`).
2. **Privacy:** private commercial product names (`vico`, `farol`, client names) never appear in copy, assets, or examples. The 2026 track record stays anonymized.
3. **No-dip transitions:** only `#forge-stage` carries `view-transition-name`; `::view-transition-old(root)` and `::view-transition-old(forge-stage)` stay `opacity: 1` while the new stage enters above. Never reintroduce an alpha dip on the outgoing frame.
4. **Three isolation:** `three` is imported dynamically inside `PersistentCore.svelte` only, after `onMount`; SSR never touches WebGL. Reduced motion keeps the scene static.
5. **Bilingual copy:** every user-visible string lives in `src/lib/content/site.ts` with `en` and `pt` entries; essays exist as `<slug>.en.md` + `<slug>.pt.md` pairs with matching `linksTo`.
6. **Build-time content:** essays are parsed from `src/content/essays/` via `import.meta.glob` + `shiki`; RSS/sitemap are prerendered endpoints.

## Verification

- `just verify` → `bun run check && bun run build && bun run test` (Playwright smoke, desktop/mobile screenshots, `⌘K`, anti-TOCTOU sandbox, APCA probe).
- Playwright uses the NixOS system Chromium when available (`PLAYWRIGHT_CHROMIUM_PATH` overrides).
