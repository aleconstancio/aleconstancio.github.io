# Portfolio

Personal engineering index and encyclopedic dossier published at `https://aleconstancio.github.io`.

## Boundary & Invariants

1. **Cell isolation:** no `file:`/`link:` path to another cell. Design tokens live in `src/app.css`; dossier PDFs are copied into `static/dossier/` (never symlinked).
2. **Privacy:** private commercial product names (`vico`, `farol`, client names) never appear in copy, assets, or examples. Independent 2026 consulting stays anonymized.
3. **No-dip transitions:** only `#portfolio-stage` carries `view-transition-name` during route navigation; `::view-transition-old(root)` and `::view-transition-old(portfolio-stage)` stay `opacity: 1` while the new stage enters above. Same-page list filters may assign transient `view-transition-name` values that are removed on `finished`. Never reintroduce an alpha dip on the outgoing frame.
4. **Static-first & zero-FOUC:** zero WebGL/Three.js and zero external runtime APIs; pure native CSS (no Tailwind toolchain) with `prefers-reduced-motion` support and synchronous dark-theme hydration in `src/app.html`.
5. **Bilingual copy & single source of truth:** shared identity/URLs/PDF paths live in `src/lib/content/profile.ts`; user-visible strings live in `src/lib/content/pt.ts` and `src/lib/content/en.ts`; essays exist as `<slug>.en.md` + `<slug>.pt.md` pairs with matching `linksTo`.
6. **Build-time content:** essays are parsed from `src/content/essays/` via `import.meta.glob` + `shiki`; RSS/sitemap are prerendered endpoints.

## Verification

- `just verify` → `bun test && bun run check && bun run build && bun run test` (unit tests for `probat.ts` & APCA `contrast.ts`, Svelte typecheck, static build, and Playwright smoke/screenshot suite).
- Playwright uses the NixOS system Chromium when available (`PLAYWRIGHT_CHROMIUM_PATH` overrides).
