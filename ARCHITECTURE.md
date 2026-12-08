# Cod architecture study: from a Linux tab to a bootable web proxy

> **Direct-button implementation update:** The CodeHS bootstrap now mounts a
> bundled Pulsar/libcurl client into a written blank tab and restores the
> scalinghub spawn/transfer mechanism. Chromium probes reject service-worker
> registration there (`InvalidStateError`), including absolute same-origin
> scripts and history changes. Dedicated blob/data workers working does not
> change that restriction. The direct path therefore uses a limited srcdoc
> renderer, not Scramjet. Full hosted 0K is retained separately. See README
> for compatibility gaps and the mocked-versus-live verification boundary.
> The hosted-page premise below describes the earlier 0K architecture, not
> a requirement of the new direct entry.

This is the study behind the reframe: what 0K actually does, what the
surrounding proxy projects do, which constraints are real, and what a
Cod-native proxy should look like. It is intentionally not an
implementation of the next proxy — it is the plan to review before one is
built.

## 1. What we are keeping, and what we are dropping

**Keep:** Cod is a launcher that turns the CodeHS sandbox into a working
tool by opening a hosted web page. A `file://` document has an opaque
origin, cannot install a service worker, and is treated as untrusted by
much of the web platform. A normal HTTPS page has a real origin, storage,
service workers, WebAssembly, and WebRTC. Cod supplies that page.

**Drop:**

- unkernel/Linux. It answered a different question (run a kernel in a tab)
  and made SharedArrayBuffer, JSPI, COOP/COEP, and a Wisp network part of
  the critical path.
- Wisp as a requirement. Wisp is a good protocol, but a public Wisp server
  is another external dependency, and WebSocket transport is exactly what
  many restrictive networks filter.
- Ultraviolet. Its own README says it is unsupported and superseded by
  Scramjet.
- The idea that a service worker is a network bypass. A service worker can
  intercept requests; it cannot make a remote server return data it would
  not return to the browser.

## 2. Projects studied

### 0K (`abndnce/0k`) and its built distribution (`abndnce/b0k`)

0K is a Svelte app distributed as a single static HTML/SVG file plus
`sw.js`. Its `index.svg` launcher works from
`cdn.jsdelivr.net/gh/abndnce/b0k@main/jsdelivr/index.svg` because the page
and worker share an origin and path; the worker's scope is that directory.

Its proxy is three layers, not one:

1. **Scramjet** (`@mercuryworkshop/scramjet` and
   `@mercuryworkshop/scramjet-controller`) rewrites pages and runs their
   frames under a service-worker prefix. 0K does use Scramjet. What it
   does not use is Ultraviolet or Wisp.
2. **libcurl.js** performs HTTP(S), HTTP/2 and WebSocket work inside
   WebAssembly. TLS terminates in the browser, so the tunnel sees TCP, not
   page contents.
3. **Pulsar** supplies that TCP. `@abndnce/pulsar-client` creates WebRTC
   data channels and exposes them to libcurl.js as a WebSocket-compatible
   transport. Direct mode crafts a WebRTC-Direct SDP for an IP/port
   (4393 by default); Nostr mode discovers a tunnel by a four-character
   code. Abundance runs the default public tunnel at `216.250.119.217`.

0K also has local `.0k` sites (Cache API), GitHub Pages rerouting, and a
settings UI. The engine has no SharedArrayBuffer requirement and the page
needs no COOP/COEP headers.

The lesson: **0K is an excellent bootable shell and a proven integration of
engine + transport, but it is not a self-contained internet connection.**
The tunnel is real infrastructure.

### Pulsar (`abndnce/pulsar`)

Pulsar's whole protocol is "open ordered data channels named
`socket/<host>:<port>` and send raw TCP". Direct mode is WebRTC-Direct
with fixed ICE/DTLS parameters, so there is no signaling server. The
server demultiplexes STUN/DTLS/SCTP over one UDP port and blindly accepts
client fingerprints; authenticity is deferred to the tunnel's own layer.
Servers run with `npx @abndnce/pulsar-server`, and there is also a browser
relay and Nostr signaling mode.

