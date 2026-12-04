// gex in Cod: a second machine in the tab.
//
// unkernel's machine is a Linux kernel compiled to WebAssembly, with a
// userspace built for it. gex (HeyPuter/gex, and MercuryWorkshop's gex-warp
// fork) is the other way round: a Linux kernel ABI in Rust, compiled to
// WebAssembly, that runs *unmodified* Linux programs — AArch64, x86-64 and
// i386 ELFs, static or dynamic, musl or glibc — by translating their machine
// code to WebAssembly as they load. It runs in the page (its kernel is a
// module beside each process's Worker), not inside the guest: the guest's
// kernel is Linux, and gex's programs need gex's kernel ABI, so the two
// machines live side by side in the tab, each with its own window.
//
// The pieces, all fetched at runtime like the unkernel SDK (no bundling, no
// server — the package and the image are on npm CDNs, which send CORS):
//
// - @gexemu/runtime: the System (the page's one gex machine), the
//   filesystems (Memory, and OPFS which keeps what programs change across
//   loads), and the Wisp network (the same protocol Cod's machine uses, so
//   gex programs reach the internet through the same proxies).
// - @gexemu/debian: debian-slim.tar.zst, a slim Debian trixie root
//   (base system, apt, dpkg, D-Bus, X11 clients; arch musl-linux-wasm32 and
//   arm64 — the runtime translates the arm64), laid at /.
// - The page must be cross-origin isolated (COOP: same-origin + COEP:
//   require-corp) for the multi-process kernel's SharedArrayBuffer; without
//   it, boot says so instead of failing obscurely.
//
// One page runs one System, for the page's life (the runtime enforces it):
// shutting gex down ends it until the tab reloads.
//
// The Workers, though, are same-origin only: the kernel, the filesystem
// store and the window compositor are Workers whose script URLs resolve
// beside the runtime's modules. Loaded straight from a CDN they would be
// cross-origin and the browser would refuse them. So this module first tries
// to register gex-proxy-sw.js (served beside the page — see serve.mjs and
// test.html in this repo), a service worker that proxies /gex-runtime/* to
// the npm CDNs: the runtime then loads from the page's own origin, every
// Worker URL is same-origin, and everything else (CORS on the CDNs, the
// blob-rebundling the runtime does for its process Workers) falls into place.
// Where no proxy can register, the CDNs are imported directly and the
// kernel Worker's refusal is the page's problem to fix.

import {
  DEFAULT_WISP_SERVERS,
  fetchStream,
  formatMiB,
  sha256Hex,
} from './unkernel';

export const GEX_RUNTIME_VERSION = '1.0.0';
export const GEX_DEBIAN_VERSION = '1.0.0';
/** debian-slim.tar.zst of @gexemu/debian@1.0.0 (sha256, checked when
 *  crypto.subtle is available). */
export const GEX_DEBIAN_SHA256 =
  '202fb172e0ec9ecb3b3f1988ab7bf707de8abdf7e45bbf9ea44f24abc3fe4540';

/** Where the gex packages come from, in order (npm CDNs: CORS, no Range
 *  needed, the whole package served). The service-worker proxy tries them in
 *  this order too. */
export const GEX_MIRRORS: ReadonlyArray<{ name: string; base: string }> = [
  { name: 'jsDelivr', base: 'https://cdn.jsdelivr.net' },
  { name: 'unpkg', base: 'https://unpkg.com' },
];

/** The same-origin path the proxy service worker answers for (see
 *  gex-proxy-sw.js). */
export const GEX_PROXY_PATH = '/gex-runtime/';
/** The proxy's script, served beside the page (repo root; serve.mjs). */
export const GEX_PROXY_SW = './gex-proxy-sw.js';

const runtimeBase = (mirror: { base: string }): string =>
  `${mirror.base}/@gexemu/runtime@${GEX_RUNTIME_VERSION}/`;

const debianBase = (mirror: { base: string }): string =>
  `${mirror.base}/@gexemu/debian@${GEX_DEBIAN_VERSION}/`;

/** The tree's name as the OPFS store knows it (a new tree needs a new name;
 *  the tars must be the same at every load, which the pin guarantees). */
export const GEX_TREE_STORE = `debian-slim-${GEX_DEBIAN_VERSION}`;

// ---------------------------------------------------------------------------
// The runtime's shapes (the package is loaded from a CDN, so its .d.mts are
// not; these are the parts Cod uses, as in unkernel.ts's SdkLike).
// ---------------------------------------------------------------------------

