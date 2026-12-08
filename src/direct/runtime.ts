import {
  connectDirect,
  connectNostr,
  libcurlTransport,
  type PulsarClientConnection,
} from '@abndnce/pulsar-client';
import { libcurl } from 'libcurl.js';
import libcurlWasm from 'libcurl.js/libcurl.wasm';
import type { SpawnSession } from './spawn';

export const PULSAR_PORT = 4393;
export const DEFAULT_TUNNEL = '216.250.119.217';

export type TunnelTarget = {
  mode: 'direct' | 'nostr';
  host?: string;
  code?: string;
};

export type TunnelState = {
  phase: 'idle' | 'runtime' | 'connecting' | 'connected' | 'failed';
  detail: string;
  target?: TunnelTarget;
};

export type RuntimeOptions = {
  session?: SpawnSession;
  uid?: string;
  appWindow?: Window;
  onLog?: (line: string) => void;
  onTunnelState?: (state: TunnelState) => void;
  onRuntimeState?: (state: { phase: string; detail: string }) => void;
};

export type FetchedResponse = {
  status: number;
  statusText: string;
  headers: [string, string][];
  body: Uint8Array;
  url: string;
};

const ANSI_PATTERN = /\u001b\[[0-9;?]*[ -/]*[@-~]/g;

const cleanLine = (line: string) => line.replace(ANSI_PATTERN, '').replace(/\r/g, '');

const parseTunnelLine = (line: string): TunnelTarget | undefined => {
  const clean = cleanLine(line);
  const code = clean.match(/Tunnel code:\s*([a-z0-9]{4,})/i)?.[1];
  if (code) {
    return { mode: 'nostr', code: code.slice(0, 4) };
  }
  const direct = clean.match(/Pulsar Direct ready on\s+([0-9.]+)/i)?.[1];
  if (direct) {
    return { mode: 'direct', host: direct };
  }
  return undefined;
};

const targetLabel = (target: TunnelTarget) =>
  target.mode === 'direct' ? `${target.host}:${PULSAR_PORT}` : `Nostr ${target.code}`;

const targetFromInput = (input: string): TunnelTarget => {
  const value = input.trim();
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(value)) {
    return { mode: 'direct', host: value };
  }
  return { mode: 'nostr', code: value.replace(/^pulsar/i, '').slice(0, 4) };
};

const sameTarget = (a?: TunnelTarget, b?: TunnelTarget) => {
  if (!a || !b || a.mode !== b.mode) return false;
  return a.mode === 'direct' ? a.host === b.host : a.code === b.code;
};

const stripHopHeaders = (headers: [string, string][]) =>
  headers.filter(([name]) => {
    const lower = name.toLowerCase();
    return ![
      'content-encoding',
      'content-length',
      'transfer-encoding',
      'connection',
      'keep-alive',
      'upgrade',
      'content-security-policy',
      'content-security-policy-report-only',
      'x-frame-options',
      'frame-options',
      'cross-origin-opener-policy',
      'cross-origin-embedder-policy',
      'cross-origin-resource-policy',
    ].includes(lower);
  });

/**
 * CodeHS-side Pulsar server.
 *
 * This is the part original Cod supplied through scalinghub: the browser tab
 * is only a client, while the CodeHS container provides a real runtime. The
 * server starts Pulsar's Nostr mode when direct UDP is not available, prints a
 * four-character code, and this function hands that code to the client.
 */
export async function startCodeHsTunnel(
  session: SpawnSession,
  onLog: (line: string) => void,
  timeoutMs = 120_000,
): Promise<TunnelTarget> {
  const script = String.raw`set -eu
mkdir -p /tmp/cod-pulsar
cd /tmp/cod-pulsar
if [ ! -x pulsar-server ]; then
  echo "Downloading Pulsar tunnel server..."
  curl -fsSL --retry 2 --max-time 90 -o pulsar-server \
    https://github.com/abndnce/pulsar/releases/latest/download/pulsar-server-linux-x64
  chmod +x pulsar-server
fi
exec ./pulsar-server
`;

  onLog('Starting Pulsar in the CodeHS runtime…');
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('CodeHS file transfer timed out')), 20_000);
    session.transfer({ 'run.sh': script }).then(resolve, reject).finally(() => clearTimeout(timer));
  });

  return await new Promise<TunnelTarget>((resolve, reject) => {
    let settled = false;
    let timeout = 0;
    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      fn();
    };

    let outputTail = '';
    session.setOutputHandler((_stream, data, id) => {
      if (id && id !== 'cod-pulsar') return;
      outputTail = (outputTail + String(data ?? '')).slice(-16_384);
      for (const line of outputTail.split('\n')) {
        const clean = cleanLine(line).trim();
        if (!clean) continue;
        onLog(clean);
        const target = parseTunnelLine(clean);
        if (target) {
          finish(() => resolve(target));
        }
      }
      outputTail = outputTail.slice(outputTail.lastIndexOf('\n') + 1);
    });

    timeout = setTimeout(() => {
      finish(() => reject(new Error('Timed out waiting for the CodeHS Pulsar server')));
    }, timeoutMs) as unknown as number;

    try {
      const running = session.spawnCommand('cod-pulsar', 'bash run.sh', {
        type: 'echopty',
      });
      void running?.catch((error) => {
        finish(() => reject(error instanceof Error ? error : new Error(String(error))));
      });
    } catch (error) {
      finish(() => reject(error instanceof Error ? error : new Error(String(error))));
    }
  });
}

