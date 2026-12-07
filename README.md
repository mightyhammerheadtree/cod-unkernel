# Cod

Cod boots a Linux machine directly in the browser tab: [unkernel](https://unkernel.dev),
a real Linux kernel compiled to WebAssembly, with an Alpine userland — and a
real web browser running on the guest's own framebuffer. No server, no
container, nothing installed: the kernel, the SDK and the distro image are
fetched at runtime from npm CDNs and verified by sha256, so Cod works even
when unkernel.dev itself is unreachable.

This replaces Cod's old container mode (Firefox / Prism Launcher / opencode
provisioned in a CodeHS container); that mode lives on in this repository's
git history.

## How to use Cod

Cod is one ESM module, served from this repository through jsDelivr (the
`dist/` bundle is committed for exactly this):

```js
await import(
  'https://cdn.jsdelivr.net/gh/mightyhammerheadtree/cod-unkernel@5f2e6767ebae44b2d5efee4bdbcf32cb07dca771/dist/bootstrap/index.js'
)
```

1. Go to https://codehs.com/explore/sandbox
2. Replace the code with the import above
3. Press Run
4. Press Cod

The machine boots in the new tab: a checklist like unkernel.dev's boot
screen, then the Terminal window opens on the machine's console. The dock
also carries **Apps** (the browser is there) and **Display**.

To pin a different build, swap the commit hash: any commit on this
repository serves its committed `dist/` bundle the same way
(`https://cdn.jsdelivr.net/gh/mightyhammerheadtree/cod-unkernel@<commit>/dist/bootstrap/index.js`;
the entry is `dist/bootstrap/index.js`, which pulls in the shared
`dist/app-*.js` chunk).

## The machine

- **Alpine Linux 3.24** (aarch64, musl), running unkernel (Linux 7.x as a
  WebAssembly module with JSPI). Boot takes well under a second once the
  ~16 MiB of assets are cached by the CDN.
- **Networking** through Wisp proxies (TCP+UDP over one WebSocket):
  `wss://wisp.unkernel.dev:6680/`, `wss://wisp.unkernel.dev/`,
  `wss://wisp.mercurywork.shop/`, `wss://anura.pro/` and
  `wss://truffled.lol/wisp/` are all raced, and whichever completes the
  handshake first carries the traffic. `curl`, `wget`, `apk`, the browser in
  the guest, … all work through it.
- **Shell**: the Terminal window's console tab *is* the machine's console;
  **+** opens more shell tabs; the Tasks tab shows the boot log and SDK
  messages. `cod-help` lists the machine's commands; `poweroff` shuts the
  machine down; **Power on** boots it again.
- **Browser**: the **Apps** window installs and starts NetSurf, a real web
  browser, on the machine's own framebuffer — no X11, Wayland or GPU stack.
  `apps install browser` then `apps run browser` (or just `apps run browser`)
  does the same from the console. The first run installs Alpine's
  `netsurf-framebuffer` package (about 7 MiB) through the network; after
  that it starts instantly.
- **Display**: when a program holds `/dev/fb0` open, a Display window shows
  what the guest paints (the browser does this as soon as it starts; try
  `paint-test` in the shell to see it without one). Its keyboard and mouse
  go to the guest while it has focus; the mouse moves, clicks and wheel are
  mapped to evdev. The Browser window is sized 1024×768.
- **Sound**: ALSA (`hw:0,0`) and OSS (`/dev/dsp`) output starts on your first
  click or keypress, per browser autoplay rules.
- **Persistence**: the guest mounts the distro read-only and keeps its
  changes on a data disk saved in this browser (IndexedDB). They survive
  reloads; the machine boots back into them with Power on.

## Apps

The **Apps** window in the dock lists the catalog. An app is scripts and
packages written into the machine under `~/.apps/<id>` (unkernel.dev's
launcher model, scoped to Cod): opening one runs its `run.sh` in a Terminal
tab, `apps` and `apps install <id>` do the same at the console, and
`cod-help` lists everything. The machinery stays for whatever lands here
next.