export interface GexPty {
  write(data: string | Uint8Array): void;
  resize(cols: number, rows: number): void;
  addEventListener(type: 'data', listener: (event: Event) => void): void;
  removeEventListener(type: 'data', listener: (event: Event) => void): void;
}

export interface GexProcess {
  readonly exited: Promise<{ code: number; signal: string | null }>;
  readonly pty: GexPty | null;
  readonly stdout: ReadableStream<Uint8Array> | null;
  readonly stderr: ReadableStream<Uint8Array> | null;
  kill(signal?: string | number): void;
}

export interface GexRunResult {
  code: number;
  signal: string | null;
  stdout: string;
  stderr: string;
}

export interface GexDescribe {
  phase: string;
  arch: string | null;
  processes: { pid: number | null; argv: string[] }[];
  threads: number;
  memory: { kernel: number };
}

interface GexSystemLike {
  boot(): Promise<void>;
  spawn(
    argv: readonly string[],
    options?: Record<string, unknown>,
  ): GexProcess;
  run(
    argv: readonly string[],
    options?: Record<string, unknown>,
  ): Promise<GexRunResult>;
  network: unknown;
  describe(): GexDescribe;
  sync(): Promise<void>;
  shutdown(): Promise<void>;
}

interface GexSystemCtor {
  new (options?: Record<string, unknown>): GexSystemLike;
}

interface GexFilesystemLike {
  addTar(src: Uint8Array | string | URL): Promise<unknown>;
  addFiles(
    files: Record<string, string | Uint8Array>,
    options?: { mode?: number },
  ): Promise<unknown>;
  writeFile(
    path: string,
    data: string | Uint8Array,
    options?: { mode?: number; append?: boolean; exclusive?: boolean },
  ): Promise<void>;
  mkdir(
    path: string,
    options?: { recursive?: boolean; mode?: number },
  ): Promise<void>;
  mount(path: string, provider: unknown): Promise<unknown>;
}

interface GexModules {
  System: GexSystemCtor;
  MemoryFilesystem: new (
    sys: GexSystemLike,
    options?: Record<string, unknown>,
  ) => GexFilesystemLike;
  OPFSFilesystem?: new (
    sys: GexSystemLike,
    options?: Record<string, unknown>,
  ) => GexFilesystemLike;
  Wisp: new (url: string) => unknown;
  from: string;
}

// ---------------------------------------------------------------------------
// Errors, support, loading.
// ---------------------------------------------------------------------------

export class CodGexError extends Error {
  readonly problems: string[];
  readonly hint?: string;
  constructor(
    message: string,
    problems: string[] = [],
    hint?: string,
  ) {
    super(message);
    this.name = 'CodGexError';
    this.problems = problems;
    this.hint = hint;
  }
}

export interface GexSupport {
  /** COOP same-origin + COEP require-corp: the SharedArrayBuffer the
   *  multi-process kernel needs. */
  isolated: boolean;
  sharedMemory: boolean;
  /** The filesystem store that keeps changes across loads. */
  opfs: boolean;
  /** Mesa draws through WebGPU (the guest's OpenGL); false means no GUI
   *  programs, terminals and CLI programs are unaffected. */
  webgpu: boolean;
}

export function checkGexSupport(): GexSupport {
  const nav = globalThis.navigator as Navigator & {
    gpu?: unknown;
    device?: unknown;
  };
  return {
    isolated:
      globalThis.crossOriginIsolated === true ||
      typeof SharedArrayBuffer === 'function',
    sharedMemory: typeof SharedArrayBuffer === 'function',
    opfs: Boolean(nav.storage?.getDirectory),
    webgpu: Boolean(nav.gpu),
  };
}

/** What stands between the page and isolation, in the page's own words.
 *  A service worker cannot help here: tested in Chromium, COOP/COEP headers
 *  a worker injects into a navigation response do not make the document
 *  isolated — only the real network response does. */
export type GexBlocker = 'iframe' | 'about-blank' | 'host';

export function gexBlocker(): GexBlocker {
  const href = globalThis.location?.href ?? '';
  if (globalThis.top !== globalThis.self) return 'iframe';
  if (href.startsWith('about:')) return 'about-blank';
  return 'host';
}

