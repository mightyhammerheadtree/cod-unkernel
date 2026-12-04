// Booting unkernel (a Linux kernel compiled to WebAssembly) inside Cod.
//
// The machine this page shows is not a remote container: it is unkernel, the
// same project behind unkernel.dev, booted here in the browser from assets
// fetched off npm CDNs, so it works even when unkernel.dev itself is
// unreachable. Everything is fetched at runtime (the SDK and its kernel wasm
// from jsDelivr's npm mirrors, the Alpine image from a few CORS-enabled
// sources, verified by sha256), so nothing of unkernel is bundled into Cod.
//
// What a boot does, in order:
//   1. load the unkernel SDK (unkernel/dist/web.mjs from a CDN)
//   2. check the browser can run it (WebAssembly + JSPI: Chrome/Edge 137+,
//      Firefox 153+, Safari 27+)
//   3. download and compile unkernel.wasm (the kernel with its base
//      initramfs, from next to the SDK)
//   4. download the Alpine image (distros/alpine.erofs, sha256-checked; any
//      source will do, they are byte-identical) and serve it through a
//      Blob-backed read-only BlockDevice, so no Range-supporting host is
//      needed -- one plain GET, then the guest reads it from memory
//   5. open the persistent data disk (the SDK's openDataDisk: an ext4 image
//      in IndexedDB, seeded from the kernel bundle's template), which the
//      guest mounts as /dev/wdb and keeps its changes on
//   6. wire the guest's network through Wisp proxies over WebSocket
//   7. createKernel(): the guest boots Alpine's console shell on hvc0, and
//      kwtty over vsock serves extra shells (vm.spawn)
//
// The kernel instance's console (vm.write / onOutput) is the machine's
// terminal; see App.svelte for the UI around this module.

/** The unkernel release this build is pinned to (npm version = release tag). */
export const UNKERNEL_VERSION = '0.3.0-261202-b033dc7';

/** sha256 of distros/alpine.erofs (see distros/README.md for provenance). */
export const ALPINE_IMAGE_SHA256 =
  '2b4d5ce3a4eaec57d772bce26d15647b1fd9fd48d52eeb2563b3a1bd66735115';

/**
 * The commit of this repository that carries distros/alpine.erofs, pinned so
 * the raw/jsDelivr fallbacks below serve those exact bytes forever (the
 * image is sha256-checked whatever source answers).
 */
export const DISTRO_PIN = '40dfbfcc17a27e59ad185783daf8ede9be897144';

const SDK_FILE = `unkernel@${UNKERNEL_VERSION}/dist/web.mjs`;

/**
 * Where to load the SDK from, in order. Each serves the npm package's files
 * as they are (so web.mjs finds unkernel.wasm and its chunks next to
 * itself) with permissive CORS. The kernel wasm is then resolved from the
 * SDK's own bundledKernelUrl, i.e. from whichever source answered.
 */
export const SDK_SOURCES: readonly string[] = [
  `https://cdn.jsdelivr.net/npm/${SDK_FILE}`,
  `https://fastly.jsdelivr.net/npm/${SDK_FILE}`,
  `https://gcore.jsdelivr.net/npm/${SDK_FILE}`,
  `https://unpkg.com/${SDK_FILE}`,
];

/**
 * Where to fetch the Alpine image from, in order: the first is the npm
 * mirror of unkernel's released image, the rest are this repository's own
 * copy (distros/alpine.erofs, byte-identical, sha256-checked below). All
 * are plain GETs; a source that fails (offline, blocked, wrong bytes) falls
 * through to the next, and with none left Cod boots the kernel's built-in
 * base shell instead and says so.
 */
export const DISTRO_SOURCES: ReadonlyArray<{ name: string; url: string }> = [
  {
    name: 'jsDelivr (npm mirror)',
    url: 'https://cdn.jsdelivr.net/npm/@ai-ecoverse/slicc-alpine@0.2.0-261127-3b71fa5-1/rootfs/alpine.erofs',
  },
  {
    name: 'jsDelivr fastly (npm mirror)',
    url: `https://fastly.jsdelivr.net/npm/@ai-ecoverse/slicc-alpine@0.2.0-261127-3b71fa5-1/rootfs/alpine.erofs`,
  },
  {
    name: 'GitHub (raw)',
    url: `https://raw.githubusercontent.com/mightyhammerheadtree/cod-unkernel/${DISTRO_PIN}/distros/alpine.erofs`,
  },
  {
    name: 'jsDelivr (repo)',
    url: `https://cdn.jsdelivr.net/gh/mightyhammerheadtree/cod-unkernel@${DISTRO_PIN}/distros/alpine.erofs`,
  },
];

