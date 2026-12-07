// Build the vendored 0K instance into dist/0k. The browser page at
// dist/index.html frames dist/0k/index.html; both are served from this
// repository's CDN, so 0K's service worker is same-origin with its page.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../zero-k/', import.meta.url));
const run = (args) => {
  const result = spawnSync('corepack', ['pnpm', ...args], {
    cwd: dir,
    stdio: 'inherit',
    env: {
      ...process.env,
      ZERO_K_CDN: 'local',
      ZERO_K_DEFAULT_GITHUB_BEHAVIOR: 'jsdelivr',
      ZERO_K_INDEX_FORMAT: 'html',
    },
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

// Fast when the lockfile is already satisfied, and keeps the vendored
// workspace honest when it is not.
run(['install', '--frozen-lockfile']);
run(['run', 'build']);