const ISOLATION_HINT_BY_BLOCKER: Record<GexBlocker, string> = {
  iframe:
    'This page is embedded in a frame the host did not mark as cross-origin isolated. Open the page in its own tab (the button below) — a top-level tab from this host is isolated and gex runs there.',
  'about-blank':
    'This tab was opened from another site (a window.open of about:blank), so the browser judges it by the opening page\'s policies — and that page does not set the two headers gex needs. No script, service worker or link can change that: isolation comes from the host\'s response headers. Run Cod from a host that sets them — this repo\'s `node serve.mjs` does, and its test.html mounts Cod with the gex window — or from your own static host with Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp.',
  host:
    'Serve the page with Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp — this repo\'s `node serve.mjs` does both, and its test.html mounts Cod with the gex window — or from any host that can set them.',
};

/** Try to bring the same-origin proxy up: register gex-proxy-sw.js beside
 *  the page and wait until the page is controlled by it. Resolves with the
 *  proxy's base URL, or null where no proxy can run (not this repo's server,
 *  a page without service workers, ...). */
async function startProxy(
  onLog?: (text: string) => void,
): Promise<string | null> {
  if (typeof navigator === 'undefined' || !navigator.serviceWorker) return null;
  const href = globalThis.location?.href;
  if (!href || !/^https?:/.test(href)) return null;
  try {
    const swUrl = new URL(GEX_PROXY_SW, href).href;
    const registration = await navigator.serviceWorker.register(swUrl);
    const worker =
      registration.installing ?? registration.waiting ?? registration.active;
    if (worker && worker.state !== 'activated') {
      await new Promise<void>((resolve) => {
        const done = () => {
          worker.removeEventListener('statechange', done);
          resolve();
        };
        worker.addEventListener('statechange', done);
        setTimeout(done, 5000);
      });
    }
    await navigator.serviceWorker.ready;
    // The worker claims its clients on activate; wait to be controlled so
    // the runtime's first request already goes through it.
    if (!navigator.serviceWorker.controller) {
      await new Promise<void>((resolve) => {
        const done = () => {
          navigator.serviceWorker.removeEventListener(
            'controllerchange',
            done,
          );
          resolve();
        };
        navigator.serviceWorker.addEventListener('controllerchange', done);
        setTimeout(done, 3000);
      });
    }
    if (!navigator.serviceWorker.controller) return null;
    const base = new URL(GEX_PROXY_PATH, href).href;
    onLog?.(`gex runtime served same-origin through ${swUrl}`);
    return base;
  } catch (error) {
    onLog?.(
      `No same-origin gex proxy here (${error instanceof Error ? error.message : String(error)}); loading the runtime from the CDN directly — its kernel Worker needs same-origin scripts, so this may not boot`,
    );
    return null;
  }
}

/** Load the runtime's three modules (System, filesystems, Wisp). Through the
 *  same-origin proxy where one registered; otherwise from the first mirror
 *  that answers. The modules resolve their own wasm assets (the kernel, the
 *  shim, the seed, Mesa, Xwayland) beside themselves. */
export async function loadGexRuntime(
  onLog?: (text: string) => void,
): Promise<GexModules> {
  const problems: string[] = [];
  const bases: Array<{ name: string; base: string }> = [];
  const proxy = await startProxy(onLog);
  if (proxy) bases.push({ name: 'same-origin proxy', base: proxy });
  // A host that serves the package itself (gex's own deployment model: the
  // runtime beside the page) answers here too, proxy or no proxy.
  const href = globalThis.location?.href;
  if (href && /^https?:/.test(href))
    bases.push({
      name: 'this origin',
      base: new URL(GEX_PROXY_PATH, href).href,
    });
  for (const mirror of GEX_MIRRORS)
    bases.push({ name: mirror.name, base: runtimeBase(mirror) });
  for (const { name, base } of bases) {
    try {
      const [index, fs, wisp] = (await Promise.all([
        import(/* @vite-ignore */ `${base}index.mjs`),
        import(/* @vite-ignore */ `${base}fs.mjs`),
        import(/* @vite-ignore */ `${base}net-wisp.mjs`),
      ])) as [
        { System: GexSystemCtor },
        {
          MemoryFilesystem: GexModules['MemoryFilesystem'];
          OPFSFilesystem?: GexModules['OPFSFilesystem'];
        },
        { Wisp: GexModules['Wisp'] },
      ];
      onLog?.(`gex runtime ${GEX_RUNTIME_VERSION} loaded from ${name}`);
      return {
        System: index.System,
        MemoryFilesystem: fs.MemoryFilesystem,
        OPFSFilesystem: fs.OPFSFilesystem,
        Wisp: wisp.Wisp,
        from: name,
      };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error);
      problems.push(`${name}: ${message}`);
      onLog?.(`Could not load the gex runtime from ${name} (${message})`);
    }
  }
  throw new CodGexError(
    'Could not load the gex runtime from any source',
    problems,
    'The runtime comes from npm CDNs (jsDelivr, unpkg), or from this repo\'s proxy server (`node serve.mjs`, then open test.html). Check the network, or any extension or policy blocking them, and try again.',
  );
}