## Local harness

```sh
pnpm install
pnpm run build
node serve.mjs        # http://localhost:8080, COOP + COEP set
```

Then open `http://localhost:8080/test.html` **in its own tab**. It mounts
the same app the CodeHS tab gets (minus CodeHS: no spinup, no session).
`serve.mjs` sets the Cross-Origin-Opener-Policy and
Cross-Origin-Embedder-Policy headers unkernel needs for its SharedArrayBuffer
workers; an iframe needs the embedder to grant the cross-origin-isolated
permission policy too.

## Browser requirements

- WebAssembly with JSPI (stack switching): Chrome/Edge 137+, Firefox 153+,
  Safari 27+. Where those are missing, Cod's boot screen says exactly what is
  lacking.
- Cross-origin isolation for worker mode and shared memory. The CodeHS page
  gets it from its host; the local harness gets it from `serve.mjs`.

## Why it works when unkernel.dev is blocked

Nothing Cod needs comes from unkernel.dev's web infrastructure:

- the SDK and the kernel wasm come from npm CDNs (jsDelivr, its Fastly/Gcore
  mirrors, unpkg),
- the Alpine image comes from an npm mirror and from a copy pinned in this
  repository (`distros/alpine.erofs`, sha256-checked whatever answers),
- networking falls back to Mercury Workshop's public Wisp server (and the
  others above) when unkernel's own is unreachable.

## Configuration (optional)

JSON in the CodeHS tab's `localStorage` under the key `cod-unkernel`:

```json
{
  "wisp": ["wss://wisp.mercurywork.shop/"],
  "net": true,
  "mem": 512,
  "distro": "alpine"
}
```

- `wisp` — Wisp server URLs to race (default: unkernel's two, Mercury
  Workshop's, `anura.pro`, `truffled.lol/wisp/`).
- `net` — `false` gives the guest no network device at all. Apps that need
  to install packages (the browser) say so.
- `mem` — kernel memory in MiB (default: automatic — 512 on phones, 2048
  elsewhere, with fallbacks).
- `distro` — `"none"` boots the kernel's built-in busybox shell instead of
  Alpine (no image download).

## How it is built

- `src/bootstrap/index.ts` — the CodeHS page entry: the spinup button, then
  `mount()` into a new `about:blank` tab.
- `src/test/index.ts` — the local harness entry (`test.html`): the same
  `mount()`, without CodeHS.
- `src/cod/unkernel.ts` — the boot engine: SDK loading with CDN fallbacks,
  support checks, kernel download/compile, the sha256-verified Alpine image
  served through a Blob-backed read-only block device, the IndexedDB data
  disk, Wisp networking, `createKernel`, and the boot checklist events.
- `src/cod/apps.ts` — the app catalog and its launcher (unkernel.dev's
  model, scoped to Cod): the scripts written into `~/.apps/<id>` and the
  terminal-backed install/run.
- `src/cod/App.svelte` — the UI: boot screen, Terminal windows (console and
  shells), the display window with evdev input, the Apps window, the system
  card, the dock.
- `src/cod/terminal.ts`, `AnsiText.svelte` — the ANSI terminal model and
  renderer.
- `serve.mjs`, `test.html` — the local harness: the COOP/COEP static server
  and the page.
- `distros/` — the vendored distro images (see `distros/README.md`).

`pnpm run check` (svelte-check + tsc) and `pnpm run build` (tsdown) must
pass; the boot engine is additionally verified end to end against the pinned
SDK under a JSPI-capable runtime. The build writes
`dist/bootstrap/index.js` (the CodeHS entry), `dist/test/index.js` (the
harness entry) and their shared `dist/app-*.js` chunk; the bundle is
committed (force-added past the `dist` ignore rule) so jsDelivr can serve
it — update the pinned hash above whenever `dist/` changes.

The published npm flow (`npm i gadidae`) exists too, but this repository's
CDN is the supported way to run Cod: the bundle here is built from this
branch and pinned by commit.
