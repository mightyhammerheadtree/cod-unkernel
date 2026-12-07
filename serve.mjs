// serve.mjs — the local server for testing Cod (and its 0K instance).
//
//   node serve.mjs [port]        (default 8080, or $PORT)
//   then open  http://localhost:8080/            (redirects to /dist/)
//
// Build first (pnpm run build). The real app is /dist/index.html: 0K must be
// served from the same origin and path as its service worker, so the page
// cannot be a file:// document. This server is deliberately plain HTTP with
// no COOP/COEP headers — 0K does not need cross-origin isolation.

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
  '.map': 'application/json',
};

const send = (res, status, type, body) => {
  res.writeHead(status, {
    'Content-Type': type,
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-cache',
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
      if (!pathname.endsWith('/')) {
        res.writeHead(301, { Location: `${pathname}/` });
        res.end();
        return;
      }
      const index = join(file, 'index.html');
      info = await stat(index).catch(() => null);
      if (info?.isFile()) {
        send(res, 200, TYPES['.html'], await readFile(index));
        return;
      }
      send(res, 404, 'text/plain', 'not found\n');
      return;
    }
    if (!info) {
      send(res, 404, 'text/plain', `not found: ${pathname}\n`);
      return;
    }
    send(
      res,
      200,
      TYPES[extname(file)] ?? 'application/octet-stream',
      await readFile(file),
    );
  } catch (error) {
    send(res, 500, 'text/plain', `server error: ${error}\n`);
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Cod test server on http://localhost:${port}/`);
});
