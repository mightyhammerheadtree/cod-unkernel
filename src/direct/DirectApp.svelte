<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import {
    DirectRuntime,
    type FetchedResponse,
    type TunnelState,
  } from './runtime';
  import { buildDocument, resourceUrls } from './document';
  import type { SpawnSession } from './spawn';

  type Props = {
    appWindow: Window;
    session?: SpawnSession;
    uid?: string;
    initialInput?: string;
    testRequest?: (
      url: string,
      init: {
        method?: string;
        headers?: [string, string][];
        body?: ArrayBuffer;
        signal?: AbortSignal;
      },
    ) => Promise<FetchedResponse>;
  };

  let { appWindow, session, uid, initialInput, testRequest }: Props = $props();

  const home = $state({
    title: 'Cod',
    subtitle: 'A Pulsar client in this tab. The CodeHS runtime supplies the tunnel.',
  });

  let runtime: DirectRuntime | undefined;
  let tunnel = $state<TunnelState>({ phase: 'idle', detail: 'Starting…' });
  let runtimePhase = $state('starting');
  let runtimeDetail = $state('Preparing CodeHS runtime…');
  let logs = $state<string[]>([]);
  let urlInput = $state('https://example.com');
  let currentUrl = $state('');
  let srcdoc = $state('');
  let loading = $state(false);
  let error = $state('');
  let history = $state<string[]>([]);
  let historyIndex = $state(-1);
  let frame: HTMLIFrameElement | undefined = $state();
  let customTunnel = $state('');
  let showSettings = $state(false);
  let directText = $state('');
  let directImage = $state('');
  let started = false;
  let testFetch: typeof testRequest = $state(undefined);

  const addLog = (line: string) => {
    logs = [...logs.slice(-79), line];
  };

  const normalizeUrl = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^[\w-]+(\.[\w-]+)+([/:?#]|$)/.test(trimmed)) return `https://${trimmed}`;
    return `https://duckduckgo.com/?q=${encodeURIComponent(trimmed)}`;
  };

  const base64ToBytes = (value: string) => {
    const binary = atob(value);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  };

  const bytesToBase64 = (bytes: Uint8Array) => {
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  };

  const request = async (
    url: string,
    init: {
      method?: string;
      headers?: [string, string][];
      body?: ArrayBuffer;
      signal?: AbortSignal;
    } = {},
  ) => {
    if (testFetch) return testFetch(url, init);
    if (!runtime) throw new Error('Pulsar runtime is not ready');
    return runtime.request(url, init);
  };

  const resourceContentType = (response: FetchedResponse, url: string) => {
    const header = response.headers.find(([key]) => key.toLowerCase() === 'content-type')?.[1];
    if (header) return header.split(';')[0].trim();
    if (/\.css(?:$|[?#])/i.test(url)) return 'text/css';
    if (/\.js(?:$|[?#])/i.test(url)) return 'text/javascript';
    if (/\.svg(?:$|[?#])/i.test(url)) return 'image/svg+xml';
    return 'application/octet-stream';
  };

  const loadResources = async (html: string, url: string) => {
    const urls = resourceUrls(html, url).slice(0, 36);
    const resources = new Map<string, { body: Uint8Array; contentType: string }>();
    let index = 0;
    const worker = async () => {
      while (index < urls.length) {
        const resourceUrl = urls[index++];
        try {
          const response = await request(resourceUrl);
          if (response.status >= 400 || response.body.byteLength > 3_000_000) continue;
          resources.set(resourceUrl, {
            body: response.body,
            contentType: resourceContentType(response, resourceUrl),
          });
        } catch {
          // Leave that resource on its original URL; the rest of the page can
          // still render.
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(6, urls.length) }, worker));
    return resources;
  };

  const navigate = async (
    rawUrl: string,
    method = 'GET',
    body?: string,
    push = true,
  ) => {
    const url = normalizeUrl(rawUrl);
    if (!url) return;
    loading = true;
    error = '';
    directText = '';
    directImage = '';
    currentUrl = url;
    urlInput = url;
    if (push) {
      history = [...history.slice(0, historyIndex + 1), url];
      historyIndex = history.length - 1;
    }

    try {
      const headers: [string, string][] = [];
      let requestBody: ArrayBuffer | undefined;
      if (method !== 'GET' && body !== undefined) {
        headers.push(['content-type', 'application/x-www-form-urlencoded']);
        requestBody = new TextEncoder().encode(body).buffer;
      }
      const response = await request(url, { method, headers, body: requestBody });
      const contentType = response.headers.find(([key]) => key.toLowerCase() === 'content-type')?.[1] ?? '';
      if (contentType.includes('text/html') || contentType.includes('application/xhtml')) {
        const html = new TextDecoder().decode(response.body);
        const resources = await loadResources(html, response.url || url);
        srcdoc = buildDocument(html, response.url || url, resources);
      } else if (contentType.startsWith('image/')) {
        directImage = `data:${contentType};base64,${bytesToBase64(response.body)}`;
        srcdoc = '';
      } else {
        directText = new TextDecoder().decode(response.body);
        srcdoc = '';
      }
      if (response.status >= 400) {
        error = `${response.status} ${response.statusText}`;
      }
    } catch (cause) {
      error = cause instanceof Error ? cause.message : String(cause);
    } finally {
      loading = false;
    }
  };

  const onMessage = (event: MessageEvent) => {
    if (!frame || event.source !== frame.contentWindow) return;
    const data = event.data;
    if (!data || data.source !== 'cod-direct') return;
    if (data.type === 'navigate') {
      void navigate(data.url, data.method || 'GET', data.body);
      return;
    }
    if (data.type !== 'fetch' || typeof data.id !== 'string') return;
    void (async () => {
      try {
        const body = typeof data.body === 'string' ? base64ToBytes(data.body).buffer : undefined;
        const response = await request(data.url, {
          method: data.method,
          headers: Array.isArray(data.headers) ? data.headers : [],
          body,
        });
        if (response.body.byteLength > 12_000_000) {
          throw new Error('Response is too large for the in-tab bridge');
        }
        frame?.contentWindow?.postMessage(
          {
            source: 'cod-direct-response',
            id: data.id,
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
            body: bytesToBase64(response.body),
            url: response.url,
          },
          '*',
        );
      } catch (cause) {
        frame?.contentWindow?.postMessage(
          {
            source: 'cod-direct-response',
            id: data.id,
            error: cause instanceof Error ? cause.message : String(cause),
          },
          '*',
        );
      }
    })();
  };

  const start = async () => {
    if (started) return;
    started = true;
    runtime = new DirectRuntime({
      session: testFetch ? undefined : session,
      uid,
      appWindow,
      onLog: addLog,
      onTunnelState: (state) => (tunnel = state),
      onRuntimeState: ({ phase, detail }) => {
        runtimePhase = phase;
        runtimeDetail = detail;
      },
    });
    (appWindow as typeof appWindow & { __codDirect?: unknown }).__codDirect = {
      runtime,
      navigate,
      setTestTransport(fn: typeof testRequest) {
        testFetch = fn;
      },
    };
    try {
      if (testFetch) {
        tunnel = { phase: 'connected', detail: 'Test transport (Pulsar mocked)' };
        runtimePhase = 'ready';
        runtimeDetail = 'Local test transport';
        return;
      }
      await runtime.start(customTunnel || undefined);
      runtimePhase = 'ready';
      runtimeDetail = 'Ready';
    } catch (cause) {
      runtimePhase = 'failed';
      runtimeDetail = cause instanceof Error ? cause.message : String(cause);
      addLog(runtimeDetail);
    }
  };

  const reconnect = async () => {
    if (!runtime) return;
    error = '';
    try {
      await runtime.connect(
        customTunnel.trim()
          ? /^\d{1,3}(?:\.\d{1,3}){3}$/.test(customTunnel.trim())
            ? { mode: 'direct', host: customTunnel.trim() }
            : { mode: 'nostr', code: customTunnel.trim().replace(/^pulsar/i, '').slice(0, 4) }
          : { mode: 'direct', host: '216.250.119.217' },
      );
    } catch (cause) {
      error = cause instanceof Error ? cause.message : String(cause);
    }
  };

  const back = () => {
    if (historyIndex <= 0) return;
    historyIndex--;
    void navigate(history[historyIndex], 'GET', undefined, false);
  };

  const forward = () => {
    if (historyIndex >= history.length - 1) return;
    historyIndex++;
    void navigate(history[historyIndex], 'GET', undefined, false);
  };

  onMount(() => {
    if (initialInput) urlInput = initialInput;
    testFetch = testRequest;
    appWindow.addEventListener('message', onMessage);
    void start();
  });

  onDestroy(() => {
    appWindow.removeEventListener('message', onMessage);
    runtime?.dispose();
  });

  const phaseClass = (phase: string) =>
    phase === 'connected' || phase === 'ready'
      ? 'ok'
      : phase === 'failed'
        ? 'bad'
        : 'pending';
</script>

<div class="direct-shell">
  <header class="toolbar">
    <button class="icon" onclick={back} disabled={historyIndex <= 0} aria-label="Back">←</button>
    <button class="icon" onclick={forward} disabled={historyIndex >= history.length - 1} aria-label="Forward">→</button>
    <button class="icon" onclick={() => navigate(currentUrl || urlInput)} disabled={loading} aria-label="Reload">↻</button>
    <form
      class="address"
      onsubmit={(event) => {
        event.preventDefault();
        void navigate(urlInput);
      }}
    >
      <input bind:value={urlInput} spellcheck="false" autocomplete="off" aria-label="Address" />
    </form>
    <button class="icon" onclick={() => (showSettings = !showSettings)} aria-label="Settings">⚙</button>
  </header>

  <div class="statusline">
    <span class={phaseClass(tunnel.phase)}>{tunnel.detail}</span>
    {#if loading}<span class="pending">Loading…</span>{/if}
  </div>

  {#if showSettings}
    <section class="settings">
      <h2>CodeHS runtime</h2>
      <p><b>{uid ? `Container ${uid}` : 'No CodeHS container'}</b> · {runtimeDetail}</p>
      <p>Pulsar server logs:</p>
      <pre>{logs.slice(-14).join('\n')}</pre>
      <label>
        Use a different tunnel
        <input bind:value={customTunnel} placeholder="IP or 4-character Nostr code" />
      </label>
      <button onclick={reconnect}>Connect</button>
    </section>
  {/if}

  <main>
    {#if error}
      <div class="error">{error}</div>
    {/if}
    {#if srcdoc}
      <iframe
        bind:this={frame}
        class="page"
        title="Cod page"
        sandbox="allow-scripts allow-forms allow-modals allow-popups allow-downloads"
        {srcdoc}
      ></iframe>
    {:else if directImage}
      <div class="nonhtml"><img src={directImage} alt="Proxied resource" /></div>
    {:else if directText}
      <pre class="nonhtml text">{directText}</pre>
    {:else}
      <section class="home">
        <div class="mark">Cod</div>
        <h1>{home.title}</h1>
        <p>{home.subtitle}</p>
        <ol>
          <li class={phaseClass(runtimePhase)}>{runtimeDetail}</li>
          <li class={phaseClass(tunnel.phase)}>{tunnel.detail}</li>
        </ol>
        <p class="hint">Type a URL above. This version runs without a service worker: Pulsar and libcurl do the network work, then Cod renders the response in this tab.</p>
      </section>
    {/if}
  </main>
</div>

<style>
  :global(html), :global(body) {
    margin: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #04110b;
    color: #d7ffe9;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }
  .direct-shell {
    display: grid;
    grid-template-rows: auto auto 1fr;
    width: 100%;
    height: 100%;
  }
  .toolbar {
    display: flex;
    gap: 0.45rem;
    padding: 0.55rem;
    background: #081b12;
    border-bottom: 1px solid #173c2a;
  }
  .address {
    flex: 1;
    min-width: 0;
  }
  .address input, .settings input {
    box-sizing: border-box;
    width: 100%;
    padding: 0.55rem 0.75rem;
    border: 1px solid #2c6b4f;
    border-radius: 0.55rem;
    outline: none;
    background: #04110b;
    color: #caffdb;
    font: inherit;
    font-size: 0.8rem;
  }
  .address input:focus, .settings input:focus {
    border-color: #07ffa2;
  }
  .icon {
    width: 2.35rem;
    border: 1px solid #2c6b4f;
    border-radius: 0.55rem;
    background: transparent;
    color: #caffdb;
    font: inherit;
    cursor: pointer;
  }
  .icon:disabled { opacity: 0.35; cursor: default; }
  .statusline {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    min-height: 1.6rem;
    padding: 0.25rem 0.75rem;
    background: #06160e;
    color: #81b69f;
    font-size: 0.7rem;
  }
  .ok { color: #07ffa2; }
  .bad { color: #ff716c; }
  .pending { color: #81b69f; }
  main { position: relative; min-height: 0; }
  .page { width: 100%; height: 100%; border: 0; background: white; }
  .home {
    max-width: 42rem;
    margin: 0 auto;
    padding: 3rem 1.5rem;
  }
  .mark {
    display: grid;
    place-items: center;
    width: 4.5rem;
    height: 4.5rem;
    margin-bottom: 1rem;
    border-radius: 1rem;
    background: #07ffa2;
    color: #003627;
    font-size: 1.5rem;
    font-weight: 800;
  }
  h1 { margin: 0 0 0.5rem; font-size: 2rem; }
  .home p { color: #81b69f; line-height: 1.6; }
  .home ol { display: grid; gap: 0.5rem; padding-left: 1.4rem; font-size: 0.8rem; }
  .hint { margin-top: 2rem; font-size: 0.75rem; }
  .error {
    position: absolute;
    z-index: 2;
    right: 0.75rem;
    bottom: 0.75rem;
    left: 0.75rem;
    padding: 0.65rem 0.8rem;
    border: 1px solid #ff716c;
    border-radius: 0.5rem;
    background: rgb(40 5 5 / 92%);
    color: #ffaaa5;
    font-size: 0.75rem;
    overflow-wrap: anywhere;
  }
  .settings {
    position: absolute;
    z-index: 4;
    top: 5.8rem;
    right: 0.75rem;
    width: min(32rem, calc(100% - 1.5rem));
    padding: 1rem;
    border: 1px solid #2c6b4f;
    border-radius: 0.75rem;
    background: #081b12;
    box-shadow: 0 1rem 3rem rgb(0 0 0 / 45%);
  }
  .settings h2 { margin: 0 0 0.5rem; font-size: 0.95rem; }
  .settings p { color: #81b69f; font-size: 0.72rem; line-height: 1.5; }
  .settings pre {
    max-height: 10rem;
    overflow: auto;
    padding: 0.5rem;
    background: #04110b;
    color: #81b69f;
    font-size: 0.65rem;
    white-space: pre-wrap;
  }
  .settings label { display: grid; gap: 0.4rem; font-size: 0.72rem; }
  .settings button {
    margin-top: 0.6rem;
    padding: 0.45rem 0.8rem;
    border: 1px solid #2c6b4f;
    border-radius: 0.5rem;
    background: transparent;
    color: #caffdb;
    font: inherit;
    cursor: pointer;
  }
  .nonhtml { width: 100%; height: 100%; overflow: auto; background: #fff; }
  .nonhtml img { display: block; max-width: 100%; margin: auto; }
  .nonhtml.text {
    box-sizing: border-box;
    margin: 0;
    padding: 1rem;
    color: #10231a;
    background: #f4fff8;
    font: 0.8rem/1.5 ui-monospace, monospace;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
</style>
