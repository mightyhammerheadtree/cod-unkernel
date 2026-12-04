// serve.mjs — the local server for testing Cod (and gex) in a browser.
//
//   node serve.mjs [port]        (default 8080, or $PORT)
//   then open  http://localhost:8080/test.html
//
// It serves the repo root with the two headers gex needs —
// Cross-Origin-Opener-Policy: same-origin and
// Cross-Origin-Embedder-Policy: require-corp — so the page is cross-origin
// isolated and the SharedArrayBuffer Workers gex's kernel runs in are
// allowed. gex-proxy-sw.js must be served from here too: it is the
// same-origin home the page imports @gexemu/runtime through.
//
// Opening the page in its own tab is the reliable way to see it work. In an
// iframe, the embedder must also grant the cross-origin-isolated permission
// policy, or the page is not isolated and gex says so.
//
// Build first (pnpm run build): the page loads dist/test.js.

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.argv[2] ?? process.env.PORT ?? 8080);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.erofs': 'application/octet-stream',
  '.zst': 'application/zstd',
  '.map': 'application/json',
};

const send = (res, status, type, body, extra = {}) => {
  res.writeHead(status, {
    'Content-Type': type,
    'Content-Length': Buffer.byteLength(body),
    // Isolation: without these two the page has no SharedArrayBuffer.
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Embedder-Policy': 'require-corp',
    'Cache-Control': 'no-cache',
    ...extra,
  });
  res.end(body);
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/') pathname = '/test.html';
    const file = join(root, normalize(pathname));
    if (file !== root && !file.startsWith(root)) {
      send(res, 403, 'text/plain', 'forbidden\n');
      return;
    }
    let info = await stat(file).catch(() => null);
    if (info?.isDirectory()) {
      send(res, 404, 'text/plain', 'not found\n');
      return;
    }
    if (!info) {
      send(res, 404, 'text/plain', `not found: ${pathname}\n`);
      return;
    }
    const body = await readFile(file);
    send(
      res,
      200,
      TYPES[extname(file)] ?? 'application/octet-stream',
      body,
    );
  } catch (error) {
    send(res, 500, 'text/plain', `server error: ${error}\n`);
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(
    `Cod test server on http://localhost:${port}/test.html ` +
      `(COOP: same-origin, COEP: require-corp)`,
  );
});