/** One mirror attempt, bounded: a CDN that stalls must not hold the boot. */
function withTimeout<T>(p: Promise<T>, ms: number, what: string): Promise<T> {
  return Promise.race([
    p,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`${what} timed out after ${ms / 1000} s`)), ms),
    ),
  ]);
}

/** The tree from the npm registry's own tarball: a .tgz (gzip), which the
 *  page ungzips and slices the .tar.zst out of. The registry sends CORS, so
 *  this works from any origin — the last resort when no CDN serves the
 *  20.7 MiB file whole (jsDelivr caps individual files near 20 MB). */
async function fetchTreeViaRegistry(
  events: GexEvents,
): Promise<Uint8Array> {
  const url = `https://registry.npmjs.org/@gexemu/debian/-/debian-${GEX_DEBIAN_VERSION}.tgz`;
  events.onLog?.(`Downloading the Debian tree from the npm registry (about 21 MiB)`);
  const response = await fetch(url, { mode: 'cors', credentials: 'omit' });
  if (!response.ok)
    throw new Error(`HTTP ${response.status} ${response.statusText}`.trim());
  const tgz = new Uint8Array(await response.arrayBuffer());
  events.onProgress?.('tree', tgz.length, tgz.length);
  if (typeof DecompressionStream !== 'function')
    throw new Error('this browser has no DecompressionStream (gzip)');
  const stream = new Blob([tgz as BlobPart])
    .stream()
    .pipeThrough(new DecompressionStream('gzip'));
  const tar = new Uint8Array(await new Response(stream).arrayBuffer());
  const text = new TextDecoder();
  for (let at = 0; at + 512 <= tar.length; ) {
    const header = tar.subarray(at, at + 512);
    if (header[0] === 0) break; // the end-of-archive marker
    const name = text.decode(header.subarray(0, 100)).replace(/\0[\s\S]*$/, '');
    let size = 0;
    if (header[124]! & 0x80) {
      // base-256 (GNU): the rest of the field, big-endian, for positive sizes
      for (let i = 125; i < 136; i += 1) size = size * 256 + header[i]!;
    } else {
      size =
        Number.parseInt(
          text.decode(header.subarray(124, 136)).replace(/\0[\s\S]*$/, '').trim(),
          8,
        ) || 0;
    }
    const dataAt = at + 512;
    if (name.endsWith('debian-slim.tar.zst'))
      return tar.slice(dataAt, dataAt + size);
    at = dataAt + Math.ceil(size / 512) * 512;
  }
  throw new Error('the registry tarball holds no debian-slim.tar.zst');
}

/** Download the Debian tree, sha256-checked, from the first source that
 *  serves it whole: the CDNs (unpkg; jsDelivr caps files near 20 MB and the
 *  tree is just over), then the npm registry's tarball. */
async function fetchTree(
  events: GexEvents,
  signal?: AbortSignal,
): Promise<Uint8Array> {
  const problems: string[] = [];
  const sources: Array<{ name: string; get: () => Promise<Uint8Array> }> = [
    ...GEX_MIRRORS.map((mirror) => ({
      name: mirror.name,
      get: () =>
        withTimeout(
          fetchStream(
            `${debianBase(mirror)}debian-slim.tar.zst`,
            (loaded, total) => {
              events.onProgress?.('tree', loaded, total);
            },
          ),
          30_000,
          mirror.name,
        ),
    })),
    {
      name: 'npm registry',
      get: () => withTimeout(fetchTreeViaRegistry(events), 120_000, 'registry'),
    },
  ];
  for (const source of sources) {
    try {
      const bytes = await source.get();
      if (signal?.aborted) throw new Error('aborted');
      const sum = await sha256Hex(bytes);
      if (sum !== null && sum !== GEX_DEBIAN_SHA256)
        throw new Error(
          `SHA-256 mismatch (got ${sum.slice(0, 16)}…, ${bytes.length} bytes)`,
        );
      events.onLog?.(
        `Debian tree from ${source.name}: ${formatMiB(bytes.length)}${
          sum === null
            ? ' (not checksummed: no crypto.subtle)'
            : ' (sha256 checked)'
        }`,
      );
      return bytes;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      problems.push(`${source.name}: ${message}`);
      events.onLog?.(
        `Could not get the Debian tree from ${source.name} (${message})`,
      );
    }
  }
  throw new CodGexError(
    'Could not download the Debian tree',
    problems,
    'The tree is @gexemu/debian\'s debian-slim.tar.zst, from unpkg or the npm registry (jsDelivr will not serve a file this size). Check the network and try again.',
  );
}

