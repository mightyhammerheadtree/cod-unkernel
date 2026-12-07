# Cod

Cod boots a web browser in a tab. It is a static page that starts
[0K](https://github.com/abndnce/0k), a real web proxy, with a boot screen
instead of a Linux kernel. No server of ours, no container, no WebAssembly
Linux, no SharedArrayBuffer, no Wisp.

The premise is the same as before: a `file://` page cannot install a service
worker or behave like a normal web app, but a hosted page can. Cod is that
hosted page — served from this repository through jsDelivr — and 0K is the
browser that runs inside it.

## How to use Cod

Cod is one ESM module, served from this repository through jsDelivr (the
`dist/` bundle is committed for exactly this):

```js
await import(
  'https://cdn.jsdelivr.net/gh/mightyhammerheadtree/cod-unkernel@a1969d07cfe81d76e53a768ffc8653fea66721e4/dist/bootstrap/index.js'
)
```

1. Go to https://codehs.com/explore/sandbox
2. Replace the code with the import above
3. Press Run
4. Press Cod

A new tab opens on the hosted Cod SVG launcher. Cod shows its boot screen,
starts 0K, and then 0K is the browser: enter a URL in the bar at the bottom, use
Settings for the tunnel and local sites, and browse.

To pin a different build, swap the commit hash for any commit on this
repository (`dist/` is committed, so
`https://cdn.jsdelivr.net/gh/mightyhammerheadtree/cod-unkernel@<commit>/dist/bootstrap/index.js`
works). The entry is `dist/bootstrap/index.js`; it opens
`dist/index.svg` next to it. SVG is the launcher because jsDelivr serves
GitHub `.html` files as `text/plain`; an SVG document is the same trick
0K's own jsDelivr launcher uses.

## What is actually running

0K is not a serverless way around the same-origin policy. Its pieces are:

- **Scramjet** rewrites and sandboxes pages inside the browser, with a
  service worker intercepting requests under the page's own path.
- **libcurl.js** gives the proxy HTTPS/TLS, HTTP/2 and WebSockets inside
  WebAssembly. TLS ends in the browser, not on the tunnel server.
- **Pulsar** is the transport: WebRTC data channels to a tunnel server.
  It is not Wisp. A direct tunnel is an IP address (default
  `216.250.119.217`, Abundance's public server); a four-character code uses
  Nostr discovery. Set it under **Settings → Pulsar tunnel**.
- **Local sites**: a `.0k` host is served from the browser's Cache API, so
  it works with no network at all. GitHub Pages hosts can be rerouted to a
  CDN in Settings.

0K does not use Wisp or Ultraviolet. It *does* use Scramjet for rewriting;
the transport under it is Pulsar, not Scramjet's usual Wisp-based setup.

### The tunnel is the one external dependency

Browsing arbitrary websites needs a reachable Pulsar tunnel. The public
default is community infrastructure, not a service this repository
operates. You can run your own:

```sh
npx @abndnce/pulsar-server
```

Then put its address in Settings. If you open a tunnel to the public
internet, take the same precautions you would for any proxy or Tor exit.

## Why a hosted page at all?

A `file://` document has an opaque origin: it cannot register a service
worker, and much of the web platform treats it as untrusted. Cod's page is
served over HTTPS from jsDelivr. 0K and its service worker live under the
same path (`dist/0k/`), so the worker controls the browser frame and its
rewritten pages. The launcher is an SVG because jsDelivr serves `.html`
as `text/plain`; this is the same deployment model as 0K's own
`cdn.jsdelivr.net` launcher — just packaged as Cod booting 0K.

There are deliberately **no COOP/COEP headers**, no SharedArrayBuffer
requirement, and no cross-origin-isolation dance. A normal static server is
enough.

## Local development

```sh
corepack pnpm install
corepack pnpm run build
node serve.mjs            # http://localhost:8080/
```

`serve.mjs` is a plain static server. Open `http://localhost:8080/` in its
own tab; it redirects to `/dist/index.svg`, which is the real app. A plain
HTML version is also built at `/dist/index.html` for normal static hosts.

The pieces of `pnpm run build`:

- `tsdown` builds `dist/index.js` (the boot page), `dist/bootstrap/index.js`
  (the CodeHS launcher), and `dist/test/index.js` (the local redirect).
- `node scripts/build-0k.mjs` installs the vendored 0K workspace if needed
  and builds it into `dist/0k/` with its assets colocated: Scramjet, the
  Scramjet controller, libcurl.wasm, and `sw.js`.
- `node scripts/finalize-dist.mjs` copies the static Cod page to
  `dist/index.html` and wraps it in `dist/index.svg` for jsDelivr.

`pnpm run check` (svelte-check + tsc) and `pnpm run build` must pass.

## Repository layout

- `src/bootstrap/index.ts` — the CodeHS entry. It opens the hosted Cod page
  next to the bundle; this is the website-instead-of-a-file step.
- `src/cod/` — the Cod boot screen and its page. It frames `./0k/index.svg`
  and shows 0K's real boot progress over `postMessage`.
- `zero-k/` — vendored 0K source (see `zero-k/VENDOR.md` for the pinned
  commit and local changes), including its service worker and Pulsar
  transport.
- `serve.mjs`, `test.html`, `src/test/index.ts` — local harness.
- `dist/` — committed build output, so jsDelivr can serve it. It contains
  the Cod page and the complete 0K instance.
- `ARCHITECTURE.md` — the study behind the reframe and the plan for a
  smaller, Cod-native proxy.

## Browser requirements

A modern browser with service workers, WebAssembly, and WebRTC. There is no
JSPI requirement and no shared-memory requirement. 0K's UI is tuned for
Chromium; it will warn once in other browsers.

## Status and limits

- The 0K pipeline is verified end to end with local `.0k` sites: Cod boots,
  0K reports ready, its service worker is active, and Scramjet renders a
  proxied page with the network disabled.
- The public Pulsar server cannot be reached from this development
  sandbox: WebRTC stays at `iceConnectionState: "checking"` because outbound
  UDP is blocked here. That is an environment limit, not a Cod setting. In a
  normal browser network, 0K's direct tunnel connects; if it does not, the
  URL bar returns a 502 explaining that the tunnel is disconnected.
- GitHub Pages rerouting and the public tunnel depend on external services.

The previous Linux/unkernel implementation is in git history. It was
removed because it depended on SharedArrayBuffer and Wisp, neither of which
is needed for a browser-based proxy.
