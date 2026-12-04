<script lang="ts">
  // A terminal attached to the gex machine: a pty stream in, a <pre> out.
  //
  // gex hands back a Pty with `write` (bytes to the program) and a `data`
  // event (bytes from it) — no resize callback in the package's typings, so
  // the window is fixed at the size the shell started with. Output is kept as
  // plain text (the machine's programs are text tools); a stray escape is
  // stripped so the display stays clean.

  import { onMount } from 'svelte';

  type Props = {
    /** The terminal to attach; the machine's shell. */
    pty: {
      write(data: string | Uint8Array): void;
      addEventListener(type: 'data', listener: (event: Event) => void): void;
      removeEventListener(
        type: 'data',
        listener: (event: Event) => void,
      ): void;
    };
    /** What the pty said before this component could attach. */
    initial?: string;
    /** Whether the program behind it is still running. */
    running?: boolean;
    onClose?: () => void;
  };

  let { pty, initial = '', running = false, onClose }: Props = $props();

  const MAX_LINES = 4000;

  const strip = (text: string) =>
    // eslint-disable-next-line no-control-regex
    text.replace(/[\x00-\x08\x0b-\x1f\x7f]/g, '');

  // One decoder for the life of the terminal: a multibyte character split
  // across two pty chunks must not turn into replacement characters.
  const decoder = new TextDecoder();

  // Capturing `initial` once is the point: one terminal instance per shell.
  // svelte-ignore state_referenced_locally
  let output = $state(strip(initial));
  let input = $state('');
  let pre: HTMLPreElement;
  let inputEl: HTMLInputElement;
  let attached = false;

  const onData = (event: Event) => {
    const data = (event as Event & { data?: string | Uint8Array }).data;
    if (data === undefined) return;
    const text =
      typeof data === 'string' ? data : decoder.decode(data, { stream: true });
    const joined = output + strip(text);
    const lines = joined.split('\n');
    output =
      lines.length > MAX_LINES ? lines.slice(lines.length - MAX_LINES).join('\n') : joined;
    // Keep the view at the bottom, as terminals do.
    requestAnimationFrame(() => {
      if (pre) pre.scrollTop = pre.scrollHeight;
    });
  };

  onMount(() => {
    pty.addEventListener('data', onData);
    attached = true;
    inputEl?.focus();
    return () => {
      if (attached) pty.removeEventListener('data', onData);
    };
  });

  const send = (text: string) => {
    if (!text) return;
    pty.write(text);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const key = event.key;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (key === 'Enter') {
      event.preventDefault();
      send(input + '\n');
      input = '';
    } else if (key === 'Backspace') {
      event.preventDefault();
      input = input.slice(0, -1);
    } else if (key === 'ArrowUp' || key === 'ArrowDown') {
      // The shell's own history is not wired (the slim image's sh has none);
      // ignore to keep the caret where the user left it.
      event.preventDefault();
    } else if (key.length === 1) {
      event.preventDefault();
      input += key;
    }
  };
</script>

<div class="gex-term" role="log" aria-label="gex terminal">
  <pre bind:this={pre}>{output}</pre>
  <div class="gex-prompt">
    <input
      bind:this={inputEl}
      type="text"
      value={input}
      placeholder={running ? 'type a command' : 'the program ended'}
      aria-label="command"
      autocomplete="off"
      spellcheck="false"
      disabled={!running}
      oninput={(event) => (input = event.currentTarget.value)}
      onkeydown={onKeyDown}
    />
    <button type="button" onclick={() => onClose?.()} disabled={running}>
      close
    </button>
  </div>
</div>

<style>
  .gex-term {
    display: grid;
    grid-template-rows: 1fr auto;
    height: 100%;
    background: var(--sc-black, #0b0d10);
    color: var(--sc-white, #e8eaed);
    font-family: var(--sc-term-font, 'JetBrains Mono', 'Cascadia Code', monospace);
    font-size: 13px;
  }
  pre {
    margin: 0;
    padding: 10px 12px;
    overflow: auto;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .gex-prompt {
    display: flex;
    gap: 8px;
    padding: 8px 12px;
    border-top: 1px solid color-mix(in srgb, var(--sc-white, #e8eaed) 18%, transparent);
  }
  input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: inherit;
    font: inherit;
  }
  button {
    background: transparent;
    border: 1px solid color-mix(in srgb, var(--sc-white, #e8eaed) 24%, transparent);
    border-radius: 8px;
    color: inherit;
    font: inherit;
    padding: 2px 10px;
    cursor: pointer;
  }
</style>