// ---------------------------------------------------------------------------
// The machine.
// ---------------------------------------------------------------------------

export type GexPhase =
  | 'idle'
  | 'loading'
  | 'downloading'
  | 'booting'
  | 'running'
  | 'stopped'
  | 'failed';

export interface GexEvents {
  onLog?: (text: string) => void;
  onProgress?: (stage: 'tree', loaded: number, total: number) => void;
  onPhase?: (phase: GexPhase, error?: unknown) => void;
}

export interface GexShellOptions {
  cols?: number;
  rows?: number;
  cwd?: string;
}

export interface GexShell {
  readonly id: string;
  readonly process: GexProcess;
  readonly pty: GexPty | null;
  /** What the pty said between spawn and the caller attaching — the startup
   *  prompt, mostly. Attaching later would lose it. */
  readonly initial: string;
  readonly exited: Promise<{ code: number; signal: string | null }>;
}

export interface GexMachine {
  readonly phase: () => GexPhase;
  readonly sys: GexSystemLike;
  readonly fs: GexFilesystemLike;
  /** The tree's architecture, once booted (the slim image: aarch64, with
   *  wasm32 programs beside it). */
  arch(): string | null;
  /** An interactive shell in a pty. The slim image has /bin/sh; env is not
   *  inherited, so it is set whole here (PATH with sbin, for apt). */
  shell(options?: GexShellOptions): Promise<GexShell>;
  /** Run a program to completion, with its output. */
  run(argv: readonly string[], options?: { env?: Record<string, string>; cwd?: string; input?: string }): Promise<GexRunResult>;
  /** Add program files (ELFs for arm64 or x86-64, static or dynamic) under
   *  /usr/local/bin, mode 755, ready to run. */
  addPrograms(files: Record<string, string | Uint8Array>): Promise<void>;
  describe(): GexDescribe;
  /** Flush what programs wrote to the store. */
  sync(): Promise<void>;
  /** Shut the machine down. A page runs one System for its life: starting
   *  again needs a reload. */
  shutdown(): Promise<void>;
}

/** The page's machine, once made (the runtime allows one System per page). */
let machine: GexMachine | null = null;

export const gexMachine = (): GexMachine | null => machine;

const SHELL_ENV: Record<string, string> = {
  PATH: '/usr/sbin:/usr/bin:/sbin:/bin',
  HOME: '/root',
  TERM: 'xterm-256color',
  LANG: 'C.UTF-8',
  DEBIAN_FRONTEND: 'noninteractive',
};

export interface BootGexOptions {
  /** The Wisp proxy gex programs go out through (default: Cod's first
   *  configured one). null: no network. */
  wisp?: string | null;
  /** Keep what programs change across loads in the page's OPFS
   *  (default true where OPFS exists). */
  persist?: boolean;
  events?: GexEvents;
  signal?: AbortSignal;
}

/** Boot the page's gex machine: load the runtime, lay the Debian tree, wire
 *  the network, boot, and run the image's /etc/gex/boot. Resolves once the
 *  machine is running; the machine lives until the page unloads. */
