# Vendored 0K

This directory is a vendored copy of [abndnce/0k](https://github.com/abndnce/0k)
at commit `19d6f4b9ddce8c670787e2a9b4041b9946c81f77`.

0K's built distribution is designed to be hosted as a static page with its
service worker next to it. Keeping the source here lets Cod build that page
into `dist/0k/` instead of depending on `abndnce/b0k` or a third-party build
at runtime.

## Changes from upstream

- `vite.config.ts` writes to `../dist/0k` (the rest of the app is untouched).
- `src/Frame.svelte` posts boot progress to the parent page when it is framed,
  so Cod's boot screen reflects real 0K state. Standalone 0K is unchanged:
  `window.parent === window`, so it posts nothing.
- Build output uses local copies of Scramjet, its controller, and libcurl.wasm
  (`ZERO_K_CDN=local`), so the instance is self-contained. 0K's own public
  builds use `ZERO_K_CDN=jsdelivr`; both are supported upstream.
- `index.html` uses the HTML output (`ZERO_K_INDEX_FORMAT=html`) rather than
  the SVG launcher used by 0K's CDN demo.

## Updating

Replace this directory with a newer 0k checkout, re-apply the changes above,
then run `pnpm run build:0k` from the repository root.
