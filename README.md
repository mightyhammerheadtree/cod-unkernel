# Cod

Cod boots a Linux machine — [unkernel](https://unkernel.dev), a real Linux
kernel compiled to WebAssembly — directly in the browser tab. No server, no
container, nothing installed: the kernel, the SDK and the distro image are
fetched at runtime from npm CDNs and verified by sha256, so Cod works even
when unkernel.dev itself is unreachable.

This replaces Cod's old container mode (Firefox / Prism Launcher / opencode
provisioned in a CodeHS container); that mode lives on in this repository's
git history.

## How to use Cod

1. Go to https://codehs.com/explore/sandbox
2. Replace the code with

```js
await import('https://esm.sh/gadidae')
```

<details>

<summary>or, if that doesn't work</summary>

```js
await import("https://fastly.jsdelivr.net/npm/gadidae/+esm")
```

</details>

3. Press Run
4. Press Cod

The machine boots in the new tab: a checklist like unkernel.dev's boot
screen, then the Terminal window opens on the machine's console.

## What the machine is

- **Alpine Linux 3.24** (aarch64, musl), running unkernel (Linux 7.x as a
  WebAssembly module with JSPI). Boot takes well under a second once the
  ~16 MiB of assets are cached by the CDN.
- **Networking** through Wisp proxies (TCP+UDP over one WebSocket):
  `wss://wisp.unkernel.dev:6680/` first, then `wss://wisp.mercurywork.shop/`
  — both are raced, and whichever completes the handshake first carries the
  traffic. `curl`, `wget`, `apk`, browsers in the guest, … all work through
  it.
- **Shell**: the Terminal window's console tab *is* the machine's console;
  **+** opens more shell tabs; the Tasks tab shows the boot log and SDK
  messages. `cod-help` lists the machine's commands; `poweroff` shuts the
  machine down; **Power on** boots it again.
- **Apps**: the **Apps** window in the dock lists the catalog (today: **Bun**
  — the JavaScript runtime, installed into the machine on first use). An app
  is scripts and packages written into the machine under `~/.apps/<id>`
  (unkernel.dev's launcher model, scoped to Cod): opening one runs its
  `run.sh` in a Terminal tab; `apps` and `apps install <id>` do the same at
  the console, `cod-help` lists everything.
- **Display**: a program that draws to `/dev/fb0` opens a Display window
  (try `paint-test` in the shell — it draws with Bun, so its first run
  installs Bun). Its keyboard and mouse go to the guest while it has focus;
  the mouse moves, clicks and wheel are mapped to evdev.
- **Sound**: ALSA (`hw:0,0`) and OSS (`/dev/dsp`) output starts on your first
  click or keypress, per browser autoplay rules.
- **Persistence**: the guest mounts the distro read-only and keeps its
  changes on a data disk saved in this browser (IndexedDB). They survive
  reloads; the machine boots back into them with Power on.

## Browser requirements

WebAssembly with JSPI (stack switching): Chrome/Edge 137+, Firefox 153+,
Safari 27+. Where those are missing, Cod's boot screen says exactly what is
lacking.

## Why it works when unkernel.dev is blocked

Nothing Cod needs comes from unkernel.dev's web infrastructure:

- the SDK and the kernel wasm come from npm CDNs (jsDelivr, its Fastly/Gcore
  mirrors, unpkg),
- the Alpine image comes from an npm mirror and from a copy pinned in this
  repository (`distros/alpine.erofs`, sha256-checked whatever answers),
- networking falls back to Mercury Workshop's public Wisp server when
  unkernel's own is unreachable.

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

- `wisp` — Wisp server URLs to race (default: unkernel's, then Mercury
  Workshop's).
- `net` — `false` gives the guest no network device at all.
- `mem` — kernel memory in MiB (default: automatic — 512 on phones, 2048
  elsewhere, with fallbacks).
- `distro` — `"none"` boots the kernel's built-in busybox shell instead of
  Alpine (no image download).

## Trying an unpublished build

The `esm.sh/gadidae` URLs serve the latest release published to npm. To try
the build on a branch before a release, import the committed bundle straight
from this repository (jsDelivr serves GitHub files with CORS):

```js
await import(
  'https://cdn.jsdelivr.net/gh/mightyhammerheadtree/cod-unkernel@e92fd72348eaa79914f818691cb5859bb8cbcb6a/dist/index.js'
)
```

`dist/index.js` is the `pnpm build` output — one self-contained ESM file,
committed on the branch for this purpose only. When a new `gadidae` version
is published to npm (`pnpm version` + `npm publish`; `prepublishOnly` runs
the build), the esm.sh URLs pick it up and this committed bundle can go away
(`git rm --cached dist/index.js`).

## How it is built

- `src/bootstrap/index.ts` — the CodeHS page entry: the spinup button, then
  `mount()` into a new `about:blank` tab.
- `src/cod/unkernel.ts` — the boot engine: SDK loading with CDN fallbacks,
  support checks, kernel download/compile, the sha256-verified Alpine image
  served through a Blob-backed read-only block device, the IndexedDB data
  disk, Wisp networking, `createKernel`, and the boot checklist events.
- `src/cod/App.svelte` — the UI: boot screen, Terminal windows (console and
  shells), the display window with evdev input, the system card, the dock.
- `src/cod/terminal.ts`, `AnsiText.svelte` — the ANSI terminal model and
  renderer.
- `distros/` — the vendored distro images (see `distros/README.md`).

`pnpm run check` (svelte-check + tsc) and `pnpm run build` (tsdown) must
pass; the boot engine is additionally verified end to end against the pinned
SDK under a JSPI-capable runtime (see the branch's test notes).