export async function bootGexMachine(
  options: BootGexOptions = {},
): Promise<GexMachine> {
  if (machine) return machine;
  const events = options.events ?? {};
  const log = (text: string) => events.onLog?.(text);
  const setPhase = (phase: GexPhase, error?: unknown) => {
    events.onPhase?.(phase, error);
  };

  const support = checkGexSupport();
  if (!support.sharedMemory) {
    const blocker = gexBlocker();
    const error = new CodGexError(
      'This page is not cross-origin isolated, so gex cannot run',
      [
        'SharedArrayBuffer is unavailable: the page needs COOP: same-origin and COEP: require-corp',
      ],
      ISOLATION_HINT_BY_BLOCKER[blocker],
    );
    setPhase('failed', error);
    throw error;
  }

  setPhase('loading');
  const modules = await loadGexRuntime(log);

  setPhase('downloading');
  const tree = await fetchTree(events, options.signal);

  const sys = new modules.System({});

  // The filesystem: OPFS keeps installs and the home directory across loads;
  // memory starts fresh every time.
  const persist = options.persist ?? support.opfs;
  let fs: GexFilesystemLike;
  if (persist && modules.OPFSFilesystem) {
    fs = new modules.OPFSFilesystem(sys, { name: GEX_TREE_STORE });
    log(`gex files persist in this browser (OPFS store "${GEX_TREE_STORE}")`);
  } else {
    if (persist) log('no OPFS here: gex files will not persist across loads');
    fs = new modules.MemoryFilesystem(sys);
  }
  await fs.addTar(tree);

  // The network: the same Wisp proxies Cod's machine uses. gex dials on the
  // first connection and redials when it drops.
  const wispUrl =
    options.wisp !== undefined ? options.wisp : DEFAULT_WISP_SERVERS[0];
  if (wispUrl) {
    sys.network = new modules.Wisp(wispUrl);
    log(`gex network: Wisp ${wispUrl}`);
  } else {
    log('gex network: off (no Wisp server configured)');
  }

  setPhase('booting');
  await sys.boot();

  // The image's boot script (the runtime brings what the image lacks: no
  // init, no desktop, no X server of its own). It normally ends at once;
  // wait for it a bounded time so a looping script cannot hold Start.
  try {
    const boot = sys.spawn(['/etc/gex/boot'], { detached: true });
    const ended = boot.exited.then((end) => {
      log(
        `/etc/gex/boot ended (code ${end.code}${end.signal ? `, ${end.signal}` : ''})`,
      );
    });
    await Promise.race([
      ended,
      new Promise((resolve) => setTimeout(resolve, 15_000)),
    ]);
  } catch (error) {
    log(`/etc/gex/boot did not run: ${error instanceof Error ? error.message : String(error)}`);
  }

  setPhase('running');
  const made: GexMachine = {
    phase: () => (sys.describe().phase as GexPhase) ?? 'running',
    sys,
    fs,
    arch: () => sys.describe().arch,
    shell: async (shellOptions = {}) => {
      const process = sys.spawn(['/bin/sh', '-i'], {
        pty: { cols: shellOptions.cols ?? 120, rows: shellOptions.rows ?? 32 },
        env: { ...SHELL_ENV },
        cwd: shellOptions.cwd ?? '/root',
      });
      if (!process.pty)
        throw new CodGexError('the shell came up without a terminal');
      // Collect whatever the pty says before the caller can attach: the
      // startup prompt and any early output would otherwise be lost in the
      // gap between spawn and the terminal's first listener.
      const early: string[] = [];
      const decoder = new TextDecoder();
      const collect = (event: Event) => {
        const data = (event as Event & { data?: string | Uint8Array }).data;
        if (data === undefined) return;
        early.push(
          typeof data === 'string' ? data : decoder.decode(data, { stream: true }),
        );
      };
      process.pty.addEventListener('data', collect);
      await new Promise((resolve) => setTimeout(resolve, 0));
      process.pty.removeEventListener('data', collect);
      return {
        id: `gex-shell-${Math.random().toString(36).slice(2, 8)}`,
        process,
        pty: process.pty,
        initial: early.join(''),
        exited: process.exited,
      };
    },
    run: (argv, runOptions = {}) =>
      sys.run(argv, {
        env: { ...SHELL_ENV, ...(runOptions.env ?? {}) },
        cwd: runOptions.cwd ?? '/root',
        input: runOptions.input,
      }),
    addPrograms: async (files) => {
      const placed: Record<string, string | Uint8Array> = {};
      for (const [name, bytes] of Object.entries(files)) {
        placed[`/usr/local/bin/${name.replace(/^\/+/, '')}`] = bytes;
      }
      await fs.addFiles(placed, { mode: 0o755 });
      log(`added ${Object.keys(files).length} program(s) to /usr/local/bin`);
    },
    describe: () => sys.describe(),
    sync: () => sys.sync(),
    shutdown: async () => {
      setPhase('stopped');
      await sys.shutdown();
    },
  };
  machine = made;
  return made;
}
// ---------------------------------------------------------------------------
// Files from the host device: uploads and a mounted folder.
//
// gex's machine has its own filesystem (the Debian tree, plus what programs
// change). These bring the user's own files into it: a file picked from this
// device (or dropped on the window) is copied into the machine under
// /root/uploads, mode 755, ready to run — and a whole folder can be mounted
// read-only at /mnt/host, so the guest sees the device's files without any
// copying. The gex runtime's MountProvider is a plain POSIX-ish directory
// contract; FileSystemDirectoryHandle satisfies it for reads.
// ---------------------------------------------------------------------------

