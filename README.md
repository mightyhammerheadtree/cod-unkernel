# Cod

Cod boots Linux machines directly in the browser tab. The first is
[unkernel](https://unkernel.dev), a real Linux kernel compiled to
WebAssembly; the second is [gex](https://github.com/HeyPuter/gex), which
runs *unmodified* Linux programs — arm64, x86-64 and i386 ELFs — by
translating their machine code to WebAssembly as they load. No server, no
container, nothing installed: the kernels, the runtimes and the distro
images are fetched at runtime from npm CDNs and verified by sha256, so Cod
works even when unkernel.dev itself is unreachable.

This replaces Cod's old container mode (Firefox / Prism Launcher / opencode
provisioned in a CodeHS container); that mode lives on in this repository's
git history.

## How to use Cod

Cod is one ESM module, served from this repository through jsDelivr (the
`dist/` bundle is committed for exactly this):

```js
await import(
  'https://cdn.jsdelivr.net/gh/mightyhammerheadtree/cod-unkernel@7d34cdd8d93b02b4e2b2d6191ff3762c55e279ad/dist/bootstrap/index.js'
)
```

1. Go to https://codehs.com/explore/sandbox
2. Replace the code with the import above
3. Press Run
4. Press Cod

The machine boots in the new tab: a checklist like unkernel.dev's boot
screen, then the Terminal window opens on the machine's console. The dock
also carries the **gex** window (below) and **Apps**.

To pin a different build, swap the commit hash: any commit on this
repository serves its committed `dist/` bundle the same way
(`https://cdn.jsdelivr.net/gh/mightyhammerheadtree/cod-unkernel@<commit>/dist/bootstrap/index.js`;
the entry is `dist/bootstrap/index.js`, which pulls in the shared
`dist/app-*.js` chunk).

## The two machines

### The machine: unkernel

- **Alpine Linux 3.24** (aarch64, musl), running unkernel (Linux 7.x as a
  WebAssembly module with JSPI). Boot takes well under a second once the
  ~16 MiB of assets are cached by the CDN.
- **Networking** through Wisp proxies (TCP+UDP over one WebSocket):
  `wss://wisp.unkernel.dev:6680/`, `wss://wisp.unkernel.dev/`,
  `wss://wisp.mercurywork.shop/`, `wss://anura.pro/` and
  `wss://truffled.lol/wisp/` are all raced, and whichever completes the
  handshake first carries the traffic. `curl`, `wget`, `apk`, browsers in
  the guest, … all work through it.
- **Shell**: the Terminal window's console tab *is* the machine's console;
  **+** opens more shell tabs; the Tasks tab shows the boot log and SDK
  messages. `cod-help` lists the machine's commands; `poweroff` shuts the
  machine down; **Power on** boots it again.
- **Apps**: the **Apps** window in the dock lists the catalog — empty for
  now (Bun was removed; not needed). An app is scripts and packages written
  into the machine under `~/.apps/<id>` (unkernel.dev's launcher model,
  scoped to Cod): opening one runs its `run.sh` in a Terminal tab; `apps`
  and `apps install <id>` do the same at the console, `cod-help` lists
  everything. The machinery stays for whatever lands here.
- **Display**: a program that draws to `/dev/fb0` opens a Display window
  (try `paint-test` in the shell — it draws with Bun, which the image's own
  shim installs on its first call). Its keyboard and mouse go to the guest
  while it has focus; the mouse moves, clicks and wheel are mapped to evdev.
- **Sound**: ALSA (`hw:0,0`) and OSS (`/dev/dsp`) output starts on your first
  click or keypress, per browser autoplay rules.
- **Persistence**: the guest mounts the distro read-only and keeps its
  changes on a data disk saved in this browser (IndexedDB). They survive
  reloads; the machine boots back into them with Power on.

### The second machine: gex

The **gex** window in the dock boots a second machine beside the first —
not inside it. unkernel's guest runs a Linux kernel built for WebAssembly;
gex runs the *other* kind of program: ordinary Linux ELFs (arm64, x86-64,
i386; static or dynamic, musl or glibc), translated to WebAssembly as they
load. Its root is a slim Debian trixie (`@gexemu/debian`'s
`debian-slim.tar.zst`, ~21 MiB, sha256-checked): a base system with apt,
dpkg, D-Bus and the X11 clients; the runtime brings what the image lacks.
Programs' network goes out through the same Wisp proxies as the machine's.

- **Start gex** downloads the runtime (`@gexemu/runtime` — kernel, shim,
  seed, Mesa, Xwayland) and the tree, boots, and opens a shell. Installs
  persist across loads in the page's OPFS (`apt-get install …` works, with
  the network on).
- **Requirements**: a cross-origin isolated page (COOP: `same-origin` +
  COEP: `require-corp`) — gex's kernel runs in Workers sharing a
  `SharedArrayBuffer`. The CodeHS sandbox page is not isolated, so there the
  gex window says exactly what is missing; the local harness below is, and
  is where gex runs today. In an iframe the embedder must also grant the
  `cross-origin-isolated` permission policy — open the page in its own tab.