Why it matters: it moves the transport off WebSockets and onto WebRTC
DataChannels, which can be useful on networks that treat WebSocket proxy
traffic specially. It is still a server, and the server is still an exit
node.

### Scramjet (`MercuryWorkshop/scramjet`)

Scramjet is the current interception/rewriting engine and the successor to
Ultraviolet. It sandboxes arbitrary content, rewrites HTML/CSS/JS, and
exposes a controller/service-worker pair. Its transport is pluggable. The
project is a large Rust/Wasm rewriter plus a TypeScript runtime; it is the
part that makes real sites (Google, YouTube, etc.) work rather than just a
toy page.

### Ultraviolet (`titaniumnetwork-dev/Ultraviolet`)

Ultraviolet is the older service-worker rewriter. It parses and rewrites
HTML, CSS and JS in the browser and uses bare-mux for transport. It is
explicitly unsupported now. It remains useful reading for understanding
the service-worker/bare-client split, but it should not be the base of a
new tool.

### bare-mux and proxy-transports

`bare-mux` is the old SharedWorker-based transport manager; its README
marks it deprecated in favor of `@mercuryworkshop/proxy-transports`.
The new interface is small and useful:

- `init()` / `ready`
- `request(remote, method, body, headers, signal)` returning a
  transferable response
- `connect(url, protocols, requestHeaders, onopen, onmessage, onclose,
  onerror)` for WebSockets

That interface is the right seam for Cod. It lets the UI and engine stay
stable while transports change: Pulsar, a libcurl transport, a plain
fetch transport, or something new.

### Wisp and libcurl.js

Wisp multiplexes TCP and UDP over one WebSocket. libcurl.js can use it,
or any custom transport, and explicitly works in workers without special
headers. Wisp is not bad technology; it is just not a requirement. If a
user already runs a Wisp endpoint, a Wisp transport can be added behind
`ProxyTransport`.

### epoxy-tls / epoxy-transport

Epoxy is a Rust TLS client compiled to Wasm, paired with a transport that
uses Wisp. It is another engine/transport combination with end-to-end
encryption. It confirms the pattern: engine in the browser, TLS in the
browser, a socket transport underneath.

## 3. Hard constraints (what a web page cannot do)

1. **A service worker is not an exit node.** It can serve from cache and
   intercept requests in its scope. A cross-origin `fetch` still needs
   CORS; `no-cors` yields an opaque response that cannot be read.
2. **Rewriting needs an engine.** A "basic proxy" that only injects a
   `<base>` tag breaks on modern JS, module imports, workers, CSP, cookies,
   WebSockets, and service workers. Scramjet exists because this is hard.
3. **WebSockets from a page still originate from the page's network.**
   A hosted page does not grant raw TCP/UDP. A transport must reach a
   server that can open those sockets.
4. **WebRTC is not magic either.** Pulsar needs a reachable UDP endpoint
   and a server willing to be the exit. NAT traversal may need STUN/TURN
   in other deployments; Pulsar Direct uses a fixed public IP and port.
5. **HTTPS semantics matter.** Terminating TLS in the browser (libcurl.js)
   keeps the exit from reading page contents, but the exit still sees
   destinations and traffic volume. Running a public exit is a real
   operational and abuse-handling commitment.
6. **The hosted origin is part of the design.** The page, service worker,
   and rewritten frames must share an origin/scope. That is why Cod
   opens `dist/index.svg` from the same jsDelivr path instead of trying
   to register a worker from `about:blank` or `file://`. The SVG wrapper
   matters: jsDelivr serves GitHub `.html` as `text/plain`, so an HTML
   launcher would show its source.

## 4. Proposed Cod-native architecture

Keep Cod's boot UX and static distribution, but make the proxy a small
set of explicit layers rather than a black box.