export class DirectRuntime {
  private connection?: PulsarClientConnection;
  private target?: TunnelTarget;
  private libcurlReady?: Promise<void>;
  private libcurlSession?: InstanceType<typeof libcurl.HTTPSession>;
  private transportConfigured = false;
  private connectPromise?: Promise<void>;
  private disposed = false;

  constructor(private options: RuntimeOptions = {}) {}

  private log(line: string) {
    this.options.onLog?.(line);
  }

  private tunnelState(state: TunnelState) {
    this.options.onTunnelState?.(state);
  }

  private runtimeState(phase: string, detail: string) {
    this.options.onRuntimeState?.({ phase, detail });
  }

  get connected() {
    return (
      this.connection?.pc.connectionState === 'connected' &&
      this.connection.keepalive.readyState === 'open'
    );
  }

  private async ensureLibcurl() {
    if (!this.libcurlReady) {
      this.libcurlReady = (async () => {
        this.runtimeState('loading', 'Loading libcurl.wasm');
        await libcurl.load_wasm(libcurlWasm);
      })();
    }
    try {
      await this.libcurlReady;
    } catch (error) {
      this.libcurlReady = undefined;
      throw error;
    }
  }

  private configureTransport() {
    if (this.transportConfigured) return;
    if (!this.connection) throw new Error('Pulsar is not connected');
    const factory = libcurlTransport(this.connection.pc);
    libcurl.transport = ((url: string) => factory(url)) as unknown as typeof WebSocket;
    libcurl.set_websocket('wss://pulsar-tunnel.local/');
    this.transportConfigured = true;
  }

  private disposeConnection() {
    this.transportConfigured = false;
    if (this.connection) {
      void this.connection.close().catch(() => {});
    }
    this.connection = undefined;
    if (this.libcurlSession) {
      this.libcurlSession.close();
      this.libcurlSession = undefined;
    }
  }

  async connect(target: TunnelTarget) {
    if (this.disposed) throw new Error('Cod is closed');
    if (this.connected && sameTarget(this.target, target)) return;
    if (this.connectPromise && sameTarget(this.target, target)) {
      return this.connectPromise;
    }

    const attempt = (async () => {
      this.tunnelState({
        phase: 'connecting',
        detail: `Connecting to ${targetLabel(target)}…`,
        target,
      });
      this.disposeConnection();
      this.target = target;

      const connection =
        target.mode === 'direct'
          ? await connectDirect(target.host!, PULSAR_PORT)
          : await connectNostr(target.code);
      this.connection = connection;

      connection.pc.addEventListener('connectionstatechange', () => {
        if (this.connection !== connection) return;
        if (['failed', 'disconnected', 'closed'].includes(connection.pc.connectionState)) {
          this.disposeConnection();
          this.tunnelState({
            phase: 'failed',
            detail: 'Pulsar connection lost',
            target,
          });
        }
      });

      this.configureTransport();
      this.tunnelState({
        phase: 'connected',
        detail: `Pulsar connected through ${targetLabel(target)}`,
        target,
      });
    })();

    this.connectPromise = attempt;
    try {
      await attempt;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.disposeConnection();
      this.tunnelState({ phase: 'failed', detail: message, target });
      throw error;
    } finally {
      if (this.connectPromise === attempt) this.connectPromise = undefined;
    }
  }

  async start(input?: string) {
    await this.ensureLibcurl();
    if (input?.trim()) {
      await this.connect(targetFromInput(input));
      return;
    }
    if (this.options.session) {
      try {
        this.runtimeState('runtime', 'Starting Pulsar in the CodeHS runtime…');
        const target = await startCodeHsTunnel(this.options.session, (line) => this.log(line));
        this.log(`CodeHS supplied Pulsar ${targetLabel(target)}`);
        this.runtimeState('connecting', `CodeHS supplied Pulsar ${targetLabel(target)}`);
        await this.connect(target);
        return;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        this.log(`CodeHS Pulsar unavailable: ${message}`);
      }
    }
    this.log(`Trying the public Pulsar tunnel at ${DEFAULT_TUNNEL}`);
    this.runtimeState('connecting', `Trying public Pulsar at ${DEFAULT_TUNNEL}`);
    await this.connect({ mode: 'direct', host: DEFAULT_TUNNEL });
  }

  private getSession() {
    if (!this.libcurlSession) {
      this.libcurlSession = new libcurl.HTTPSession({ enable_cookies: true });
    }
    return this.libcurlSession;
  }

  async request(
    url: string,
    init: {
      method?: string;
      headers?: [string, string][];
      body?: ArrayBuffer;
      signal?: AbortSignal;
    } = {},
  ): Promise<FetchedResponse> {
    if (!/^https?:$/.test(new URL(url).protocol)) {
      throw new Error('Only HTTP and HTTPS requests are supported');
    }
    await this.ensureLibcurl();
    if (!this.connected) throw new Error('Pulsar is not connected');
    this.configureTransport();

    const method = (init.method ?? 'GET').toUpperCase();
    const response = await this.getSession().fetch(url, {
      method,
      headers: init.headers,
      body: method === 'GET' || method === 'HEAD' ? undefined : init.body,
      redirect: 'follow',
      signal: init.signal,
    });
    const body = new Uint8Array(await response.arrayBuffer());
    return {
      status: response.status,
      statusText: response.statusText,
      headers: stripHopHeaders(
        Array.isArray(response.raw_headers)
          ? response.raw_headers
          : [...response.headers],
      ),
      body,
      url: response.url || url,
    };
  }

  dispose() {
    this.disposed = true;
    this.disposeConnection();
  }
}