/**
 * The guest's internet: Wisp proxies (TCP+UDP over one WebSocket), raced --
 * the first to answer the handshake carries the traffic. The project's own
 * server first (what unkernel.dev uses), then Mercury Workshop's public one.
 * Override with the `wisp` key in localStorage `cod-unkernel` (an array of
 * URLs; `[]` or `net: false` for no network device at all).
 */
export const DEFAULT_WISP_SERVERS: readonly string[] = [
  'wss://wisp.unkernel.dev:6680/',
  'wss://wisp.unkernel.dev/',
  'wss://wisp.mercurywork.shop/',
  'wss://anura.pro/',
  'wss://truffled.lol/wisp/',
];

/** localStorage key for { wisp?: string[] | null, net?: boolean, mem?: number, distro?: "alpine" | "none" }. */
export const CONFIG_KEY = 'cod-unkernel';

import { APPS, syncGuestApps } from './apps';

export type CodUnkernelConfig = {
  /** Wisp server URLs; null/omitted: DEFAULT_WISP_SERVERS. */
  wisp?: string[] | null;
  /** false: no network device at all. Default true. */
  net?: boolean;
  /** Kernel memory in MiB. Omitted: the SDK's auto sizing (512 on phones, 2048 elsewhere). */
  mem?: number;
  /** "none": boot the kernel's base shell (busybox) instead of Alpine. */
  distro?: 'alpine' | 'none';
};

