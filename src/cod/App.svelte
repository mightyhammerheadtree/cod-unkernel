<script lang="ts">
  import { onMount } from 'svelte';
  import cod from '../assets/cod-animation.webp';

  type ZeroKMessage = {
    source?: string;
    type?: 'status' | 'ready' | 'error';
    status?: string;
    message?: string;
  };

  let status = $state('Starting Cod');
  let ready = $state(false);
  let revealed = $state(false);
  let failed = $state<string | null>(null);
  let frame: HTMLIFrameElement | undefined = $state();
  const lines = $state<{ text: string; state: 'ok' | 'pending' | 'bad' }[]>([
    { text: 'Starting Cod', state: 'ok' },
  ]);

  const addLine = (text: string, state: 'ok' | 'pending' | 'bad' = 'pending') => {
    if (lines.some((line) => line.text === text)) return;
    lines.push({ text, state });
  };

  const finish = (text: string) => {
    const line = lines.find((line) => line.text === text);
    if (line) line.state = 'ok';
  };

  const retry = () => {
    failed = null;
    ready = false;
    revealed = false;
    status = 'Restarting 0K';
    lines.splice(0, lines.length, { text: 'Restarting 0K', state: 'pending' });
    if (frame) frame.src = './0k/index.html';
  };

  onMount(() => {
    addLine('Loading 0K');

    const onMessage = (event: MessageEvent<ZeroKMessage>) => {
      if (event.origin !== location.origin) return;
      if (frame && event.source !== frame.contentWindow) return;
      const data = event.data;
      if (!data || data.source !== '0k') return;

      if (data.type === 'status' && data.status) {
        status = data.status;
        addLine(data.status);
      } else if (data.type === 'ready') {
        finish('Loading 0K');
        for (const line of lines) if (line.state === 'pending') line.state = 'ok';
        status = '0K is running';
        ready = true;
        addLine('0K is running', 'ok');
        setTimeout(() => (revealed = true), 350);
      } else if (data.type === 'error') {
        failed = data.message ?? '0K failed to start';
        addLine(failed, 'bad');
      }
    };

    window.addEventListener('message', onMessage);
    const slow = setTimeout(() => {
      if (!ready) addLine('Still loading — 0K may be fetching its assets');
    }, 20_000);

    return () => {
      window.removeEventListener('message', onMessage);
      clearTimeout(slow);
    };
  });
</script>

<iframe
  bind:this={frame}
  class="cod-frame"
  src="./0k/index.html"
  title="0K web browser"
  allow="clipboard-read; clipboard-write; fullscreen"
></iframe>

<div class="cod-boot" class:done={revealed}>
  <div class="cod-boot-card">
    <img class="cod-mark" src={cod} alt="" />
    <h1 class="cod-title">Cod</h1>
    <p class="cod-subtitle">
      A web browser that boots in this tab. Powered by
      <a href="https://github.com/abndnce/0k" target="_blank" rel="noreferrer">0K</a> —
      no Linux, no Wisp, no shared memory. Just a hosted page, a service worker,
      and a tunnel.
    </p>

    <ul class="cod-log">
      {#each lines as line (line.text)}
        <li>
          <span class={line.state}>
            {line.state === 'ok' ? '[ok]' : line.state === 'bad' ? '[fail]' : '[..]'}
          </span>
          <span>{line.text}</span>
        </li>
      {/each}
    </ul>

    <div class="cod-progress" class:ready></div>

    {#if failed}
      <p class="cod-error">{failed}</p>
      <div class="cod-actions">
        <button type="button" onclick={retry}>Restart 0K</button>
        <a href="./0k/index.html" target="_blank" rel="noreferrer">Open 0K directly</a>
      </div>
    {/if}
  </div>
</div>

<div class="cod-badge" class:visible={revealed}>
  <span>Cod · {ready ? '0K running' : status}</span>
  <a href="./0k/index.html" target="_blank" rel="noreferrer">0K</a>
</div>