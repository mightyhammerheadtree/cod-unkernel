// Copy the static Cod page next to the bundles tsdown just wrote.
import { copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
await mkdir(dist, { recursive: true });
await copyFile(new URL('../src/cod/index.html', import.meta.url), new URL('index.html', `file://${dist}/`));