```
┌──────────────────────────────────────────────────────────┐
│ Cod shell (static page, boot, settings, tunnel status)   │
├──────────────────────────────────────────────────────────┤
│ Engine: Scramjet controller + service worker             │
│   rewriting / sandbox / cookies / frames / WebSockets    │
├──────────────────────────────────────────────────────────┤
│ Transport interface (proxy-transports shape)             │
│   request() for HTTP, connect() for WebSockets           │
├───────────────┬──────────────────┬───────────────────────┤
│ Pulsar WebRTC │ libcurl transport│ plain fetch/CORS      │
│ (default)     │ (optional Wisp)  │ (cooperative origins) │
└───────────────┴──────────────────┴───────────────────────┘
```

### Shell

- `index.svg` on this repo's CDN, commit-pinned, exactly as now. Plain
  HTML is also emitted for ordinary static hosts.
- A service worker for the app shell so Cod itself can load offline and
  behave like an installed app, separate from the proxy engine's worker.
- No COOP/COEP, no SAB, no JSPI.
- Boot screen reports real stages: engine files loaded, worker active,
  transport configured, tunnel connected/failed, first page ready.

### Engine

- Phase 1: keep Scramjet (0K already proves the integration).
- Phase 2: only if needed, evaluate a smaller engine for a restricted
  site set. Do not write a general HTML/JS rewriter from scratch unless
  the goal is research rather than reliability.
- Keep the engine in its own same-origin directory, with its own worker
  scope, so Cod's shell can be updated independently.

### Transport

- Use `ProxyTransport` as the contract.
- **Pulsar** is the default because it needs no Wisp and works from a
  static page.
- **libcurl.js** stays the TLS/HTTP engine; it can run over Pulsar or any
  other socket transport.
- **Plain fetch/CORS** is a legitimate fallback for origins that opt in
  (local sites, GitHub/CDN rerouting, APIs with permissive CORS).
- **Wisp** is an optional transport for users who already have an
  endpoint, not a default and not a requirement.

### Tunnel UX

- Show the configured tunnel (IP/code), connection state, and last error
  in Cod's own settings, not only inside 0K.
- Support multiple saved tunnels and try them in order.
- Make the public default explicit and replaceable. Never silently send
  traffic through an exit the user did not see.
- Provide a "local only" mode that disables remote transport and keeps
  `.0k` sites and cached pages usable.

### Distribution and updates

- Commit `dist/` as now; pin the import by commit.
- Keep engine assets colocated so the instance does not fail when a
  third-party CDN is blocked. The 0K build now does this.
- Record the vendored 0K commit (`zero-k/VENDOR.md`) and update it
  deliberately.

## 5. Phased plan

1. **Phase 0 (done): 0K as the Cod payload.** Cod boots a self-contained
   0K instance with real progress reporting; no unkernel, Wisp or SAB.
2. **Phase 1: Cod-owned settings and transport status.** Wrap the tunnel
   configuration in Cod's UI, add saved tunnel profiles and an honest
   offline/local-only mode.
3. **Phase 2: Transport abstraction.** Move 0K's `ZeroKTransport` behind a
   Cod transport registry. Add a plain-fetch transport and an optional
   libcurl/Wisp transport without changing the engine.
4. **Phase 3: A smaller Cod browser UI.** Keep Scramjet, replace 0K's
   controls/home with Cod's own UI (tabs, address bar, history,
   downloads), while retaining compatibility with 0K's `.0k` sites.
5. **Phase 4: Optional server kit.** Document a one-command Pulsar tunnel
   for people who want their own exit, with abuse and privacy guidance.

## 6. What success looks like

- Cod loads and shows a usable browser without any network beyond the
  static assets.
- Local `.0k` sites and cached pages work with transport disabled.
- A reachable Pulsar tunnel loads ordinary HTTPS sites and WebSockets.
- Tunnel state and failures are visible before the user types a URL.
- No SAB, COOP/COEP, JSPI, unkernel, or mandatory Wisp anywhere in the
  dependency graph.