export function readConfig(appWindow: Window): CodUnkernelConfig {
  try {
    const raw = appWindow.localStorage?.getItem(CONFIG_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as CodUnkernelConfig;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

// ---------------------------------------------------------------------------
// The parts of the SDK used here, structurally (the SDK is fetched at
// runtime; there are no build-time types for it).
// ---------------------------------------------------------------------------

export interface SupportReport {
  ok: boolean;
  wasm: boolean;
  bigint: boolean;
  jspi: boolean;
  memory64: boolean;
  problems: string[];
}

export interface DisplayMode {
  width: number;
  height: number;
  stride: number;
  format: number;
}

export interface DisplayFrame {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

export interface UnkernelPty {
  readonly pid: number;
  readonly output: ReadableStream<Uint8Array>;
  write(data: Uint8Array | string): Promise<void>;
  resize(cols: number, rows: number): void;
  kill(signal?: string): void;
  readonly ended: Promise<unknown>;
}

export interface UnkernelEvdev {
  readonly keyboardOpen: boolean;
  readonly mouseOpen: boolean;
  key(code: number, down: boolean): boolean;
  button(code: number, down: boolean): boolean;
  move(dx: number, dy: number): boolean;
  moveTo(x: number, y: number): boolean;
  wheel(clicks: number): boolean;
  releaseAll(): void;
}

export interface UnkernelVm {
  write(data: Uint8Array | string): void;
  resize(cols: number, rows: number): void;
  spawn(
    file?: string,
    args?: readonly string[],
    opts?: Record<string, unknown>,
  ): Promise<UnkernelPty>;
  exec(
    file: string,
    args?: readonly string[],
    opts?: Record<string, unknown>,
  ): Promise<{
    stdout: string;
    stderr: string;
    exitCode: number | null;
    signal?: string | null;
  }>;
  frame(out?: Uint8ClampedArray): DisplayFrame | null;
  readonly evdev: UnkernelEvdev | undefined;
  readonly display: { readonly mode: DisplayMode | null } | undefined;
  readonly exited: Promise<{
    code: number;
    reason: string;
    kind: 'halt' | 'panic' | 'trap' | 'fatal' | 'stopped';
  }>;
  readonly distro: { name?: string; distro?: string } | undefined;
  readonly memoryMiB?: number;
  sync(opts?: { timeout?: number }): Promise<boolean>;
  stop(res?: { code?: number; reason?: string }): Promise<unknown>;
  stats?(): Record<string, unknown>;
}

export interface SdkLike {
  bundledKernelUrl?: URL;
  checkSupport(): Promise<SupportReport>;
  createKernel(opts: Record<string, unknown>): Promise<UnkernelVm>;
  bundledBoot(module: WebAssembly.Module): {
    initrd?: Uint8Array;
    cmdline?: string;
    datadisk?: Uint8Array;
  };
  wispBackend(
    servers: string | readonly string[],
    opts?: { log?: (message: string) => void },
  ): unknown;
  openDataDisk(opts: Record<string, unknown>): Promise<unknown>;
  createAudioOut(opts?: { log?: (message: string) => void }): unknown;
  DOM_CODE_TO_LINUX?: Record<string, number>;
  domButtonToLinux?(button: number): number | undefined;
  BTN_LEFT?: number;
  BTN_MIDDLE?: number;
  BTN_RIGHT?: number;
}

/** A read-only BlockDevice over a Blob (the SDK wraps it as the distro). */
export interface BlobBlockDevice {
  size: number;
  flags: number;
  blockSize: number;
  read(off: number, views: Uint8Array[]): Promise<void>;
  write(): Promise<never>;
}

const F_RO = 1; // the SDK's block.ts: F_RO = 1

export function blobDevice(blob: Blob): BlobBlockDevice {
  return {
    size: blob.size,
    flags: F_RO,
    blockSize: 512,
    async read(off: number, views: Uint8Array[]) {
      for (const view of views) {
        const end = Math.min(off + view.length, blob.size);
        if (off >= blob.size || end <= off) {
          view.fill(0);
        } else {
          const slice = await blob.slice(off, end).arrayBuffer();
          const bytes = new Uint8Array(slice);
          view.set(bytes.subarray(0, Math.min(bytes.length, view.length)));
          if (bytes.length < view.length) view.fill(0, bytes.length);
        }
        off = end;
      }
    },
    async write(): Promise<never> {
      throw new Error('the distro image is read-only');
    },
  };
}

// ---------------------------------------------------------------------------
// Fetching, hashing, and the boot steps the UI shows.
// ---------------------------------------------------------------------------

export class CodBootError extends Error {
  readonly step: string;
  readonly problems: string[];
  readonly hint?: string;

  constructor(
    step: string,
    message: string,
    options: { problems?: string[]; hint?: string; cause?: unknown } = {},
  ) {
    super(message, options.cause === undefined ? undefined : { cause: options.cause });
    this.name = 'CodBootError';
    this.step = step;
    this.problems = options.problems ?? [];
    this.hint = options.hint;
  }
}

export type StepState = 'pending' | 'active' | 'ok' | 'warn' | 'fail';

export type BootStepId =
  | 'sdk'
  | 'support'
  | 'kernel'
  | 'compile'
  | 'initramfs'
  | 'distro'
  | 'datadisk'
  | 'memory'
  | 'net'
  | 'linux'
  | 'userspace'
  | 'apps';

export interface BootStep {
  id: BootStepId;
  label: string;
}

/** The checklist, in the order the boot runs it (unkernel.dev's boot screen). */
export const BOOT_STEPS: readonly BootStep[] = [
  { id: 'sdk', label: 'Loaded the unkernel SDK' },
  { id: 'support', label: 'Checked browser features' },
  { id: 'kernel', label: 'Downloaded unkernel.wasm' },
  { id: 'compile', label: 'Compiled the kernel' },
  { id: 'initramfs', label: 'Found the base initramfs' },
  { id: 'distro', label: 'Attached the Alpine image' },
  { id: 'datadisk', label: 'Attached the data disk /dev/wdb' },
  { id: 'memory', label: 'Allocated kernel memory' },
  { id: 'net', label: 'Network through Wisp' },
  { id: 'linux', label: 'Started Linux' },
  { id: 'userspace', label: 'Started the shell' },
  { id: 'apps', label: 'Wrote the app catalog' },
];

export interface StepUpdate {
  id: BootStepId;
  state: StepState;
  detail?: string;
  ms?: number;
}

export interface BootEvents {
  /** A checklist step changed. */
  onStep(update: StepUpdate): void;
  /** A log line for the Tasks tab (SDK messages, download progress notes). */
  onLog(text: string): void;
  /** Decoded console output of the guest (everything since boot, then live). */
  onConsole(text: string): void;
  /** A guest program opened or closed /dev/fb0 (the display mode, or null). */
  onDisplay(mode: DisplayMode | null): void;
}

export interface BootOptions {
  events: BootEvents;
  config?: CodUnkernelConfig;
}

export interface BootResult {
  vm: UnkernelVm;
  sdk: SdkLike;
  /** The distro's name ("alpine"), or null for the kernel's base shell. */
  distroName: string | null;
  /** Whether the persistent data disk is attached (changes survive reloads). */
  dataDisk: boolean;
  memoryMiB: number;
  bootMs: number;
}

export const formatMiB = (bytes: number): string =>
  `${(bytes / 1048576).toFixed(bytes >= 10 * 1048576 ? 1 : 2)} MiB`;

/** A stream download with byte progress; resolves with all the bytes. */
export async function fetchStream(
  url: string,
  onBytes: (loaded: number, total: number) => void,
): Promise<Uint8Array<ArrayBuffer>> {
  const response = await fetch(url, { mode: 'cors', credentials: 'omit' });
  if (!response.ok)
    throw new Error(`HTTP ${response.status} ${response.statusText}`.trim());
  const total = Number(response.headers.get('content-length')) || 0;
  if (!response.body) {
    const bytes = new Uint8Array(await response.arrayBuffer());
    onBytes(bytes.length, bytes.length);
    return bytes;
  }
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let loaded = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      loaded += value.length;
      onBytes(loaded, total);
    }
  }
  const all = new Uint8Array(loaded);
  let at = 0;
  for (const chunk of chunks) {
    all.set(chunk, at);
    at += chunk.length;
  }
  return all;
}

/** hex sha256 of the bytes, or null where crypto.subtle is unavailable. */
export async function sha256Hex(bytes: Uint8Array): Promise<string | null> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) return null;
  const copy = bytes.slice().buffer as ArrayBuffer;
  const digest = await subtle.digest('SHA-256', copy);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function loadSdk(
  onLog: (text: string) => void,
): Promise<{ sdk: SdkLike; source: string }> {
  const failures: string[] = [];
  for (const source of SDK_SOURCES) {
    try {
      const mod = (await import(/* @vite-ignore */ source)) as unknown as SdkLike;
      if (typeof mod?.createKernel !== 'function')
        throw new Error('the module has no createKernel');
      onLog(`unkernel SDK ${UNKERNEL_VERSION} loaded from ${hostOf(source)}`);
      return { sdk: mod, source };
    } catch (error) {
      failures.push(`${hostOf(source)}: ${messageOf(error)}`);
      onLog(`Could not load the SDK from ${hostOf(source)} (${messageOf(error)})`);
    }
  }
  throw new CodBootError('sdk', 'Could not load the unkernel SDK from any CDN', {
    problems: failures,
    hint:
      'The SDK comes from npm CDNs (jsDelivr, unpkg). Check the network, or any extension or policy blocking cdn.jsdelivr.net / unpkg.com, and try again.',
  });
}

async function fetchDistroImage(
  onBytes: (loaded: number, total: number) => void,
  onLog: (text: string) => void,
): Promise<{ blob: Blob; source: string } | null> {
  const failures: string[] = [];
  for (const { name, url } of DISTRO_SOURCES) {
    try {
      onLog(`Fetching the Alpine image from ${name}...`);
      const bytes = await fetchStream(url, onBytes);
      const digest = await sha256Hex(bytes);
      if (digest && digest !== ALPINE_IMAGE_SHA256)
        throw new Error(
          `sha256 mismatch (got ${digest.slice(0, 16)}..., want ${ALPINE_IMAGE_SHA256.slice(0, 16)}...)`,
        );
      if (!digest) onLog('Warning: no crypto.subtle here; the image was not checksum-verified');
      onLog(`Alpine image verified (${formatMiB(bytes.length)} from ${name})`);
      return { blob: new Blob([bytes]), source: name };
    } catch (error) {
      failures.push(`${name}: ${messageOf(error)}`);
      onLog(`${name} failed: ${messageOf(error)}`);
    }
  }
  onLog(`No Alpine image source worked:\n${failures.map((f) => `  ${f}`).join('\n')}`);
  return null;
}

const hostOf = (url: string): string => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

const messageOf = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

/**
 * Boot the machine: everything above, in order, reporting through `events`.
 * Resolves once Linux is up (the guest's shell may still be starting; the
 * "userspace" step settles when it is). Rejects with a CodBootError naming
 * the step that failed.
 */
export async function bootUnkernel(options: BootOptions): Promise<BootResult> {
  const { events } = options;
  const config = options.config ?? readConfig(globalThis as unknown as Window);
  const t0 = Date.now();
  const stepMs = new Map<BootStepId, number>();
  const update = (
    id: BootStepId,
    state: StepState,
    detail?: string,
    startedAt?: number,
  ) => {
    const ms =
      startedAt !== undefined
        ? Date.now() - startedAt
        : state === 'ok' || state === 'warn'
          ? stepMs.get(id)
          : undefined;
    if (state === 'active') stepMs.set(id, Date.now());
    events.onStep({ id, state, detail, ms });
  };

  // 1. the SDK, from whichever CDN answers.
  update('sdk', 'active');
  let sdkAt = Date.now();
  const { sdk, source } = await loadSdk(events.onLog).catch((error: unknown) => {
    update('sdk', 'fail', messageOf(error));
    throw error;
  });
  update('sdk', 'ok', hostOf(source), sdkAt);

  // 2. can this browser run it (WebAssembly, BigInt, JSPI)?
  update('support', 'active');
  sdkAt = Date.now();
  const support = await sdk.checkSupport();
  if (!support.ok) {
    update('support', 'fail', support.problems[0]);
    throw new CodBootError(
      'support',
      'This browser cannot run unkernel',
      {
        problems: support.problems,
        hint:
          'unkernel needs WebAssembly with JSPI: Chrome or Edge 137+, Firefox 153+, or Safari 27+. Try an up-to-date browser on a desktop or phone.',
      },
    );
  }
  update('support', 'ok', support.memory64 ? 'wasm, BigInt, JSPI, memory64' : 'wasm, BigInt, JSPI', sdkAt);

  // 3. the kernel: download (with progress) and compile, ourselves, because
  //    the data disk template and the command line come from the compiled
  //    module's custom sections.
  update('kernel', 'active');
  sdkAt = Date.now();
  const kernelUrl =
    sdk.bundledKernelUrl?.href ??
    new URL('unkernel.wasm', source).href;
  let kernelBytes: Uint8Array;
  try {
    kernelBytes = await fetchStream(kernelUrl, (loaded, total) => {
      update(
        'kernel',
        'active',
        total
          ? `${formatMiB(loaded)} / ${formatMiB(total)}`
          : formatMiB(loaded),
        sdkAt,
      );
    });
  } catch (error) {
    update('kernel', 'fail', messageOf(error));
    throw new CodBootError('kernel', `Could not download ${kernelUrl}`, {
      cause: error,
      hint: 'The kernel wasm (about 12 MiB) comes from the same CDN as the SDK. Check the network and try again.',
    });
  }
  update('kernel', 'ok', `${formatMiB(kernelBytes.length)} from ${hostOf(kernelUrl)}`, sdkAt);

  update('compile', 'active');
  sdkAt = Date.now();
  let module: WebAssembly.Module;
  try {
    module = await WebAssembly.compile(kernelBytes.buffer as ArrayBuffer);
  } catch (error) {
    update('compile', 'fail', messageOf(error));
    throw new CodBootError('compile', 'Could not compile the kernel', { cause: error });
  }
  update('compile', 'ok', undefined, sdkAt);

  // 4. what the bundle carries: the base initramfs, the command line and
  //    the data disk template.
  update('initramfs', 'active');
  sdkAt = Date.now();
  const bundled = sdk.bundledBoot(module);
  if (!bundled.initrd) {
    update('initramfs', 'fail', 'the kernel bundle has no initramfs');
    throw new CodBootError(
      'initramfs',
      'The kernel bundle carries no base initramfs',
      { hint: 'This should not happen with the released unkernel.wasm; try again.' },
    );
  }
  update('initramfs', 'ok', formatMiB(bundled.initrd.length), sdkAt);

  // 5. the distro image: a plain GET (no Range support needed), verified by
  //    sha256, served to the kernel from a Blob. No image at all is not
  //    fatal: the kernel's base shell (busybox) boots instead.
  let distroBlob: Blob | null = null;
  let distroSource = '';
  if (config.distro === 'none') {
    update('distro', 'warn', 'off (config): the base shell will boot');
  } else {
    update('distro', 'active', 'searching for an image source...');
    sdkAt = Date.now();
    const fetched = await fetchDistroImage(
      (loaded, total) =>
        update('distro', 'active', total ? `${formatMiB(loaded)} / ${formatMiB(total)}` : formatMiB(loaded), sdkAt),
      events.onLog,
    );
    if (fetched) {
      distroBlob = fetched.blob;
      distroSource = fetched.source;
      update('distro', 'ok', `${formatMiB(distroBlob.size)} (${distroSource})`, sdkAt);
    } else {
      update('distro', 'warn', 'no image reachable: the base shell will boot');
    }
  }

  // 6. the persistent data disk: an ext4 image in IndexedDB, seeded from
  //    the bundle's template. Without it (or if IndexedDB fails) the guest
  //    still runs; its changes just do not survive a reload.
  update('datadisk', 'active');
  sdkAt = Date.now();
  let dataDisk: unknown = null;
  let dataDiskDetail = 'not attached';
  if (bundled.datadisk) {
    try {
      dataDisk = await sdk.openDataDisk({
        template: bundled.datadisk,
        onError: (error: unknown) => events.onLog(`Data disk: ${messageOf(error)}`),
      });
      dataDiskDetail = 'changes are saved in this browser';
    } catch (error) {
      dataDiskDetail = `not attached (${messageOf(error)}): changes are temporary`;
      events.onLog(`Data disk: ${messageOf(error)}`);
    }
  } else {
    dataDiskDetail = 'not attached (the kernel bundle has no disk template): changes are temporary';
  }
  update('datadisk', dataDisk ? 'ok' : 'warn', dataDiskDetail, sdkAt);

  // 7. the network: Wisp over WebSocket, raced across servers.
  const netServers =
    config.net === false ? [] : (config.wisp ?? [...DEFAULT_WISP_SERVERS]);
  let net: unknown;
  if (netServers.length === 0) {
    update('net', 'warn', 'off (config): the guest has no network device');
  } else {
    update('net', 'active');
    sdkAt = Date.now();
    try {
      net = sdk.wispBackend(netServers, {
        log: (message: string) => events.onLog(message),
      });
      update('net', 'ok', netServers.map(hostOf).join(', '), sdkAt);
    } catch (error) {
      update('net', 'warn', `off (${messageOf(error)})`);
    }
  }

  // 8. boot. The guest's console is hvc0: boot messages, the welcome, and
  //    Alpine's shell prompt all arrive through onOutput; keys go in with
  //    vm.write. /dev/fb0 and sound are offered to the guest; kwtty over
  //    vsock serves the extra shell tabs.
  update('linux', 'active');
  const linuxAt = Date.now();
  let consoleDecoder = new TextDecoder();
  let memoryMiB = 0;
  let vm: UnkernelVm;
  try {
    let sound: unknown;
    try {
      sound = sdk.createAudioOut({ log: (m: string) => events.onLog(m) });
    } catch (error) {
      events.onLog(`Sound: ${messageOf(error)}`);
    }
    vm = await sdk.createKernel({
      kernel: module,
      distro: distroBlob ? blobDevice(distroBlob) : undefined,
      disks: dataDisk ? [dataDisk] : [],
      net,
      sound,
      vsock: true,
      display: { width: 1024, height: 768 },
      onDisplay: (mode: DisplayMode | null) => events.onDisplay(mode),
      consoleSize: { cols: 132, rows: 34 },
      memoryMiB: config.mem,
      onOutput: (bytes: Uint8Array) => {
        const text = consoleDecoder.decode(bytes, { stream: true });
        if (text) events.onConsole(text);
      },
      onProgress: (progress: {
        stage: string;
        mib?: number;
        memory64?: boolean;
        requestedMiB?: number;
        failures?: string[];
        cmdline?: string;
      }) => {
        if (progress.stage === 'memory') {
          memoryMiB = progress.mib ?? 0;
          update(
            'memory',
            progress.failures?.length ? 'warn' : 'ok',
            progress.failures?.length
              ? `${progress.mib} MiB (${progress.requestedMiB} MiB failed: ${progress.failures.join('; ')})`
              : `${progress.mib} MiB ${progress.memory64 ? '64-bit' : '32-bit'}`,
            linuxAt,
          );
        } else if (progress.stage === 'instantiate') {
          update('memory', 'ok', `${memoryMiB} MiB`, linuxAt);
        }
      },
      log: (message: string) => events.onLog(message),
    });
  } catch (error) {
    update('linux', 'fail', messageOf(error));
    const be = error as { stage?: string; message?: string };
    throw new CodBootError(
      'linux',
      `Linux did not start${be?.stage ? ` (${be.stage})` : ''}: ${messageOf(error)}`,
      {
        cause: error,
        hint:
          be?.stage === 'memory'
            ? 'The browser could not allocate the kernel memory. Close other tabs, or set a smaller "mem" in localStorage "cod-unkernel".'
            : undefined,
      },
    );
  }
  if (!memoryMiB) {
    // No memory progress arrived (an SDK that reports differently): settle
    // the step from what the instance says.
    memoryMiB = vm.memoryMiB ?? 0;
    update('memory', memoryMiB ? 'ok' : 'warn', memoryMiB ? `${memoryMiB} MiB` : undefined, linuxAt);
  }
  update('linux', 'ok', undefined, linuxAt);

  // 9. user space: the shell comes up on its own (kwtty over vsock serves
  //    exec/spawn); settle that step when the guest answers, without holding
  //    the boot for it.
  const distroName = distroBlob
    ? (vm.distro?.distro ?? vm.distro?.name ?? 'alpine')
    : null;
  update('userspace', 'active');
  void probeShell(vm, events, distroName);
  // The app catalog (the `apps` and `help` commands, ~/.apps/<id>) is written
  // once the guest answers exec; it waits for the shell rather than blocking
  // the boot like the steps above.
  void syncAppCatalog(vm, events, distroName !== null);
  return {
    vm,
    sdk,
    distroName,
    dataDisk: Boolean(dataDisk),
    memoryMiB,
    bootMs: Date.now() - t0,
  };
}

/** Poll the guest until a program runs (kwtty up), then settle the step. */
async function probeShell(
  vm: UnkernelVm,
  events: BootEvents,
  name: string | null,
): Promise<void> {
  const deadline = Date.now() + 45_000;
  let lastError = '';
  while (Date.now() < deadline) {
    try {
      const result = await vm.exec('/bin/sh', ['-c', 'true'], { timeout: 5_000 });
      if (result.exitCode === 0) {
        events.onStep({
          id: 'userspace',
          state: 'ok',
          detail: name ? `${name} is running` : 'the shell is running',
        });
        return;
      }
      lastError = `exit ${result.exitCode}`;
    } catch (error) {
      lastError = messageOf(error);
    }
    await new Promise((resolve) => setTimeout(resolve, 700));
  }
  events.onStep({
    id: 'userspace',
    state: 'warn',
    detail: `no answer from the shell yet (${lastError}); the console still works`,
  });
}

/**
 * Write the app catalog into the guest (apps.ts): ~/.apps/<id> for every
 * app, and the `help` and `apps` commands in ~/.local/bin. Waits for the
 * shell the way probeShell does (exec/spawn need kwtty up), then syncs; the
 * data disk keeps it, so a later boot rewrites it only when it changed.
 */
async function syncAppCatalog(
  vm: UnkernelVm,
  events: BootEvents,
  hasDistro: boolean,
): Promise<void> {
  // No distro image (the base shell): no apk, no catalog — the Apps window
  // says the machine needs an image.
  if (!hasDistro) {
    events.onStep({
      id: 'apps',
      state: 'warn',
      detail: 'the base shell has no app catalog (boot with an Alpine image)',
    });
    return;
  }
  const deadline = Date.now() + 45_000;
  let lastError = '';
  while (Date.now() < deadline) {
    try {
      const result = await vm.exec('/bin/sh', ['-c', 'true'], { timeout: 5_000 });
      if (result.exitCode === 0) {
        await syncGuestApps(vm, (text) => events.onLog(text));
        events.onStep({
          id: 'apps',
          state: 'ok',
          detail: APPS.map((app) => app.id).join(', '),
        });
        return;
      }
      lastError = `exit ${result.exitCode}`;
    } catch (error) {
      lastError = messageOf(error);
    }
    await new Promise((resolve) => setTimeout(resolve, 700));
  }
  events.onStep({
    id: 'apps',
    state: 'warn',
    detail: `app catalog not written yet (${lastError}); the Apps window tries again`,
  });
}

/**
 * Power the machine off from the host side: flush the disks, then stop.
 * The guest's own `poweroff` needs no help (it ends the instance by itself);
 * this is for the Reboot button, where the guest may be mid-work.
 */
export async function shutdown(vm: UnkernelVm): Promise<void> {
  try {
    await vm.sync({ timeout: 10_000 });
  } catch {
    // best effort
  }
  try {
    await vm.stop({ code: 0, reason: 'cod: powering off' });
  } catch {
    // best effort
  }
}