- **How it loads**: gex's kernel, filesystem store and compositor are
  Workers, and browsers only allow Workers from same-origin scripts — a
  runtime imported straight from a CDN cannot start them. So Cod first tries
  to register `gex-proxy-sw.js` (served beside the page), a service worker
  that proxies `/gex-runtime/*` to the npm CDNs: the runtime then loads from
  the page's own origin and every Worker URL is same-origin. Without the
  proxy the CDNs are imported directly and the kernel Worker's refusal is
  the page's to fix.
- **One machine per page**: the runtime allows one `System` per page for its
  life; starting gex again needs a reload.
- **Files from this device**: the gex window's Files section takes files
  picked from this computer (or dropped on the window) and copies them into
  the machine under `/root/uploads`, mode 755, with a run button for what gex
  can execute — Linux ELFs for arm64, x86-64, i386, and scripts. A Windows
  .exe is uploaded but not runnable (gex has no Wine), and says so. A whole
  folder can be mounted read-only at `/mnt/host` (the browser's folder
  picker), so the guest sees the device's files in place.
- **Isolation is the host's job, not the worker's**: tested in Chromium,
  COOP/COEP headers a service worker injects into a navigation response do
  *not* make the page isolated — only the real network response does. So a
  page whose host sets neither header cannot be talked into it; the gex
  window says which case it is (embedded frame → "open in its own tab",
  opened-from-another-site tab → use the harness or a host that sets the
  headers) instead of pretending.

## Local harness (gex, and Cod without CodeHS)

```sh
pnpm install
pnpm run build
node serve.mjs        # http://localhost:8080, COOP + COEP set
```

Then open `http://localhost:8080/test.html` **in its own tab**. It mounts
the same app the CodeHS tab gets (minus CodeHS: no spinup, no session), and
`serve.mjs` serves `gex-proxy-sw.js` from the same origin — the combination
gex needs. The unkernel machine boots there too; if it fails, the gex window
still works on its own.

## Browser requirements

- **The machine (unkernel)**: WebAssembly with JSPI (stack switching):
  Chrome/Edge 137+, Firefox 153+, Safari 27+. Where those are missing,
  Cod's boot screen says exactly what is lacking.
- **gex**: WebAssembly with memory64 — its kernel uses 64-bit memories
  (Chrome/Edge 133+, Firefox 134+; not yet in Safari as of this writing) —
  plus `SharedArrayBuffer`, a cross-origin isolated page (see above), and
  service workers for the same-origin proxy. Any browser new enough to run
  the unkernel machine (JSPI: Chrome/Edge 137+, Firefox 153+, Safari 27+)
  is new enough for gex's kernel, Safari excepted.

## Why it works when unkernel.dev is blocked

Nothing Cod needs comes from unkernel.dev's web infrastructure:

- the SDK and the kernel wasm come from npm CDNs (jsDelivr, its Fastly/Gcore
  mirrors, unpkg),
- the Alpine image comes from an npm mirror and from a copy pinned in this
  repository (`distros/alpine.erofs`, sha256-checked whatever answers),
- the gex runtime and its Debian tree come from unpkg and jsDelivr (the tree
  is too big for jsDelivr's per-file cap, so the npm registry's tarball —
  ungzipped and sliced in the page — is the last resort),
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

- `wisp` — Wisp server URLs to race (default: unkernel's two, Mercury
  Workshop's, `anura.pro`, `truffled.lol/wisp/`). gex uses the first one for
  its programs' network.
- `net` — `false` gives the guest no network device at all (and gex no
  network).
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
- `src/cod/gex.ts` — the gex engine: support checks, the same-origin proxy
  registration, the sha256-verified Debian tree (CDNs, then the registry
  tarball), `System` + OPFS/Memory filesystems + Wisp, boot, shells.
- `src/cod/App.svelte` — the UI: boot screen, Terminal windows (console and
  shells), the display window with evdev input, the gex window, the Apps
  window, the system card, the dock. `GexTerminal.svelte` is the gex pty.
- `src/cod/terminal.ts`, `AnsiText.svelte` — the ANSI terminal model and
  renderer.
- `serve.mjs`, `test.html`, `gex-proxy-sw.js` — the local harness: the
  COOP/COEP static server, the page, and the service worker that makes the
  CDN-served gex runtime same-origin.
- `distros/` — the vendored distro images (see `distros/README.md`).

`pnpm run check` (svelte-check + tsc) and `pnpm run build` (tsdown) must
pass; the boot engine is additionally verified end to end against the pinned
SDK under a JSPI-capable runtime (see the branch's test notes). The build
writes `dist/bootstrap/index.js` (the CodeHS entry), `dist/test/index.js`
(the harness entry) and their shared `dist/app-*.js` chunk; the bundle is
committed (force-added past the `dist` ignore rule) so jsDelivr can serve
it — update the pinned hash above whenever `dist/` changes.

The published npm flow (`npm i gadidae`) exists too, but this repository's
CDN is the supported way to run Cod: the bundle here is built from this
branch and pinned by commit.