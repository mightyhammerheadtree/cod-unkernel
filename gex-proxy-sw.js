// gex-proxy-sw.js — serves @gexemu/runtime same-origin.
//
// gex's kernel, filesystem store and window compositor are Workers whose
// script URLs resolve beside the runtime's modules, and browsers only allow
// Workers from same-origin scripts: a runtime imported straight from a CDN
// cannot start them. This service worker proxies /gex-runtime/* to the npm
// CDNs (jsDelivr, then unpkg), so the page can import the runtime from its
// own origin — every module, Worker and wasm URL becomes same-origin, and
// the COEP/COOP-isolated page can run the whole machine.
//
// Everything outside /gex-runtime/ passes through untouched. Served by
// serve.mjs from the repo root; registered by src/cod/gex.ts (startProxy).

const PREFIX = '/gex-runtime/';
const VERSION = '1.0.0';
const MIRRORS = [
  `https://cdn.jsdelivr.net/npm/@gexemu/runtime@${VERSION}/`,
  `https://unpkg.com/@gexemu/runtime@${VERSION}/`,
];

const TYPES = {
  '.mjs': 'text/javascript',
  '.js': 'text/javascript',
  '.wasm': 'application/wasm',
  '.xkm': 'application/octet-stream',
  '.json': 'application/json',
  '.html': 'text/html',
};

const typeOf = (name) =>
  TYPES[name.slice(name.lastIndexOf('.'))] ?? 'application/octet-stream';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  // Take control of pages that already loaded, so a first visit works
  // without a reload (gex.ts waits for this).
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' && request.method !== 'HEAD') return;
  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(PREFIX)) return;
  const name = decodeURIComponent(url.pathname.slice(PREFIX.length));
  // Only package files: no traversal, no absolute URLs, no queries beyond
  // the cache-busters the runtime may add.
  if (!name || name.startsWith('/') || name.split('/').includes('..')) return;
  event.respondWith(proxy(name, url.search, request, event));
});

async function proxy(name, search, request, event) {
  const method = request.method;
  const problems = [];
  for (const mirror of MIRRORS) {
    try {
      const response = await fetch(mirror + name + search, {
        method,
        mode: 'cors',
        credentials: 'omit',
      });
      if (response.status === 404) {
        problems.push(`not in the package`);
        continue;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const headers = new Headers();
      headers.set(
        'Content-Type',
        response.headers.get('content-type') || typeOf(name),
      );
      headers.set(
        'Cache-Control',
        response.headers.get('cache-control') || 'public, max-age=604800',
      );
      const etag = response.headers.get('etag');
      if (etag) headers.set('ETag', etag);
      return new Response(method === 'HEAD' ? null : response.body, {
        status: 200,
        headers,
      });
    } catch (error) {
      problems.push(error instanceof Error ? error.message : String(error));
    }
  }
  // No CDN served it: let the request fall through to the origin, where a
  // host that serves the package itself may still answer (gex's own
  // deployment model). A 404 from there is the honest final answer.
  try {
    return await fetch(request);
  } catch {
    return new Response(
      `gex proxy: no CDN served ${name} (${problems.join('; ')})`,
      { status: 502, headers: { 'Content-Type': 'text/plain' } },
    );
  }
}