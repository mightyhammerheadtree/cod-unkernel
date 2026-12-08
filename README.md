# Cod

Cod's CodeHS entry now opens a **direct Pulsar client**, not a hosted Cod/0K page. The self-contained entry bundles the UI, Pulsar client, libcurl.js and its WASM. Clicking Cod mounts those into a new tab using original Cod's `about:blank` mechanism.

## CodeHS flow

1. Load this build's `dist/bootstrap/index.js` as an ESM module in a CodeHS sandbox and press Run.
2. The entry requests a CodeHS scalinghub runtime using the signed-in browser session. If allocation fails or times out, the button still becomes available with an explanation.
3. Click Cod. No navigation to `dist/index.svg` or another hosted launcher occurs.
4. With a CodeHS runtime available, Cod transfers a shell script over the spawn websocket. The script downloads the Linux x64 Pulsar server from `abndnce/pulsar`'s latest GitHub release, starts it, and reports its Nostr tunnel code back to the client.
5. Cod connects with Pulsar, then libcurl uses the WebRTC data channels for HTTP/TLS. If starting/connecting the CodeHS tunnel fails, it tries the upstream public direct tunnel at `216.250.119.217:4393`. Settings also accepts an IP or four-character Nostr code.

Keep the CodeHS run open: it owns the client code and scalinghub connection. Container allocation requires CodeHS access, and server startup requires that container to reach GitHub. The downloaded release is mutable upstream infrastructure, not a vendored executable. Use only runtimes and networks you are authorized to use.

### Import delivery versus hosted-page blocking

Use a URL for **this branch/build's** committed `dist/bootstrap/index.js`, or publish that file to an allowed module host. Once loaded, the module needs no further Cod UI, WASM, or CDN asset requests.

The previous README's pinned import is the **old hosted version**, not this direct client. A new immutable import can be supplied after this work is committed/published. This change removes the hosted-page dependency; it does **not** make a blocked initial module URL reachable. If the school device also blocks the module download, its delivery still needs an allowed route. School-device behavior has not been verified here.

## Why this is not simply 0K in about:blank

Chromium probes confirmed that service-worker registration from the written blank tab fails with `InvalidStateError`, even when the script is an absolute same-origin URL. `document.write` may make `location.href` resemble the opener's URL without creating a normal navigated document. Changing history does not solve this. Blob and data dedicated workers work in the local probe, but cannot intercept page network requests like a service worker.

Therefore the direct path does **not** pretend to run Scramjet's service worker. It uses Pulsar/libcurl directly and a limited renderer:

- HTML in a sandboxed `srcdoc` frame, without `allow-same-origin`.
- Prefetch/inlining of up to 36 static images, stylesheets, icons and classic scripts (up to 3 MB each).
- A fetch/XHR bridge, ordinary link navigation, URL-encoded forms and basic back/forward.
- Text and image responses can also be displayed directly.

**This is not full Scramjet compatibility.** Module graphs, CSS imports/relative resources, dynamic DOM resource loads, srcset, workers, WebSockets, script-driven location navigation, multipart uploads, full XHR semantics, streaming and cancellation are not implemented. Some unhandled resource URLs still go directly to the browser/network and may be blocked. Do not treat this as a complete or leak-free proxy. Complex websites may fail. The frame's opaque origin keeps remote scripts away from the CodeHS runtime, but this is not a hardened security product.

The full, self-contained hosted 0K implementation is retained under `dist/0k/`, with the earlier Cod launcher at `dist/index.svg` (or `dist/index.html` on ordinary static hosts). That optional path still uses Scramjet and requires a real HTTP(S) origin and service-worker scope. See `zero-k/VENDOR.md` for upstream attribution.

## Develop and test

```sh
corepack pnpm install
corepack pnpm run check
corepack pnpm run build
node serve.mjs                   # http://localhost:8080/
```

The local `test.html` entry uses the real button and popup, but **mocks transport with native fetch**; it does not allocate a CodeHS runtime or prove Pulsar connectivity. Hosted 0K remains available at `/dist/index.svg`.

An automated browser regression test uses fixture responses:

```sh
CHROMIUM_PATH=/path/to/chromium corepack pnpm run test:direct
```

It verifies the blank-tab UI, opaque sandbox, HTML/CSS/classic JS, bridge fetch, POST forms, back and link navigation. `playwright-core` does not download a browser; supply an installed Chromium executable.

Build output in `dist/` is committed for static/module delivery. The build retains the separate 0K assets and generates the direct bootstrap with embedded libcurl WASM.

## Verification boundary

- Type/Svelte checks and the full build pass.
- The direct-button browser regression passes with **mocked transport**.
- Actual signed-in CodeHS allocation, binary startup there, and school-device access have **not** been verified in this environment.
- Public Pulsar end-to-end browsing remains unverified: the sandbox's WebRTC/UDP probe stayed at ICE `checking`. Mocked rendering tests do not establish a working public tunnel.

No SharedArrayBuffer, Wisp, Linux-in-WASM, gex, or app catalog is required.