/** What a picked file is, as far as running it in gex is concerned. gex
 *  runs Linux programs: ELF for aarch64, x86-64 or i386 (the runtime
 *  translates all three), and scripts whose interpreter the image has. A
 *  Windows .exe or a Mach-O is not one: there is no Wine or dyld in there. */
export type UploadCompat =
  | {
      kind: 'elf';
      arch: 'aarch64' | 'x86-64' | 'i386' | 'other';
      bits: 32 | 64;
      /** The machine's translated architecture, as it reports itself. */
      machineArch: string;
      runnable: boolean;
    }
  | { kind: 'pe'; runnable: false }
  | { kind: 'macho'; runnable: false }
  | { kind: 'script'; runnable: boolean }
  | { kind: 'unknown'; runnable: boolean };

const readU16le = (b: Uint8Array, at: number): number =>
  (b[at] ?? 0) | ((b[at + 1] ?? 0) << 8);

/** What the bytes are, and whether *this* machine can run them. gex
 *  translates one architecture per machine (`GEX_ARCH` picks the shim, seed
 *  and kernel at boot): an x86-64 ELF on an aarch64 machine is a fine
 *  upload and a dead program. */
export function detectFormat(
  bytes: Uint8Array,
  machineArch = '',
): UploadCompat {
  if (bytes.length >= 4) {
    // ELF: \x7f E L F; class at 4, e_machine at 18.
    if (
      bytes[0] === 0x7f &&
      bytes[1] === 0x45 &&
      bytes[2] === 0x4c &&
      bytes[3] === 0x46
    ) {
      const bits = bytes[4] === 2 ? 64 : bytes[4] === 1 ? 32 : 0;
      const machine = readU16le(bytes, 18);
      const arch =
        machine === 0xb7
          ? 'aarch64'
          : machine === 0x3e
            ? 'x86-64'
            : machine === 0x03
              ? 'i386'
              : 'other';
      const known = arch !== 'other' && bits !== 0;
      const runnable =
        known &&
        (machineArch === '' ||
          arch === machineArch ||
          (machineArch === 'x86' && arch === 'i386'));
      return {
        kind: 'elf',
        arch,
        bits: bits === 64 ? 64 : bits === 32 ? 32 : 64,
        machineArch,
        runnable,
      };
    }
    // Windows PE: MZ … (e_lfanew at 0x3c would confirm PE\0\0; MZ alone is
    // already enough to say "not a Linux program").
    if (bytes[0] === 0x4d && bytes[1] === 0x5a) {
      return { kind: 'pe', runnable: false };
    }
    // Mach-O: the four fat/thin magics, either endianness.
    const m32 =
      (bytes[0] ?? 0) |
      ((bytes[1] ?? 0) << 8) |
      ((bytes[2] ?? 0) << 16) |
      ((bytes[3] ?? 0) << 24);
    if (
      (m32 >>> 0) === 0xfeedface ||
      (m32 >>> 0) === 0xfeedfacf ||
      (m32 >>> 0) === 0xcffaedfe ||
      (m32 >>> 0) === 0xcefaedfe
    )
      return { kind: 'macho', runnable: false };
  }
  if (bytes.length >= 2 && bytes[0] === 0x23 && bytes[1] === 0x21)
    return { kind: 'script', runnable: true };
  return { kind: 'unknown', runnable: false };
}

export const describeCompat = (compat: UploadCompat): string => {
  switch (compat.kind) {
    case 'elf':
      return compat.runnable
        ? `Linux ELF ${compat.arch} — runs on this machine`
        : compat.machineArch === ''
          ? `Linux ELF ${compat.arch}, ${compat.bits}-bit`
          : `Linux ELF ${compat.arch} — this machine translates ${compat.machineArch}; gex runs one architecture per machine`;
    case 'pe':
      return 'Windows .exe — gex has no Wine, it cannot run';
    case 'macho':
      return 'Mach-O (macOS) — cannot run';
    case 'script':
      return 'script (runs if its interpreter is in the image)';
    default:
      return 'format not recognised — uploaded anyway';
  }
};

/** The guest directory uploads land in. */
export const GEX_UPLOAD_DIR = '/root/uploads';

const safeName = (name: string): string =>
  name.replace(/[^\w.-]+/g, '_').replace(/^\.+/, '_') || 'file';

export interface UploadedFile {
  /** The guest path it was written to. */
  path: string;
  /** The name it had on the device. */
  label: string;
  size: number;
  compat: UploadCompat;
}

