<script lang="ts">
  import cod from '../assets/cod-animation.webp';
  import TerminalWindow from './TerminalWindow.svelte';
  import {
    type TerminalLine,
    type TerminalWindow as TerminalWindowModel,
  } from './terminal';
  import {
    BOOT_STEPS,
    CodBootError,
    DEFAULT_WISP_SERVERS,
    UNKERNEL_VERSION,
    bootUnkernel,
    formatMiB,
    readConfig,
    shutdown,
    type BootResult,
    type BootStepId,
    type CodUnkernelConfig,
    type DisplayMode,
    type SdkLike,
    type StepState,
    type UnkernelPty,
    type UnkernelVm,
  } from './unkernel';

  import {
    APPS,
    WRAP_SH,
    probeAppStates,
    syncGuestApps,
    type CodApp,
  } from './apps';

  import GexTerminal from './GexTerminal.svelte';
  import {
    GEX_HOST_MOUNT,
    GEX_TREE_STORE,
    GEX_UPLOAD_DIR,
    bootGexMachine,
    checkGexSupport,
    describeCompat,
    gexBlocker,
    gexMachine,
    mountHostDirectory,
    uploadFiles,
    CodGexError,
    type GexMachine,
    type GexShell,
    type UploadedFile,
  } from './gex';

  type Props = {
    appWindow: Window;
  };

  let { appWindow }: Props = $props();

  const CONSOLE_ID = 'console';
  const BOOT_TASK_ID = 'task-boot';
  const MAX_SHELLS = 9;
  /** This load's config (localStorage `cod-unkernel`), read once. */
  // svelte-ignore state_referenced_locally
  const config: CodUnkernelConfig = readConfig(appWindow);

  type Phase = 'booting' | 'running' | 'off' | 'error';
  type StepView = { state: StepState; detail?: string; ms?: number };
  type ExitInfo = { code: number; reason: string; kind: string };

  function makeSteps(): Record<BootStepId, StepView> {
    const out = {} as Record<BootStepId, StepView>;
    for (const step of BOOT_STEPS) out[step.id] = { state: 'pending' };
    return out;
  }

  const consoleTitle = (name: string | null): string =>
    name === 'alpine' ? 'Alpine' : (name ?? 'Shell');

  const hostOf = (url: string): string => {
    try {
      return new URL(url).host;
    } catch {
      return url;
    }
  };

  let phase = $state<Phase>('booting');
  let steps = $state<Record<BootStepId, StepView>>(makeSteps());
  let bootInfo = $state<{
    ms: number;
    distro: string | null;
    memoryMiB: number;
    dataDisk: boolean;
  } | null>(null);
  let bootError = $state<{
    title: string;
    message: string;
    problems: string[];
    hint?: string;
  } | null>(null);
  let exitInfo = $state<ExitInfo | null>(null);
  let bootScreenGone = $state(false);
  let systemOpen = $state(false);

  let terminals = $state<TerminalWindowModel[]>([]);
  let terminalOpen = $state(false);
  let activeTerminalTab = $state('tasks');

  // The display window (the guest's /dev/fb0), shown while a program draws.
  let displayMode = $state<DisplayMode | null>(null);
  let displayOpen = $state(false);
  let displayPos = $state({ x: -1, y: -1 });
  let displayRenderFailed = $state(false);
  let displayCanvasEl = $state<HTMLCanvasElement | undefined>(undefined);
  let dragState: { dx: number; dy: number } | undefined;

  // The Apps window (unkernel.dev's launcher model, scoped to this machine):
  // the catalog in src/cod/apps.ts, written into the guest at boot.
  let appsOpen = $state(false);
  let appStates = $state<Record<string, boolean>>({});
  /** The id being installed in the guest right now, if any. */
  let installingId = $state<string | null>(null);
  let appInstallError = $state<string | null>(null);

  // The gex window: a second machine in the tab (see gex.ts). gex boots on
  // its own — it is the page's System, beside the guest, not inside it.
  let gexOpen = $state(false);
  let gexPhase: 'idle' | 'booting' | 'running' | 'failed' = $state('idle');
  let gexError = $state<{ message: string; problems: string[]; hint?: string } | null>(null);
  let gexLogs = $state<string[]>([]);
  let gexProgress = $state<{ loaded: number; total: number } | null>(null);
  let gexMachineRef = $state<GexMachine | null>(gexMachine());
  let gexArch = $state<string | null>(null);
  let gexShellRef = $state<GexShell | null>(null);
  let gexShellRunning = $state(false);
  /** Files brought from this device into the machine, and the folder (if
   *  any) mounted read-only at /mnt/host. */
  let gexUploads = $state<UploadedFile[]>([]);
  let gexMountName = $state<string | null>(null);
  let gexFileBusy = $state(false);

  const gexBlockerNow = gexBlocker();
  const hasFolderPicker =
    typeof (globalThis as { showDirectoryPicker?: unknown })
      .showDirectoryPicker === 'function';

  // Engine state: not UI, no reactivity needed (except the label source).
  let vm: UnkernelVm | null = null;
  let sdk: SdkLike | null = null;
  let distroName = $state<string | null>(null);
  const ptys = new Map<string, UnkernelPty>();
  let displayImageData: ImageData | null = null;
  let bootStarted = false;

  const messageOf = (error: unknown): string =>
    error instanceof Error ? error.message : String(error);

  const stepList = $derived(
    BOOT_STEPS.map((step) => ({ ...step, ...steps[step.id] })),
  );

  const machineLabel = $derived(
    phase === 'running'
      ? consoleTitle(distroName)
      : phase === 'booting'
        ? 'Booting…'
        : phase === 'off'
          ? 'Powered off'
          : 'Failed',
  );

  const netLabel = $derived(() => {
    if (config.net === false) return 'off (no network device)';
    if (config.wisp && config.wisp.length === 0)
      return 'off (no network device)';
    return config.wisp?.length
      ? `Wisp: ${config.wisp.map(hostOf).join(', ')}`
      : 'Wisp: the project defaults';
  });

  const formatMs = (ms?: number): string => {
    if (ms === undefined) return '';
    return ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${ms} ms`;
  };

  const shellsCount = () =>
    terminals.filter(
      (terminal) => terminal.kind === 'terminal' && terminal.id !== CONSOLE_ID,
    ).length;

  // ---- apps ----------------------------------------------------------------

  const appTileState = (app: CodApp): string => {
    if (installingId === app.id) return 'installing';
    if (!app.installed) return 'ready';
    return appStates[app.id] === false ? 'not installed' : 'ready';
  };



  /** The install state of every app (null: the machine is not running). */
  const refreshAppStates = async (): Promise<Record<string, boolean> | null> => {
    if (!vm || phase !== 'running') return null;
    const states = await probeAppStates(vm);
    if (states) appStates = states;
    return states;
  };

  /**
   * Install an app and open it: a Terminal tab on WRAP_SH (the site's), so
   * the run shows its install and the app's own output, and the shell stays
   * when it ends (./run.sh runs it again).
   */
  const launchApp = async (app: CodApp) => {
    if (!vm || phase !== 'running' || installingId) return;
    // The catalog may not be written yet (the boot's apps step can warn):
    // write it now, so the tab finds ~/.apps/<id>.
    if (distroName) {
      try {
        await syncGuestApps(vm, (text) =>
          appendTerminal(BOOT_TASK_ID, 'stdout', text.endsWith('\n') ? text : `${text}\n`),
        );
      } catch (error) {
        appInstallError = `Writing the app catalog failed: ${messageOf(error)}`;
        return;
      }
    }
    if (config.net === false || (config.wisp && config.wisp.length === 0)) {
      appInstallError = `${app.title} needs the network (it fetches what it installs), and this machine booted without one. Set "wisp" in localStorage "cod-unkernel", or boot with the defaults.`;
      return;
    }
    appInstallError = null;
    installingId = app.id;
    const id = `app-${app.id}`;
    // A tab already open for this app: bring it up, do not restart it.
    const existing = terminals.find((terminal) => terminal.id === id);
    if (existing) {
      if (existing.running) {
        installingId = null;
        terminalOpen = true;
        activeTerminalTab = id;
        return;
      }
      closeTab(id);
    }
    terminals = [
      ...terminals,
      {
        id,
        title: app.title,
        kind: 'terminal',
        running: true,
        started: true,
        failed: false,
        collapsed: false,
        lines: [
          {
            stream: 'system' as const,
            text: `Starting the ${app.title} app… (the tab runs ~/.apps/${app.id}/run.sh)\n`,
          },
        ],
      },
    ];
    activeTerminalTab = id;
    terminalOpen = true;
    try {
      // sh -l, so run.sh gets the login environment (PATH, the apk hooks);
      // the site passes the home-relative dir as $1 and the display as $2
      // (launcher.ts start()).
      const pty = await vm.spawn('/bin/sh', ['-lc', WRAP_SH, 'sh', `.apps/${app.id}`, app.id], {
        cols: 132,
        rows: 34,
      });
      ptys.set(id, pty);
      void pumpPty(id, pty);
      appWindow.setTimeout(syncTerminalSize, 50);
    } catch (error) {
      markTerminalFinished(id, true, `\nCould not start ${app.title}: ${messageOf(error)}\n`);
      appInstallError = messageOf(error);
    } finally {
      installingId = null;
      void refreshAppStates();
    }
  };

  const removeApp = async (app: CodApp) => {
    if (!vm || phase !== 'running') return;
    appInstallError = null;
    try {
      const r = await vm.exec('/bin/sh', ['-c', `rm -rf "$HOME/.apps/${app.id}"`], {
        timeout: 15_000,
      });
      if (r.exitCode !== 0)
        throw new Error((r.stderr || r.stdout).trim() || `exit ${r.exitCode}`);
      closeTab(`app-${app.id}`);
      await refreshAppStates();
    } catch (error) {
      appInstallError = `Removing ${app.id} failed: ${messageOf(error)}`;
    }
  };

  // ---- gex -----------------------------------------------------------------

  const appendGexLog = (text: string) => {
    gexLogs = [...gexLogs.slice(-199), text];
  };

  /** Boot the page's gex machine and open a shell on it. One machine per
   *  page for its life: starting again needs a reload (the runtime's rule). */
  const bootGex = async () => {
    if (gexPhase === 'booting' || gexPhase === 'running') return;
    const support = checkGexSupport();
    if (!support.sharedMemory) {
      gexError = {
        message: 'This page is not cross-origin isolated, so gex cannot run',
        problems: [
          'SharedArrayBuffer is unavailable: the page needs COOP: same-origin and COEP: require-corp',
        ],
        hint: "Serve this page with Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp (pnpm run dev does both), then open it again.",
      };
      gexPhase = 'failed';
      return;
    }
    gexPhase = 'booting';
    gexError = null;
    gexLogs = [];
    gexProgress = null;
    appendGexLog(`gex: Debian tree store "${GEX_TREE_STORE}" (installs persist)`);
    try {
      const machine = await bootGexMachine({
        // net:false or an empty wisp list: gex programs get no network;
        // no config at all: the runtime's default server.
        wisp:
          config.net === false
            ? null
            : config.wisp
              ? (config.wisp[0] ?? null)
              : undefined,
        events: {
          onLog: appendGexLog,
          onProgress: (_stage, loaded, total) => {
            gexProgress = { loaded, total };
          },
        },
      });
      gexMachineRef = machine;
      gexArch = machine.arch();
      gexPhase = 'running';
      appendGexLog(`gex machine running (${machine.describe().phase}, arch ${gexArch ?? '?'})`);
      await openGexShell();
    } catch (error) {
      const e = error instanceof CodGexError ? error : null;
      gexError = {
        message: messageOf(error),
        problems: e?.problems ?? [],
        hint: e?.hint,
      };
      gexPhase = 'failed';
      appendGexLog(`gex failed: ${messageOf(error)}`);
    }
  };

  /** An interactive shell on the gex machine, in its own window. */
  const openGexShell = async () => {
    const machine = gexMachineRef;
    if (!machine || gexPhase !== 'running') return;
    try {
      const shell = await machine.shell({ cols: 120, rows: 32, cwd: '/root' });
      gexShellRef = shell;
      gexShellRunning = true;
      void shell.exited
        .then(({ code, signal }) => {
          gexShellRunning = false;
          appendGexLog(
            `gex shell ended (code ${code}${signal ? `, ${signal}` : ''})`,
          );
        })
        .catch(() => {});
    } catch (error) {
      appendGexLog(`gex shell: ${messageOf(error)}`);
    }
  };

  /** Files picked (or dropped) on this device: read them here, write them
   *  into the machine under /root/uploads, mode 755. */
  const takeHostFiles = async (files: FileList | File[]) => {
    const machine = gexMachineRef;
    if (!machine || gexPhase !== 'running' || gexFileBusy) return;
    gexFileBusy = true;
    try {
      const picked: Array<{ name: string; bytes: Uint8Array }> = [];
      for (const file of Array.from(files)) {
        picked.push({
          name: file.name,
          bytes: new Uint8Array(await file.arrayBuffer()),
        });
      }
      const uploaded = await uploadFiles(machine, picked);
      gexUploads = [...gexUploads, ...uploaded];
      appendGexLog(
        `uploaded ${uploaded.length} file(s) into ${GEX_UPLOAD_DIR} ` +
          `(${uploaded.map((u) => u.label).join(', ')})`,
      );
    } catch (error) {
      appendGexLog(`upload failed: ${messageOf(error)}`);
    } finally {
      gexFileBusy = false;
    }
  };

  /** Run an uploaded file in the machine and report what it said. */
  const runUpload = async (upload: UploadedFile) => {
    const machine = gexMachineRef;
    if (!machine) return;
    appendGexLog(`running ${upload.path} …`);
    try {
      const result = await machine.run([upload.path]);
      const head = (result.stdout || result.stderr).trim().slice(0, 200);
      appendGexLog(
        `${upload.label}: exit ${result.code}${head ? ` — ${head}` : ''}`,
      );
    } catch (error) {
      appendGexLog(`${upload.label}: ${messageOf(error)}`);
    }
  };

  /** Mount a folder from this device read-only at /mnt/host. */
  const mountHostFolder = async () => {
    const machine = gexMachineRef;
    if (!machine || gexPhase !== 'running' || gexFileBusy) return;
    const picker = (
      globalThis as {
        showDirectoryPicker?: (options?: { mode?: string }) => Promise<
          FileSystemDirectoryHandle
        >;
      }
    ).showDirectoryPicker;
    if (!picker) {
      appendGexLog('this browser has no folder picker (showDirectoryPicker)');
      return;
    }
    gexFileBusy = true;
    try {
      const handle = await picker.call(globalThis, { mode: 'read' });
      await mountHostDirectory(machine, handle);
      gexMountName = handle.name;
      appendGexLog(
        `${handle.name} mounted read-only at ${GEX_HOST_MOUNT} — the guest sees it with ls`,
      );
    } catch (error) {
      appendGexLog(`folder mount: ${messageOf(error)}`);
    } finally {
      gexFileBusy = false;
    }
  };

  // ---- boot ----------------------------------------------------------------

  const startBoot = async () => {
    phase = 'booting';
    bootError = null;
    exitInfo = null;
    bootInfo = null;
    bootScreenGone = false;
    systemOpen = false;
    steps = makeSteps();
    terminals = [
      {
        id: BOOT_TASK_ID,
        title: 'Booting unkernel',
        kind: 'task',
        running: true,
        started: true,
        failed: false,
        collapsed: true,
        lines: [],
      },
      {
        id: CONSOLE_ID,
        title: 'unkernel',
        kind: 'terminal',
        running: true,
        started: true,
        failed: false,
        collapsed: false,
        lines: [],
      },
    ];
    activeTerminalTab = CONSOLE_ID;
    terminalOpen = false;
    displayOpen = false;
    displayMode = null;
    appsOpen = false;
    appStates = {};
    installingId = null;
    appInstallError = null;
    for (const pty of ptys.values()) {
      try {
        pty.kill();
      } catch {
        // already gone
      }
    }
    ptys.clear();
    vm = null;
    sdk = null;
    distroName = null;

    try {
      const result = await bootUnkernel({
        config,
        events: {
          onStep: (update) => {
            steps = {
              ...steps,
              [update.id]: {
                state: update.state,
                detail: update.detail,
                ms: update.ms ?? steps[update.id]?.ms,
              },
            };
          },
          onLog: (text) =>
            appendTerminal(
              BOOT_TASK_ID,
              'stdout',
              text.endsWith('\n') ? text : `${text}\n`,
            ),
          onConsole: (text) => appendTerminal(CONSOLE_ID, 'stdout', text),
          onDisplay: (mode) => {
            displayMode = mode;
            if (mode) showDisplay();
            else if (phase === 'running') displayOpen = false;
          },
        },
      });
      applyBootResult(result);
    } catch (error) {
      const isBootError = error instanceof CodBootError;
      phase = 'error';
      bootError = {
        title: isBootError
          ? 'unkernel did not boot'
          : 'Something went wrong booting unkernel',
        message: messageOf(error),
        problems: isBootError ? error.problems : [],
        hint: isBootError ? error.hint : undefined,
      };
      markTerminalFinished(
        BOOT_TASK_ID,
        true,
        `\nBoot failed: ${messageOf(error)}\n`,
      );
      terminals = terminals.map((terminal) =>
        terminal.id === CONSOLE_ID
          ? {
              ...terminal,
              running: false,
              lines: [
                ...terminal.lines,
                {
                  stream: 'system' as const,
                  text: '\nThe machine did not start. Open the Tasks tab for the log, or press Try again.\n',
                },
              ].slice(-1200),
            }
          : terminal,
      );
    }
  };

  const applyBootResult = (result: BootResult) => {
    vm = result.vm;
    sdk = result.sdk;
    distroName = result.distroName;
    bootInfo = {
      ms: result.bootMs,
      distro: result.distroName,
      memoryMiB: result.memoryMiB,
      dataDisk: result.dataDisk,
    };
    phase = 'running';
    terminals = terminals.map((terminal) =>
      terminal.id === CONSOLE_ID
        ? { ...terminal, title: consoleTitle(result.distroName) }
        : terminal,
    );
    markTerminalFinished(BOOT_TASK_ID, false, '\nBoot complete.\n');
    activeTerminalTab = CONSOLE_ID;
    // The catalog is usually already written (the boot's apps step does it);
    // this asks for it when it is not (the step warned, or there is no
    // checklist to report it on).
    if (result.distroName) {
      void (async () => {
        try {
          const states = await refreshAppStates();
          if (states) return;
          await syncGuestApps(result.vm, (text) =>
            appendTerminal(BOOT_TASK_ID, 'stdout', text.endsWith('\n') ? text : `${text}\n`),
          );
          appStates = (await probeAppStates(result.vm)) ?? {};
        } catch (error) {
          appInstallError = `Writing the app catalog failed: ${messageOf(error)}`;
        }
      })();
    }
    // The boot screen shows for a moment (the tux and the timings), then
    // fades as the Terminal window takes the stage.
    appWindow.setTimeout(() => {
      bootScreenGone = true;
      terminalOpen = true;
      appWindow.setTimeout(syncTerminalSize, 80);
    }, 1500);
    appWindow.setTimeout(syncTerminalSize, 300);
    void result.vm.exited.then((exit) => handleExit(exit));
    appWindow.setTimeout(() => {
      const pre = appWindow.document.querySelector<HTMLElement>(
        `[data-terminal-id="${CONSOLE_ID}"]`,
      );
      pre?.focus({ preventScroll: true });
    }, 1600);
  };

  const handleExit = (exit: ExitInfo) => {
    if (phase !== 'running') return;
    phase = 'off';
    exitInfo = exit;
    displayOpen = false;
    displayMode = null;
    for (const pty of ptys.values()) {
      try {
        pty.kill();
      } catch {
        // already gone
      }
    }
    ptys.clear();
    appsOpen = false;
    appStates = {};
    terminals = terminals.map((terminal) => {
      if (terminal.id === CONSOLE_ID) {
        return {
          ...terminal,
          running: false,
          lines: [
            ...terminal.lines,
            {
              stream: 'system' as const,
              text: `\nMachine powered off (${exit.kind}${exit.code ? `, code ${exit.code}` : ''}${exit.reason ? `: ${exit.reason}` : ''}). Press Power on to boot back into it — your changes are on the data disk.\n`,
            },
          ].slice(-1200),
        };
      }
      if (terminal.kind === 'terminal' && terminal.running) {
        return {
          ...terminal,
          running: false,
          lines: [
            ...terminal.lines,
            { stream: 'system' as const, text: '\nThe machine powered off.\n' },
          ].slice(-1200),
        };
      }
      return terminal;
    });
  };

  const powerOn = async () => {
    if (vm) {
      await shutdown(vm);
      vm = null;
    }
    await startBoot();
  };

  // ---- terminals -----------------------------------------------------------

  const appendTerminal = (
    id: string,
    stream: TerminalLine['stream'],
    text: string,
  ) => {
    terminals = terminals.map((terminal) =>
      terminal.id === id
        ? {
            ...terminal,
            lines: [...terminal.lines, { stream, text }].slice(-1200),
          }
        : terminal,
    );
  };

  const markTerminalFinished = (id: string, failed: boolean, text: string) => {
    terminals = terminals.map((terminal) =>
      terminal.id === id
        ? {
            ...terminal,
            running: false,
            failed,
            collapsed: true,
            lines: [
              ...terminal.lines,
              { stream: 'system' as const, text },
            ].slice(-1200),
          }
        : terminal,
    );
  };

  const sendTerminalInput = (id: string, input: string) => {
    if (id === CONSOLE_ID) {
      vm?.write(input);
      return;
    }
    const pty = ptys.get(id);
    if (pty)
      pty
        .write(input)
        .catch((error: unknown) =>
          appendTerminal(id, 'stderr', messageOf(error)),
        );
  };

  const launchShell = async () => {
    if (!vm || phase !== 'running' || shellsCount() >= MAX_SHELLS) return;
    const id = `shell-${Date.now()}`;
    const number = shellsCount() + 1;
    terminals = [
      ...terminals,
      {
        id,
        title: `Shell ${number}`,
        kind: 'terminal',
        running: true,
        started: true,
        failed: false,
        collapsed: false,
        lines: [],
      },
    ];
    activeTerminalTab = id;
    terminalOpen = true;
    try {
      const pty = await vm.spawn();
      ptys.set(id, pty);
      void pumpPty(id, pty);
      appWindow.setTimeout(syncTerminalSize, 50);
    } catch (error) {
      markTerminalFinished(
        id,
        true,
        `\nCould not start the shell: ${messageOf(error)}\n`,
      );
    }
  };

  const pumpPty = async (id: string, pty: UnkernelPty) => {
    const decoder = new TextDecoder();
    try {
      const reader = pty.output.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value && value.length) {
          const text = decoder.decode(value, { stream: true });
          if (text) appendTerminal(id, 'stdout', text);
        }
      }
      const tail = decoder.decode();
      if (tail) appendTerminal(id, 'stdout', tail);
    } catch (error) {
      appendTerminal(id, 'stderr', `\n${messageOf(error)}\n`);
    }
    let note = '\nShell exited.\n';
    let failed = false;
    try {
      await pty.ended;
    } catch (error) {
      note = `\nShell failed: ${messageOf(error)}\n`;
      failed = true;
    }
    ptys.delete(id);
    terminals = terminals.map((terminal) =>
      terminal.id === id
        ? {
            ...terminal,
            running: false,
            failed,
            lines: [
              ...terminal.lines,
              { stream: 'system' as const, text: note },
            ].slice(-1200),
          }
        : terminal,
    );
  };

  const closeTab = (id: string) => {
    if (id === CONSOLE_ID) return;
    const pty = ptys.get(id);
    ptys.delete(id);
    if (pty) {
      try {
        pty.kill();
      } catch {
        // already gone
      }
    }
    terminals = terminals.filter((terminal) => terminal.id !== id);
    if (activeTerminalTab === id) activeTerminalTab = CONSOLE_ID;
  };

  const selectTerminalTab = (id: string) => {
    activeTerminalTab = id;
    terminalOpen = true;
    appWindow.setTimeout(syncTerminalSize, 60);
  };

  const toggleTask = (id: string) => {
    terminals = terminals.map((terminal) =>
      terminal.id === id
        ? { ...terminal, collapsed: !terminal.collapsed }
        : terminal,
    );
  };

  /** Tell the guest the terminal's size so it wraps and SIGWINCHes right. */
  const syncTerminalSize = () => {
    const doc = appWindow.document;
    const pre = doc.querySelector<HTMLElement>(
      `[data-terminal-id="${activeTerminalTab}"]`,
    );
    let cols = 132;
    let rows = 34;
    if (pre && pre.clientWidth > 0 && pre.clientHeight > 0) {
      const style = appWindow.getComputedStyle(pre);
      const fontSize = parseFloat(style.fontSize) || 14;
      const charWidth = fontSize * 0.6;
      const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.3;
      cols = Math.max(
        20,
        Math.min(400, Math.floor((pre.clientWidth - 24) / charWidth)),
      );
      rows = Math.max(
        5,
        Math.min(200, Math.floor((pre.clientHeight - 16) / lineHeight)),
      );
    }
    if (activeTerminalTab === CONSOLE_ID) vm?.resize(cols, rows);
    else ptys.get(activeTerminalTab)?.resize(cols, rows);
  };

  $effect(() => {
    const onResize = () => {
      if (terminalOpen) syncTerminalSize();
    };
    appWindow.addEventListener('resize', onResize);
    return () => appWindow.removeEventListener('resize', onResize);
  });

  // Flush the guest's disks when the tab goes away, so nothing is lost.
  $effect(() => {
    const onHide = () => {
      void vm?.sync({ timeout: 3000 }).catch(() => {});
    };
    appWindow.addEventListener('pagehide', onHide);
    return () => appWindow.removeEventListener('pagehide', onHide);
  });

  $effect(() => {
    if (bootStarted) return;
    bootStarted = true;
    void startBoot();
  });

  // ---- display window (/dev/fb0) -------------------------------------------

  const showDisplay = () => {
    if (displayPos.x < 0) {
      displayPos = {
        x: Math.max(16, appWindow.innerWidth - 560),
        y: 24,
      };
    }
    systemOpen = false;
    displayOpen = true;
  };

  const toggleDisplay = () => {
    if (displayOpen) displayOpen = false;
    else showDisplay();
  };

  const startDrag = (event: PointerEvent) => {
    if ((event.target as HTMLElement).closest('button')) return;
    dragState = {
      dx: event.clientX - displayPos.x,
      dy: event.clientY - displayPos.y,
    };
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: PointerEvent) => {
    if (!dragState) return;
    displayPos = {
      x: Math.min(
        Math.max(0, event.clientX - dragState.dx),
        Math.max(0, appWindow.innerWidth - 120),
      ),
      y: Math.min(
        Math.max(0, event.clientY - dragState.dy),
        Math.max(0, appWindow.innerHeight - 60),
      ),
    };
  };

  const endDrag = (event: PointerEvent) => {
    if (!dragState) return;
    dragState = undefined;
    const el = event.currentTarget as HTMLElement;
    if (el.hasPointerCapture?.(event.pointerId))
      el.releasePointerCapture(event.pointerId);
  };

  const linuxButtonFor = (button: number): number => {
    const mapped = sdk?.domButtonToLinux?.(button);
    if (mapped !== undefined) return mapped;
    const left = sdk?.BTN_LEFT ?? 0x110;
    const middle = sdk?.BTN_MIDDLE ?? 0x112;
    const right = sdk?.BTN_RIGHT ?? 0x111;
    if (button === 0) return left;
    if (button === 1) return middle;
    if (button === 2) return right;
    return button === 3 ? 0x113 : 0x114; // side, extra
  };

  const displayKey = (event: KeyboardEvent) => {
    const ev = vm?.evdev;
    if (!ev || !displayMode) return;
    const code = sdk?.DOM_CODE_TO_LINUX?.[event.code];
    if (code === undefined) return;
    const down = event.type === 'keydown';
    if (ev.key(code, down)) event.preventDefault();
  };

  const displayPointerMove = (event: PointerEvent) => {
    const ev = vm?.evdev;
    if (!ev?.mouseOpen || !displayMode) return;
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((event.clientX - rect.left) / rect.width) * displayMode.width;
    const y = ((event.clientY - rect.top) / rect.height) * displayMode.height;
    ev.moveTo(Math.round(x), Math.round(y));
  };

  const displayButtonDown = (event: PointerEvent) => {
    const ev = vm?.evdev;
    if (!ev || !displayMode) return;
    (event.currentTarget as HTMLElement).focus({ preventScroll: true });
    if (ev.button(linuxButtonFor(event.button), true)) event.preventDefault();
  };

  const displayButtonUp = (event: PointerEvent) => {
    const ev = vm?.evdev;
    if (!ev?.mouseOpen || !displayMode) return;
    ev.button(linuxButtonFor(event.button), false);
  };

  const displayWheel = (event: WheelEvent) => {
    const ev = vm?.evdev;
    if (!ev?.mouseOpen || !displayMode) return;
    if (ev.wheel(event.deltaY < 0 ? 1 : -1)) event.preventDefault();
  };

  const displayLeave = () => {
    vm?.evdev?.releaseAll();
  };

  // Draw frames while the window is open (the guest may draw at any rate).
  $effect(() => {
    if (!displayOpen || phase !== 'running') return;
    let stopped = false;
    let raf = 0;
    const loop = () => {
      if (stopped) return;
      drawFrame();
      raf = appWindow.requestAnimationFrame(loop);
    };
    raf = appWindow.requestAnimationFrame(loop);
    return () => {
      stopped = true;
      appWindow.cancelAnimationFrame(raf);
    };
  });

  const drawFrame = () => {
    const canvas = displayCanvasEl;
    if (!canvas || !vm || displayRenderFailed) return;
    const frame = vm.frame();
    if (!frame) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (
      canvas.width !== frame.width ||
      canvas.height !== frame.height ||
      !displayImageData ||
      displayImageData.width !== frame.width ||
      displayImageData.height !== frame.height
    ) {
      canvas.width = frame.width;
      canvas.height = frame.height;
      const ImageDataCtor = (
        appWindow as typeof appWindow & {
          ImageData: typeof ImageData;
        }
      ).ImageData;
      displayImageData = new ImageDataCtor(frame.width, frame.height);
    }
    const image = displayImageData;
    if (!image) return;
    try {
      image.data.set(frame.data);
      ctx.putImageData(image, 0, 0);
    } catch (error) {
      displayRenderFailed = true;
      appendTerminal(
        CONSOLE_ID,
        'system',
        `\nDisplay: could not draw the framebuffer (${messageOf(error)}).\n`,
      );
    }
  };
</script>

<!-- The machine's backdrop. -->
<div class="backdrop" aria-hidden="true">
  <div class="backdrop-glow"></div>
</div>

<!-- Boot: unkernel.dev's checklist, then the tux. Fades once the machine is up. -->
<div class:gone={bootScreenGone || phase === 'off' || phase === 'error'} class="boot-screen">
  {#if phase === 'booting' || (phase === 'running' && !bootScreenGone)}
    <div class="boot-checklist">
      <div class="boot-title">unkernel</div>
      <div class="boot-subtitle">Linux on WebAssembly · booting in this tab</div>
      <ol class="boot-steps">
        {#each stepList as step (step.id)}
          <li class="boot-step" data-state={step.state}>
            <span class="step-glyph" aria-hidden="true">
              {#if step.state === 'pending'}
                [&nbsp;&nbsp;]
              {:else if step.state === 'active'}
                <img src={cod} alt="" class="step-spinner" />
              {:else if step.state === 'ok'}
                [&nbsp;OK&nbsp;]
              {:else if step.state === 'warn'}
                [warn]
              {:else}
                [FAIL]
              {/if}
            </span>
            <span class="step-label">{step.label}</span>
            {#if step.detail}
              <span class="step-detail">{step.detail}</span>
            {/if}
            {#if step.ms !== undefined && step.state !== 'pending' && step.state !== 'active'}
              <span class="step-ms">{formatMs(step.ms)}</span>
            {/if}
          </li>
        {/each}
      </ol>
      {#if phase === 'running' && bootInfo}
        <div class="booted">
          <pre class="tux" aria-hidden="true">{` ▀▄▀▀
▄▀▀▀▀▀▄
█▀▀██▀▀█
▀▀▀▀▀▀▀▀`}</pre>
          <div class="booted-text">
            <div class="booted-line">Booted in {(bootInfo.ms / 1000).toFixed(2)} s</div>
            <div class="booted-sub">
              {consoleTitle(bootInfo.distro)} · {bootInfo.memoryMiB} MiB ·
              {bootInfo.dataDisk ? 'disk saved' : 'no data disk'}
            </div>
            <div class="booted-sub">The Terminal window is open — type away</div>
          </div>
        </div>
      {/if}
    </div>
  {/if}
</div>

<!-- The machine is off: a card over the (still) terminal. -->
{#if phase === 'off'}
  <div class="overlay">
    <div class="boot-card">
      <h1>Machine powered off</h1>
      {#if exitInfo}
        <p class="error-message">
          {exitInfo.kind === 'halt'
            ? 'The guest shut down cleanly.'
            : `The kernel ended (${exitInfo.kind}${exitInfo.code ? `, code ${exitInfo.code}` : ''})${exitInfo.reason ? `: ${exitInfo.reason}` : ''}.`}
        </p>
      {/if}
      <p class="error-hint">
        Your changes are on the data disk, saved in this browser. Power on to
        boot back into them.
      </p>
      <button class="m3-layer" type="button" onclick={() => void powerOn()}>
        Power on
      </button>
    </div>
  </div>
{/if}

<!-- The machine failed to boot: why, and a way to try again. -->
{#if phase === 'error' && bootError}
  <div class="overlay">
    <div class="boot-card error-card">
      <h1>{bootError.title}</h1>
      <p class="error-message">{bootError.message}</p>
      {#if bootError.problems.length}
        <ul class="error-problems">
          {#each bootError.problems as problem}
            <li>{problem}</li>
          {/each}
        </ul>
      {/if}
      {#if bootError.hint}
        <p class="error-hint">{bootError.hint}</p>
      {/if}
      <button class="m3-layer" type="button" onclick={() => void startBoot()}>
        Try again
      </button>
    </div>
  </div>
{/if}

<TerminalWindow
  {terminals}
  open={terminalOpen}
  activeTab={activeTerminalTab}
  onClose={() => {
    terminalOpen = false;
  }}
  onSelectTab={selectTerminalTab}
  onToggleTask={toggleTask}
  onNewTerminal={() => void launchShell()}
  onTabClose={closeTab}
  onInput={sendTerminalInput}
/>

<!-- The guest's /dev/fb0, while a program has it open. -->
{#if displayOpen}
  <div class="display-win" style:left={displayPos.x}px style:top={displayPos.y}px>
    <div
      aria-label="Display window title bar — drag to move"
      class="display-header"
      role="toolbar"
      tabindex="-1"
      onpointerdown={startDrag}
      onpointermove={moveDrag}
      onpointerup={endDrag}
      onpointercancel={endDrag}
    >
      <span>
        Display{displayMode ? ` · ${displayMode.width}×${displayMode.height}` : ' · idle'}
      </span>
      <button
        aria-label="Hide the display window"
        class="display-close m3-layer"
        type="button"
        onclick={() => {
          displayOpen = false;
        }}
      >
        ×
      </button>
    </div>
    <div class="display-body">
      <canvas
        aria-label="The guest's framebuffer"
        bind:this={displayCanvasEl}
        onkeydown={displayKey}
        onkeyup={displayKey}
        onpointermove={displayPointerMove}
        onpointerdown={displayButtonDown}
        onpointerup={displayButtonUp}
        onwheel={displayWheel}
        onpointerleave={displayLeave}
        tabindex="0"
      ></canvas>
      {#if !displayMode}
        <div class="display-idle">
          No program has the display open.
          <br />
          In a terminal run <code>paint-test</code> (its first run installs
          Bun via the image's shim), or any program that draws to
          <code>/dev/fb0</code>.
        </div>
      {/if}
    </div>
  </div>
{/if}

<!-- The Apps window: the catalog (unkernel.dev's launcher model, scoped here). -->
{#if appsOpen}
  <div class="apps-window">
    <h2>Apps</h2>
    <p class="apps-note">
      Apps are scripts and packages written into the machine (~/.apps/&lt;id&gt;),
      installed and run from a Terminal tab. The same catalog is in the
      machine's shell: <code>apps</code>, <code>help</code>.
    </p>
    {#if APPS.length === 0}
      <p class="apps-note">
        The catalog is empty — Bun was removed (not needed). The machinery
        stays: an app is scripts written into the machine under
        ~/.apps/&lt;id&gt;, and <code>apps install &lt;id&gt;</code> works at
        the console for whatever lands here.
      </p>
    {/if}
    {#if appInstallError}
      <p class="apps-error">{appInstallError}</p>
    {/if}
    <ul class="app-list">
      {#each APPS as app (app.id)}
        {@const state = appTileState(app)}
        <li class="app-tile">
          <button
            class="app-open"
            type="button"
            title={state === 'not installed' ? `Install and run ${app.title}` : `Open ${app.title}`}
            onclick={() => void launchApp(app)}
          >
            <span class="app-glyph" aria-hidden="true">{app.glyph ?? app.title.charAt(0)}</span>
            <span class="app-names">
              <span class="app-title">{app.title}</span>
              <span class="app-state" data-state={state}>
                {state === 'installing'
                  ? 'installing…'
                  : state === 'not installed'
                    ? 'not installed'
                    : app.needsNet
                      ? 'installs itself on first use'
                      : 'ready'}
              </span>
            </span>
          </button>
          <p class="app-desc">{app.desc}</p>
          {#if app.needsNet && (config.net === false || (config.wisp && config.wisp.length === 0))}
            <p class="app-net">this machine has no network device</p>
          {/if}
          <button
            class="app-remove"
            type="button"
            title={`Remove ${app.title}'s files from the machine (~/.apps/${app.id})`}
            onclick={() => void removeApp(app)}
          >
            remove
          </button>
        </li>
      {/each}
    </ul>
  </div>
{/if}

{#if gexOpen}
  <div
    class="gex-window"
    role="region"
    aria-label="gex window — drop files here to upload them into the machine"
    ondragover={(event) => event.preventDefault()}
    ondrop={(event) => {
      event.preventDefault();
      const files = event.dataTransfer?.files;
      if (files && files.length > 0) void takeHostFiles(files);
    }}
  >
    <h2>gex</h2>
    <p class="apps-note">
      A second machine beside this tab's Linux: gex runs unmodified Linux
      programs (arm64, x86-64, i386) by translating them to WebAssembly as
      they load, on a slim Debian root. It boots on its own — no server, the
      runtime and image come from npm CDNs. One machine per page: starting
      again needs a reload.
    </p>

    {#if gexPhase === 'idle'}
      <button class="gex-start m3-layer" type="button" onclick={() => void bootGex()}>
        Start gex
      </button>
    {/if}

    {#if gexPhase === 'booting'}
      <p class="gex-status">
        Booting the gex machine…
        {#if gexProgress && gexProgress.total > 0}
          {formatMiB(gexProgress.loaded)} / {formatMiB(gexProgress.total)}
        {/if}
      </p>
    {/if}
    {#if gexLogs.length}
      <ul class="gex-log">
        {#each gexLogs as line (gexLogs.indexOf(line))}
          <li>{line}</li>
        {/each}
      </ul>
    {/if}

    {#if gexPhase === 'failed' && gexError}
      <p class="apps-error">{gexError.message}</p>
      {#if gexError.problems.length}
        <ul class="error-problems">
          {#each gexError.problems as problem}
            <li>{problem}</li>
          {/each}
        </ul>
      {/if}
      {#if gexError.hint}
        <p class="error-hint">{gexError.hint}</p>
      {/if}
      {#if gexBlockerNow === 'iframe'}
        <button
          class="gex-start m3-layer"
          type="button"
          onclick={() =>
            globalThis.open(globalThis.location?.href ?? '', '_blank')}
        >
          Open this page in its own tab
        </button>
      {/if}
    {/if}

    {#if gexPhase === 'running' && gexMachineRef}
      <dl class="gex-facts">
        <dt>Machine</dt>
        <dd>gex {gexMachineRef.describe().phase} · arch {gexArch ?? '?'} · Debian slim (trixie)</dd>
        <dt>Network</dt>
        <dd>
          {config.net === false || (config.wisp && config.wisp.length === 0)
            ? 'off (this machine booted without one)'
            : `Wisp ${config.wisp?.[0] ?? DEFAULT_WISP_SERVERS[0]}`}
        </dd>
        <dt>Files</dt>
        <dd>installs persist in this browser (OPFS store "{GEX_TREE_STORE}")</dd>
      </dl>
      {#if gexShellRef}
        <div class="gex-shell">
          <GexTerminal
            pty={gexShellRef.pty!}
            initial={gexShellRef.initial}
            running={gexShellRunning}
            onClose={() => {
              gexShellRef = null;
            }}
          />
        </div>
        {#if !gexShellRunning}
          <button class="gex-start m3-layer" type="button" onclick={() => void openGexShell()}>
            Open another shell
          </button>
        {/if}
      {:else if gexShellRunning === false && gexPhase === 'running'}
        <button class="gex-start m3-layer" type="button" onclick={() => void openGexShell()}>
          Open a shell
        </button>
      {/if}

      <div class="gex-files">
        <h3>Files from this device</h3>
        <p class="apps-note">
          Pick files — or drop them on this window: they are copied into the
          machine under <code>{GEX_UPLOAD_DIR}</code>, mode 755. gex runs
          Linux programs, and this machine translates one architecture —
          each file's badge says whether it runs here. A Windows .exe is
          uploaded but cannot run: there is no Wine in there.
        </p>
        <div class="gex-file-row">
          <label class="gex-pick m3-layer">
            {gexFileBusy ? 'Working…' : 'Choose files…'}
            <input
              type="file"
              multiple
              hidden
              onchange={(event) => {
                const files = event.currentTarget.files;
                if (files && files.length > 0) void takeHostFiles(files);
                event.currentTarget.value = '';
              }}
            />
          </label>
          {#if hasFolderPicker}
            <button
              class="gex-pick m3-layer"
              type="button"
              disabled={gexFileBusy}
              onclick={() => void mountHostFolder()}
            >
              Mount a folder…
            </button>
          {/if}
        </div>
        {#if gexMountName}
          <p class="gex-mount">{GEX_HOST_MOUNT} ← {gexMountName} (read-only)</p>
        {/if}
        {#if gexUploads.length > 0}
          <ul class="gex-upload-list">
            {#each gexUploads as upload (upload.path)}
              <li>
                <span class="gex-upload-name">{upload.label}</span>
                <span class="gex-upload-meta">
                  {formatMiB(upload.size)} · {describeCompat(upload.compat)}
                </span>
                {#if upload.compat.runnable}
                  <button
                    class="gex-run m3-layer"
                    type="button"
                    onclick={() => void runUpload(upload)}
                  >
                    run
                  </button>
                {/if}
              </li>
            {/each}
          </ul>
        {/if}
      </div>
    {/if}
  </div>
{/if}
{#if systemOpen}
  <div class="system-card">
    <h2>System</h2>
    <dl>
      <dt>Machine</dt>
      <dd>
        {consoleTitle(distroName)}
        {#if distroName}
          (Alpine Linux 3.24, aarch64)
        {:else}
          (the kernel's base shell, busybox)
        {/if}
      </dd>
      <dt>Kernel</dt>
      <dd>unkernel {UNKERNEL_VERSION} · wasm with JSPI</dd>
      <dt>Memory</dt>
      <dd>{bootInfo?.memoryMiB ?? '?'} MiB</dd>
      <dt>Root</dt>
      <dd>
        read-only image + overlay{bootInfo?.dataDisk
          ? '; changes on /data, saved in this browser'
          : '; no data disk: changes are temporary'}
      </dd>
      <dt>Network</dt>
      <dd>{netLabel()}</dd>
      <dt>Devices</dt>
      <dd>/dev/fb0 1024×768 · evdev keyboard and mouse · ALSA and /dev/dsp · vsock</dd>
      <dt>Booted in</dt>
      <dd>{bootInfo ? `${(bootInfo.ms / 1000).toFixed(2)} s` : '—'}</dd>
    </dl>
    <p class="system-credits">
      The machine is
      <a href="https://github.com/pithings/unkernel" target="_blank" rel="noreferrer">unkernel</a>,
      a real Linux kernel compiled to WebAssembly. Cod boots it in this tab from
      npm CDNs — no server, nothing installed.
    </p>
  </div>
{/if}

<div class:force-expand={phase === 'booting'} class="bar-anchor">
  <nav class="bar" aria-label="Open windows">
    <button
      class="app-entry m3-layer"
      class:alive={terminalOpen || terminals.length > 0}
      type="button"
      title="Terminal — the machine's console and shells"
      onclick={() => {
        terminalOpen = !terminalOpen;
        if (terminalOpen) appWindow.setTimeout(syncTerminalSize, 60);
      }}
    >
      <span>Terminal</span>
    </button>
    <button
      class="app-entry m3-layer"
      class:alive={appsOpen || APPS.some((app) => terminals.some((t) => t.id === `app-${app.id}` && t.running))}
      type="button"
      title="Apps — the app catalog"
      aria-expanded={appsOpen}
      onclick={() => {
        appsOpen = !appsOpen;
        if (appsOpen) {
          systemOpen = false;
          void refreshAppStates();
        }
      }}
    >
      <span>Apps</span>
    </button>
    <button
      class="app-entry m3-layer"
      class:alive={gexPhase === 'running' || gexOpen}
      type="button"
      title="gex — a second machine: unmodified Linux programs, translated in the page"
      aria-expanded={gexOpen}
      onclick={() => {
        gexOpen = !gexOpen;
        if (gexOpen) {
          appsOpen = false;
          systemOpen = false;
          displayOpen = false;
        }
      }}
    >
      <span>gex</span>
    </button>
    <button
      class="app-entry m3-layer"
      class:alive={displayMode !== null}
      type="button"
      title="Display — the guest's /dev/fb0"
      onclick={toggleDisplay}
    >
      <span>Display</span>
    </button>
    <button
      class="app-entry m3-layer"
      class:alive={phase === 'running'}
      type="button"
      title="System info"
      aria-expanded={systemOpen}
      onclick={() => {
        systemOpen = !systemOpen;
        if (systemOpen) {
          displayOpen = false;
          appsOpen = false;
        }
      }}
    >
      <span>{machineLabel}</span>
    </button>
    {#if phase === 'off' || phase === 'error'}
      <button
        class="app-entry m3-layer"
        type="button"
        title={phase === 'off' ? 'Boot the machine again' : 'Try booting again'}
        onclick={() => void (phase === 'off' ? powerOn() : startBoot())}
      >
        <span>Power on</span>
      </button>
    {/if}
  </nav>
</div>

<style>
  .backdrop {
    position: fixed;
    z-index: 0;
    inset: 0;
    overflow: hidden;
    background:
      radial-gradient(
        120% 90% at 50% 110%,
        color-mix(in srgb, var(--m3c-primary) 18%, transparent),
        transparent 60%
      ),
      var(--m3c-surface-container-lowest);
    pointer-events: none;
  }

  .backdrop-glow {
    position: absolute;
    top: -30vh;
    left: 50%;
    width: 90vmax;
    height: 90vmax;
    translate: -50% 0;
    border-radius: 50%;
    background: radial-gradient(
      closest-side,
      color-mix(in srgb, var(--m3c-primary) 10%, transparent),
      transparent
    );
  }

  /* ---- boot screen ---- */

  .boot-screen {
    position: fixed;
    z-index: 70;
    inset: 0;
    display: grid;
    place-items: center;
    background: var(--m3c-surface-container-lowest);
    transition:
      opacity 500ms,
      visibility 500ms;

    &.gone {
      visibility: hidden;
      opacity: 0;
      pointer-events: none;
    }
  }

  .boot-checklist {
    width: min(46rem, calc(100vw - 2rem));
    max-height: calc(100dvh - 4rem);
    overflow-y: auto;
    padding: 1.5rem;
    font-family: var(--cod-font);
  }

  .boot-title {
    color: var(--m3c-primary);
    font-size: 2rem;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  .boot-subtitle {
    margin-bottom: 1.25rem;
    color: var(--m3c-on-surface-variant);
    font-size: 0.8125rem;
  }

  .boot-steps {
    display: grid;
    gap: 0.3rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.8125rem;
  }

  .boot-step {
    display: flex;
    align-items: baseline;
    gap: 0.6ch;
    color: var(--m3c-on-surface-variant);

    .step-glyph {
      flex: 0 0 auto;
      min-width: 7ch;
      color: var(--m3c-outline);
      white-space: pre;
    }

    .step-label {
      color: var(--m3c-on-surface);
    }

    .step-detail {
      overflow: hidden;
      color: var(--m3c-on-surface-variant);
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .step-ms {
      margin-left: auto;
      padding-left: 1ch;
      color: var(--m3c-outline);
      white-space: nowrap;
    }

    .step-spinner {
      width: 4.5ch;
      height: 1.4ch;
      object-fit: cover;
      object-position: left center;
      vertical-align: baseline;
    }

    &[data-state='ok'] .step-glyph {
      color: var(--m3c-primary);
    }

    &[data-state='warn'] .step-glyph {
      color: #b26a00;
    }

    &[data-state='fail'] .step-glyph {
      color: #ba1a1a;
    }

    &[data-state='active'] .step-label {
      font-weight: 700;
    }
  }

  .booted {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    margin-top: 1.5rem;
    animation: booted-in 400ms ease-out;
  }

  .tux {
    margin: 0;
    color: var(--m3c-primary);
    font-size: 0.8125rem;
    line-height: 1.15;
  }

  .booted-line {
    font-size: 1.25rem;
    font-weight: 800;
  }

  .booted-sub {
    color: var(--m3c-on-surface-variant);
    font-size: 0.8125rem;
  }

  @keyframes booted-in {
    from {
      opacity: 0;
      transform: translateY(0.5rem);
    }
  }

  /* ---- off and error cards ---- */

  .overlay {
    position: fixed;
    z-index: 75;
    inset: 0;
    display: grid;
    place-items: center;
    background: rgb(0 0 0 / 35%);
  }

  .boot-card {
    display: grid;
    gap: 0.75rem;
    width: min(34rem, calc(100vw - 2rem));
    padding: 1.75rem;
    border-radius: 1.5rem;
    background: var(--m3c-surface-container-low);
    color: var(--m3c-on-surface);
    box-shadow: 0 1rem 3rem rgb(0 0 0 / 35%);

    h1 {
      margin: 0;
      font-size: 1.375rem;
    }

    button {
      justify-self: start;
      margin-top: 0.5rem;
      border: 0;
      border-radius: 999px;
      padding: 0.625rem 1.5rem;
      background: var(--m3c-primary-container);
      color: var(--m3c-on-primary-container);
      font-weight: 750;
      cursor: pointer;
    }
  }

  .error-message {
    margin: 0;
    font-family: var(--cod-font);
    font-size: 0.8125rem;
    overflow-wrap: anywhere;
  }

  .error-problems {
    margin: 0;
    padding-inline-start: 1.25rem;
    color: var(--m3c-on-surface-variant);
    font-size: 0.8125rem;
  }

  .error-hint {
    margin: 0;
    color: var(--m3c-on-surface-variant);
    font-size: 0.8125rem;
  }

  /* ---- display window ---- */

  .display-win {
    position: fixed;
    z-index: 90;
    display: grid;
    grid-template-rows: auto 1fr;
    width: min(34rem, calc(100vw - 1rem));
    overflow: hidden;
    border-radius: 1rem;
    background: var(--m3c-surface-container-lowest);
    box-shadow:
      0 0.5rem 2rem rgb(0 0 0 / 30%),
      0 0 0 1px color-mix(in srgb, var(--m3c-outline) 40%, transparent);
  }

  .display-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.375rem 0.5rem 0.375rem 0.875rem;
    background: var(--m3c-surface-container-low);
    color: var(--m3c-on-surface-variant);
    font-size: 0.8125rem;
    font-weight: 650;
    cursor: grab;
    touch-action: none;
    user-select: none;

    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .display-close {
    flex: 0 0 auto;
    width: 1.75rem;
    height: 1.75rem;
    border: 0;
    border-radius: 0.5rem;
    background: transparent;
    color: inherit;
    font-size: 1rem;
    line-height: 1;
    cursor: pointer;
  }

  .display-body {
    position: relative;
    display: grid;
    place-items: center;
    min-height: 12rem;
    background: #000;

    canvas {
      display: block;
      width: 100%;
      height: auto;
      image-rendering: pixelated;
      outline: none;

      &:focus-visible {
        outline: 2px solid var(--m3c-primary);
        outline-offset: -2px;
      }
    }
  }

  .display-idle {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 1rem;
    background: var(--m3c-surface-container-low);
    color: var(--m3c-on-surface-variant);
    font-size: 0.8125rem;
    text-align: center;

    code {
      font-family: var(--cod-font);
      color: var(--m3c-on-surface);
    }
  }

  /* ---- system card ---- */

  .apps-window {
    position: fixed;
    z-index: 95;
    bottom: 3rem;
    left: 50%;
    width: min(34rem, calc(100vw - 1rem));
    max-height: min(70dvh, 34rem);
    overflow-y: auto;
    translate: -50% 0;
    padding: 1rem 1.25rem;
    border-radius: 1rem;
    background: var(--m3c-surface-container-low);
    color: var(--m3c-on-surface);
    box-shadow: 0 1rem 3rem rgb(0 0 0 / 35%);
    font-size: 0.8125rem;

    h2 {
      margin: 0 0 0.5rem;
      font-size: 1rem;
    }
  }

  .gex-window {
    position: fixed;
    z-index: 95;
    bottom: 3rem;
    left: 50%;
    width: min(40rem, calc(100vw - 1rem));
    max-height: min(78dvh, 40rem);
    overflow-y: auto;
    translate: -50% 0;
    padding: 1rem 1.25rem;
    border-radius: 1rem;
    background: var(--m3c-surface-container-low);
    color: var(--m3c-on-surface);
    box-shadow: 0 1rem 3rem rgb(0 0 0 / 35%);
    font-size: 0.8125rem;

    h2 {
      margin: 0 0 0.5rem;
      font-size: 1rem;
    }
  }
  .gex-start {
    margin: 0.5rem 0;
    padding: 0.4rem 1rem;
    border-radius: 0.75rem;
    border: 1px solid color-mix(in srgb, var(--m3c-on-surface) 24%, transparent);
    background: transparent;
    color: var(--m3c-on-surface);
    font: inherit;
    cursor: pointer;
  }
  .gex-status {
    margin: 0.5rem 0;
  }
  .gex-log {
    margin: 0.5rem 0;
    padding-left: 1.1rem;
    color: color-mix(in srgb, var(--m3c-on-surface) 72%, transparent);
    font-family: var(--sc-term-font, monospace);
    font-size: 0.75rem;
  }
  .gex-facts {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.15rem 0.75rem;
    margin: 0.5rem 0;

    dt {
      font-weight: 600;
    }
    dd {
      margin: 0;
      color: color-mix(in srgb, var(--m3c-on-surface) 80%, transparent);
    }
  }
  .gex-shell {
    margin: 0.5rem 0;
    height: min(40dvh, 22rem);
    border-radius: 0.75rem;
    overflow: hidden;
  }
  .gex-files {
    margin-top: 0.75rem;
    border-top: 1px solid
      color-mix(in srgb, var(--m3c-on-surface) 14%, transparent);
    padding-top: 0.5rem;

    h3 {
      margin: 0 0 0.25rem;
      font-size: 0.875rem;
    }
  }
  .gex-file-row {
    display: flex;
    gap: 0.5rem;
    margin: 0.5rem 0;
    flex-wrap: wrap;
  }
  .gex-pick {
    padding: 0.35rem 0.9rem;
    border-radius: 0.75rem;
    border: 1px solid
      color-mix(in srgb, var(--m3c-on-surface) 24%, transparent);
    background: transparent;
    color: var(--m3c-on-surface);
    font: inherit;
    cursor: pointer;
  }
  .gex-mount {
    margin: 0.25rem 0;
    font-family: var(--sc-term-font, monospace);
    font-size: 0.75rem;
  }
  .gex-upload-list {
    list-style: none;
    margin: 0.5rem 0 0;
    padding: 0;

    li {
      display: flex;
      align-items: baseline;
      gap: 0.5rem;
      padding: 0.25rem 0;
      border-bottom: 1px solid
        color-mix(in srgb, var(--m3c-on-surface) 8%, transparent);
    }
  }
  .gex-upload-name {
    font-family: var(--sc-term-font, monospace);
    font-size: 0.75rem;
    overflow-wrap: anywhere;
  }
  .gex-upload-meta {
    color: color-mix(in srgb, var(--m3c-on-surface) 65%, transparent);
    font-size: 0.75rem;
    flex: 1;
  }
  .gex-run {
    padding: 0.1rem 0.7rem;
    border-radius: 0.6rem;
    border: 1px solid
      color-mix(in srgb, var(--m3c-on-surface) 24%, transparent);
    background: transparent;
    color: var(--m3c-on-surface);
    font: inherit;
    font-size: 0.75rem;
    cursor: pointer;
  }

  .apps-note {
    margin: 0 0 0.75rem;
    color: var(--m3c-on-surface-variant);
    font-size: 0.75rem;
    line-height: 1.4;

    code {
      padding: 0 0.25rem;
      border-radius: 0.25rem;
      background: var(--m3c-surface-container-high);
    }
  }

  .apps-error {
    margin: 0 0 0.75rem;
    padding: 0.5rem 0.75rem;
    border-radius: 0.5rem;
    background: var(--m3c-error-container);
    color: var(--m3c-on-error-container);
    font-size: 0.75rem;
    line-height: 1.4;
  }

  .app-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .app-tile {
    padding: 0.625rem 0.75rem;
    border-radius: 0.75rem;
    background: var(--m3c-surface-container);
  }

  .app-open {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    width: 100%;
    border: 0;
    padding: 0;
    background: none;
    color: inherit;
    text-align: left;
    cursor: pointer;
    font: inherit;

    &:hover .app-title {
      text-decoration: underline;
    }
  }

  .app-glyph {
    display: grid;
    place-items: center;
    width: 2.25rem;
    height: 2.25rem;
    flex: none;
    border-radius: 0.625rem;
    background: var(--m3c-primary-container);
    color: var(--m3c-on-primary-container);
    font-size: 1.125rem;
  }

  .app-names {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .app-title {
    font-weight: 650;
  }

  .app-state {
    color: var(--m3c-on-surface-variant);
    font-size: 0.6875rem;

    &[data-state='not installed'] {
      color: var(--m3c-error);
    }

    &[data-state='installing'] {
      color: var(--m3c-primary);
    }
  }

  .app-desc {
    margin: 0.375rem 0 0;
    color: var(--m3c-on-surface-variant);
    font-size: 0.75rem;
    line-height: 1.4;
  }

  .app-net {
    margin: 0.25rem 0 0;
    color: var(--m3c-error);
    font-size: 0.6875rem;
  }

  .app-remove {
    margin-top: 0.375rem;
    border: 0;
    padding: 0;
    background: none;
    color: var(--m3c-on-surface-variant);
    cursor: pointer;
    font-size: 0.6875rem;
    text-decoration: underline;

    &:hover {
      color: var(--m3c-error);
    }
  }

  .system-card {
    position: fixed;
    z-index: 95;
    bottom: 3rem;
    left: 50%;
    width: min(30rem, calc(100vw - 1rem));
    max-height: min(70dvh, 34rem);
    overflow-y: auto;
    translate: -50% 0;
    padding: 1rem 1.25rem;
    border-radius: 1rem;
    background: var(--m3c-surface-container-low);
    color: var(--m3c-on-surface);
    box-shadow: 0 1rem 3rem rgb(0 0 0 / 35%);
    font-size: 0.8125rem;

    h2 {
      margin: 0 0 0.5rem;
      font-size: 1rem;
    }

    dl {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 0.25rem 1rem;
      margin: 0;
    }

    dt {
      color: var(--m3c-on-surface-variant);
      font-weight: 650;
      white-space: nowrap;
    }

    dd {
      margin: 0;
      overflow-wrap: anywhere;
    }
  }

  .system-credits {
    margin: 0.75rem 0 0;
    color: var(--m3c-on-surface-variant);

    a {
      color: var(--m3c-primary);
    }
  }

  /* ---- dock ---- */

  .bar-anchor {
    display: contents;
    --transition: 220ms cubic-bezier(0.2, 0, 0, 1);
  }

  .bar {
    position: fixed;
    z-index: 100;
    bottom: 0;
    left: 50%;
    display: flex;
    align-items: center;
    gap: 0.25rem;
    width: max-content;
    max-width: calc(100vw - 1rem);
    height: 2.25rem;
    overflow: visible;
    padding: 0.25rem;
    background: transparent;
    translate: -50% 0;
    transition:
      height var(--transition),
      width var(--transition),
      padding var(--transition),
      border-radius var(--transition);

    &::after {
      position: absolute;
      bottom: 0.1875rem;
      left: 50%;
      width: 2.75rem;
      height: 0.25rem;
      border-radius: 999px;
      background: var(--m3c-primary-container);
      content: '';
      translate: -50% 0;
      transition:
        opacity var(--transition),
        visibility var(--transition);
    }
  }

  .bar-anchor:not(:hover, :focus-within, .force-expand) > .bar {
    width: 3.5rem;
    height: 0.75rem;
    padding: 0;
  }

  .bar-anchor:is(:hover, :focus-within, .force-expand) > .bar::after {
    visibility: hidden;
    opacity: 0;
  }

  .bar-anchor:not(:hover, :focus-within, .force-expand) > .bar > button {
    width: 0;
    min-width: 0;
    padding-inline: 0;
    visibility: hidden;
  }

  .bar button {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 5.25rem;
    max-width: 12rem;
    height: 1.75rem;
    border: 0;
    border-radius: 0.5rem;
    padding: 0 0.625rem;
    background: var(--m3c-surface-container-low);
    color: var(--m3c-on-surface);
    text-align: center;
    cursor: pointer;
    transition:
      width var(--transition),
      min-width var(--transition),
      padding var(--transition),
      background 120ms;

    &:hover {
      background: var(--m3c-surface-container-high);
    }

    &.alive::after {
      position: absolute;
      bottom: 0.2rem;
      left: 50%;
      width: 0.25rem;
      height: 0.25rem;
      border-radius: 999px;
      background: currentColor;
      content: '';
      opacity: 0.75;
      translate: -50% 0;
    }

    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 650;
      line-height: 1.1;
    }
  }
</style>