/** Copy picked files into the machine, mode 755, and say what each is. */
export async function uploadFiles(
  machine: GexMachine,
  files: Array<{ name: string; bytes: Uint8Array }>,
): Promise<UploadedFile[]> {
  await machine.fs.mkdir(GEX_UPLOAD_DIR, { recursive: true, mode: 0o755 });
  const out: UploadedFile[] = [];
  for (const file of files) {
    const path = `${GEX_UPLOAD_DIR}/${safeName(file.name)}`;
    await machine.fs.writeFile(path, file.bytes, { mode: 0o755 });
    out.push({
      path,
      label: file.name,
      size: file.bytes.length,
      compat: detectFormat(file.bytes, machine.arch() ?? ''),
    });
  }
  return out;
}

const mountError = (code: string, message: string): Error =>
  Object.assign(new Error(message), { code });

/** A read-only MountProvider over a FileSystemDirectoryHandle: the device's
 *  folder, as the guest sees it at the mount point. Writes are refused —
 *  the guest may look, not edit the device. */
export class HostDirectoryMount {
  constructor(private readonly root: FileSystemDirectoryHandle) {}

  private async walk(
    path: string,
  ): Promise<FileSystemDirectoryHandle | FileSystemFileHandle | null> {
    let current: FileSystemDirectoryHandle = this.root;
    const segments = path.split('/').filter(Boolean);
    for (const segment of segments) {
      if (segment === '.' || segment === '..') continue;
      if (current) {
        // No options object: a missing entry rejects, which the catch turns
        // into "not here" (this TS lib's option types omit `reject`).
        const child = await (current as FileSystemDirectoryHandle)
          .getDirectoryHandle(segment)
          .catch(() => undefined);
        if (child) {
          current = child;
          continue;
        }
        const file = await (current as FileSystemDirectoryHandle)
          .getFileHandle(segment)
          .catch(() => undefined);
        if (file) return file;
        return null;
      }
      return null;
    }
    return current;
  }

  async stat(path: string): Promise<{
    type: 'file' | 'directory' | 'symlink';
    size: number;
    mode?: number;
    mtime: number | Date;
    ino?: number;
  }> {
    const handle = await this.walk(path);
    if (!handle) throw mountError('ENOENT', path);
    if ((handle as FileSystemDirectoryHandle).kind === 'directory')
      return { type: 'directory', size: 0, mtime: 0 };
    const file = await (handle as FileSystemFileHandle).getFile();
    return { type: 'file', size: file.size, mtime: file.lastModified };
  }

  async readdir(path: string): Promise<Array<{ name: string; type: string }>> {
    const handle = await this.walk(path);
    if (!handle || (handle as FileSystemDirectoryHandle).kind !== 'directory')
      throw mountError('ENOTDIR', path);
    const out: Array<{ name: string; type: string }> = [];
    for await (const [name, child] of (
      handle as FileSystemDirectoryHandle
    ).entries()) {
      out.push({ name, type: child.kind === 'directory' ? 'directory' : 'file' });
    }
    return out;
  }

  async open(
    path: string,
    flags: { read?: boolean; write?: boolean; create?: boolean; truncate?: boolean },
  ): Promise<unknown> {
    if (flags.write || flags.create || flags.truncate)
      throw mountError('EROFS', `${path}: the mounted folder is read-only`);
    const handle = await this.walk(path);
    if (!handle || (handle as FileSystemDirectoryHandle).kind === 'directory')
      throw mountError('ENOENT', path);
    return handle as FileSystemFileHandle;
  }

  async read(handle: unknown, offset: number, length: number): Promise<Uint8Array> {
    const file = await (handle as FileSystemFileHandle).getFile();
    const buffer = await file.slice(offset, offset + length).arrayBuffer();
    return new Uint8Array(buffer);
  }

  async write(): Promise<number> {
    throw mountError('EROFS', 'the mounted folder is read-only');
  }

  async close(): Promise<void> {}

  async mkdir(): Promise<void> {
    throw mountError('EROFS', 'the mounted folder is read-only');
  }

  async unlink(): Promise<void> {
    throw mountError('EROFS', 'the mounted folder is read-only');
  }

  async rename(): Promise<void> {
    throw mountError('EROFS', 'the mounted folder is read-only');
  }
}

/** Where the folder is mounted in the guest. */
export const GEX_HOST_MOUNT = '/mnt/host';

/** Mount a device folder read-only into the machine. */
export async function mountHostDirectory(
  machine: GexMachine,
  handle: FileSystemDirectoryHandle,
): Promise<string> {
  await machine.fs.mount(GEX_HOST_MOUNT, new HostDirectoryMount(handle));
  return GEX_HOST_MOUNT;
}
