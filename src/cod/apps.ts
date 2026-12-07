// The machine's apps: unkernel.dev's launcher model (web/src/apps/types.ts,
// launcher.ts, installer.ts, download.ts, sudo.ts in the unkernel repo),
// scoped to Cod's Alpine machine.
//
// An app there is text, and so is one here: files written into the guest
// under ~/.apps/<id> (install.sh, run.sh, the app's own files), packages
// installed with apk as root (through the image's passwordless sudo), or
// the app's own install script fetching from wherever it likes -- the
// guest's network, over Wisp, so no CORS and no Range-supporting host is
// needed (this is how unkernel.dev's own Zed app and the kw shims do it).
// Running an app opens a Terminal tab on `sh -lc WRAP_SH sh DIR`: run.sh
// (install.sh first, a no-op once installed, then the commands), and when
// run.sh ends the login shell stays -- ./run.sh runs the app again (the
// site's WRAP_SH, verbatim in shape).
//
// The same catalog is in the machine itself: Cod writes it into the guest
// at boot (~/.apps/<id>, plus the `help` and `apps` commands in
// ~/.local/bin), so `apps install <id>` at the console does what the Cod
// tab's Apps window does.
//
// Adding an app: an entry in APPS (a file per app in the site's registry,
// flattened here while the catalog is small). An app needs a network for
// what it fetches; mark it needsNet so the tile says so when the machine
// has none.

import type { UnkernelVm } from './unkernel';

/** A file written into the app's dir, with an octal mode as a number. */
export interface CodAppFile {
  content: string;
  /** Default 0o644 (644 in the manifest's terms). */
  mode?: number;
}

export interface CodApp {
  id: string;
  title: string;
  /** One line: the tile's and `help`'s description. */
  desc: string;
  /** The tile's glyph: a character or emoji (default the title's first letter). */
  glyph?: string;
  /** The tile's gradient, top left to bottom right (CSS colours). */
  colors?: [string, string];
  /** The app needs the network for what it fetches or installs. */
  needsNet: boolean;
  /** Alpine packages installed first (`sudo apk add`), a no-op once there. */
  packages?: string[];
  /** Enable Alpine's community repository first (/etc/kw-apk-enable). */
  community?: boolean;
  /** Extra files written into the app's dir, by path relative to it. */
  files?: Record<string, CodAppFile>;
  /**
   * The app's own install steps (fetch, verify, unpack), after the
   * packages. It must check on its own whether it is installed (as the
   * site's zed.sh does), since run.sh runs install.sh every time.
   */
  install?: string;
  /**
   * A shell test, run in the app's dir, that succeeds when the app is
   * ready to run. "" when there is nothing to check (a shim-based app
   * installs itself on first use, so it is always ready).
   */
  installed: string;
  /** run.sh body: the commands in order, each printed before it runs. */
  commands: string[];
  /** CLI names the app provides (`help` lists them). */
  tools?: string[];
  /** HTTP ports the app serves in the guest (the tile notes them). */
  ports?: number[];
}

// The catalog: one app, the browser. NetSurf's framebuffer frontend draws
// straight to /dev/fb0, which the Cod tab's Display window shows — a real
// graphical browser with no window system in the guest. (Chromium, Firefox
// and Ladybird all need the site's Wayland compositor and a Debian machine;
// this kernel's config has no GUI stack for them, and NetSurf is the
// smallest browser that runs on the framebuffer alone. Bun was here and is
// not needed — the image's own /usr/lib/kw/bin/bun shim still installs it on
// first call for programs that ask, paint-test among them.)
const BROWSER: CodApp = {
  id: 'browser',
  title: 'Browser',
  desc: 'NetSurf web browser on the Display window (framebuffer)',
  glyph: '🌐',
  colors: ['#3b82f6', '#172554'],
  needsNet: true,
  packages: ['netsurf-framebuffer'],
  community: true,
  installed: 'command -v netsurf-fb',
  commands: ['netsurf-fb'],
};

export const APPS: readonly CodApp[] = [BROWSER];

export const appById = (id: string): CodApp | undefined =>
  APPS.find((app) => app.id === id);

// ---------------------------------------------------------------------------
// The scripts, in the site's shape (launcher.ts: step(), installScript(),
// runScript(), WRAP_SH; sudo.ts: SUDO_SH).
// ---------------------------------------------------------------------------

const q = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

/** Root for the steps written $SUDO: sudo, unless the shell is root's. */
export const SUDO_SH =
  'if [ "$(id -u)" != 0 ] && command -v sudo >/dev/null 2>&1; then SUDO=sudo; else SUDO=; fi';

/**
 * A step as the scripts print it (dim, after a $) before they run cmd:
 * `$SUDO ` prints as "sudo " where the script uses sudo, else as nothing
 * (the site's shownWord + step).
 */
function shownWord(shown: string): string {
  const parts = shown.split('$SUDO ');
  return parts
    .map((p) => (p || parts.length === 1 ? q(p) : ''))
    .join('"${SUDO:+sudo }"');
}

export function step(shown: string, cmd = shown): string {
  return `printf '\\033[90m$ %s\\033[0m\\n' ${shownWord(shown)}\n${cmd}\n`;
}

/**
 * install.sh: the packages (a no-op once they are installed -- apk says so)
 * and the app's own install steps, each printed before it runs. run.sh runs
 * this first, so the app installs again when something was removed.
 */
export function installScript(app: CodApp): string {
  const lines: string[] = [
    '#!/bin/sh',
    `# What the ${app.title} app needs on this machine, written by Cod's app`,
    '# system: the installer runs this, and so does run.sh (a no-op once the',
    '# app is installed).',
    'set -e',
    SUDO_SH,
  ];
  if (app.community) {
    lines.push(step('$SUDO /etc/kw-apk-enable   # community', '$SUDO /etc/kw-apk-enable'));
  }
  if (app.packages?.length) {
    lines.push(
      step(
        `$SUDO apk add ${app.packages.join(' ')}`,
        `$SUDO apk add ${app.packages.map(q).join(' ')}`,
      ),
    );
  }
  if (app.install) lines.push(app.install, '');
  return `${lines.join('\n')}\n`;
}

/**
 * run.sh: install.sh (a no-op once installed), then the commands, each
 * printed before it runs. WRAP_SH runs it from the app's dir; `apps run`
 * in the machine cds there first.
 */
export function runScript(app: CodApp): string {
  const lines: string[] = [
    '#!/bin/sh',
    `# The ${app.title} app, written by Cod's app system. Edit it, or delete`,
    '# ~/.apps/<id> and let Cod write it again at the next boot. WRAP_SH runs',
    '# it from the app\'s dir; `apps run` does the same.',
    'set -e',
    './install.sh',
  ];
  for (const command of app.commands) lines.push(step(command));
  return `${lines.join('\n')}\n`;
}

/**
 * The tab wrapper (the site's WRAP_SH): run run.sh in the app's dir, and
 * when it ends, the login shell stays -- ./run.sh runs the app again.
 * Runs as `sh -lc WRAP_SH sh DIR`: $1 the dir (home relative), $2 its
 * display.
 */
export const WRAP_SH = `trap : INT
printf '\\033[90m$ cd ~/%s && ./run.sh\\033[0m\\n' "$1"
cd && cd "$1" && ./run.sh
s=$?
printf '\\033[90m[run.sh ended (status %s); ./run.sh runs it again]\\033[0m\\n' "$s"
exec \${SHELL:-/bin/sh} -l`;

/** The manifest line: id, title, desc (tab separated; the `apps` CLI reads it). */
export function manifestLine(app: CodApp): string {
  return `${app.id}\t${app.title}\t${app.desc.replace(/[\t\n]/g, ' ')}`;
}

// ---------------------------------------------------------------------------
// The machine's own programs: written into ~/.local/bin at boot (it is on
// PATH, the data disk keeps them). The site has no equivalents -- its
// display apps are Wayland compositors (X11, Chromium) that this kernel's
// config cannot run (no CONFIG_INPUT_KEYBOARD/MOUSE/VT); these are the
// terminal-side versions.
// ---------------------------------------------------------------------------

/**
 * paint-test: draws a picture to /dev/fb0 (a gradient with a white box), so
 * the Display window has something to show without a GUI stack. It draws
 * with bun, which the image's kw shim installs on its first call, then
 * over the framebuffer device directly -- no package needed, no window
 * system.
 */
export function paintTestScript(): string {
  return `#!/bin/sh
# Cod's paint test: writes a picture to /dev/fb0 with bun and exits. The
# Display window shows what /dev/fb0 holds; run it, then open Display.
set -e
[ -e /dev/fb0 ] || { echo "paint-test: no /dev/fb0 (the kernel's display device)" >&2; exit 1; }
bun -e "
const f = await Bun.open('/dev/fb0', 'w');
const W = 1024, H = 768;
const data = new Uint8Array(W * H * 4);
for (let y = 0; y < H; y++) {
  const r = (y * 255) / H;
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    data[i] = x ^ y;       // B
    data[i + 1] = r;       // G
    data[i + 2] = 255 - r; // R
    data[i + 3] = 255;     // A
  }
}
for (let y = 324; y < 444; y++)
  for (let x = 392; x < 632; x++) {
    const i = (y * W + x) * 4;
    data[i] = data[i + 1] = data[i + 2] = data[i + 3] = 255;
  }
await f.write(data);
await f.close();
console.log('paint check drawn to /dev/fb0');
"
`;
}

// ---------------------------------------------------------------------------
// The machine's own commands: `help` and `apps`, written into
// ~/.local/bin at boot (it is on PATH, the data disk keeps them).
// ---------------------------------------------------------------------------

/** help: the machine's commands, the catalog's tools, and the app CLI. */
export function helpScript(): string {
  // busybox sh has its own `help` builtin, which wins over any file of the
  // same name on PATH: the command is named cod-help (help -> it).
  const tools = APPS.flatMap((app) =>
    app.tools?.length
      ? [`  ${app.tools.join(', ').padEnd(14)}${app.title} — ${app.desc}`]
      : [],
  );
  return `#!/bin/sh
# Cod machine help — written at boot by Cod's app system (it lists what the
# machine has; the catalog lives in ~/.apps).
cat <<'EOF'
This machine is Alpine Linux on unkernel (Linux on WebAssembly), running in
your browser tab. Its files live on a data disk: changes survive reloads.

Apps
  apps                   list the app catalog
  apps install <id>      install an app (fetches what it needs)
  apps run <id>          run an app in this shell
  apps remove <id>       remove an app's files
${tools.join('\n')}

Display
  paint-test             draw a picture to /dev/fb0 (the Display window shows it)
  apps run browser       NetSurf web browser on the Display window (framebuffer)

Machine
  poweroff               shut the machine down (Cod's tab offers Power on)

A command that is not installed installs itself from Alpine's repositories
when the machine has network (apk); "apk search WORD" finds packages.

(This is cod-help: busybox sh's help is a builtin, so "help" prints its own
list.)
EOF
`;
}

/**
 * The `apps` CLI: list (the default), install, run, remove -- the same
 * things the Cod tab's Apps window does, in the machine's shell.
 */
export function appsScript(): string {
  return `#!/bin/sh
# Cod's app catalog CLI — written at boot by Cod's app system. The apps live
# in ~/.apps/<id> (manifest, install.sh, run.sh); this does what the Cod
# tab's Apps window does.
dir=$HOME/.apps

list() {
	if [ ! -d "$dir" ]; then
		echo "no apps yet (Cod writes the catalog at boot)"
		return
	fi
	found=0
	for d in "$dir"/*/; do
		[ -f "$d/manifest" ] || continue
		found=1
		id=$(cut -f1 "$d/manifest")
		title=$(cut -f2 "$d/manifest")
		desc=$(cut -f3- "$d/manifest")
		if [ ! -s "$d/.test" ]; then
			state="ready (installs itself on first use)"
		elif ( cd "$d" && eval "$(cat "$d/.test")" ) >/dev/null 2>&1; then
			state="installed"
		else
			state="not installed — apps install $id"
		fi
		printf '%s\\n' "$id — $title [$state]"
		printf '    %s\\n' "$desc"
	done
	[ "$found" = 1 ] || echo "no apps yet (Cod writes the catalog at boot)"
}

need() {
	[ -n "$1" ] || { echo "usage: apps $2 <id>" >&2; exit 2; }
	[ -f "$dir/$1/install.sh" ] || { echo "no such app: $1 (apps lists them)" >&2; exit 1; }
}

install() {
	need "$1" install
	( cd "$dir" && cd "$1" && ./install.sh )
}

run() {
	need "$1" run
	( cd "$dir" && cd "$1" && exec ./run.sh )
}

remove() {
	[ -n "$1" ] || { echo "usage: apps remove <id>" >&2; exit 2; }
	[ -d "$dir/$1" ] || { echo "no such app: $1 (apps lists them)" >&2; exit 1; }
	rm -rf "$dir/$1"
	echo "removed $dir/$1"
	echo "note: tools it put in ~/.local/bin stay; delete those to uninstall them too"
}

case "\${1:-list}" in
	list) list ;;
	install) shift; install "$1" ;;
	run) shift; run "$1" ;;
	remove) shift; remove "$1" ;;
	help|-h|--help) echo "usage: apps [list|install <id>|run <id>|remove <id>]"; echo; list ;;
	*) echo "apps: unknown command: $1 (list, install, run, remove)" >&2; exit 2 ;;
esac
`;
}

// ---------------------------------------------------------------------------
// Writing the catalog into the guest (download.ts pushFile()'s shape: one
// exec per file, the content on stdin, written atomically).
// ---------------------------------------------------------------------------

const WRITE_SH = `set -e
cd ~
case "$1" in */*) d=\${1%/*};; *) d=.;; esac
mkdir -p "$d"
cat > "$1.part"
chmod "$2" "$1.part"
mv -f "$1.part" "$1"`;

/**
 * Write one file into the guest. The vsock exec occasionally drops a frame
 * (seen at boot: ~1 in 60 execs; the site's launcher retries its writes the
 * same way), so this tries twice before giving up.
 */
async function writeFile(
  vm: UnkernelVm,
  rel: string,
  content: string,
  mode = '644',
): Promise<void> {
  let last = '';
  for (let attempt = 0; attempt < 2; attempt++) {
    const r = await vm.exec('/bin/sh', ['-c', WRITE_SH, 'sh', rel, mode], {
      input: content,
      timeout: 20_000,
    });
    if (r.exitCode === 0) return;
    last = (r.stderr || r.stdout).trim() || `exit ${r.exitCode}`;
  }
  throw new Error(`writing ~/${rel} failed: ${last}`);
}

/** What one app's dir holds: the scripts, the manifest, the test, its files. */
export function appFiles(app: CodApp): Record<string, CodAppFile> {
  const files: Record<string, CodAppFile> = {
    manifest: { content: `${manifestLine(app)}\n` },
    '.test': { content: app.installed ? `${app.installed}\n` : '' },
    'install.sh': { content: installScript(app), mode: 0o755 },
    'run.sh': { content: runScript(app), mode: 0o755 },
    ...(app.files ?? {}),
  };
  return files;
}

/**
 * Write the whole catalog into the guest: every app's dir under
 * ~/.apps/<id>, and the `help` and `apps` commands in ~/.local/bin. Idempotent
 * (the site rewrites an app's files on every launch); call it once the
 * machine answers exec, and again after a failure to be sure.
 */
export async function syncGuestApps(
  vm: UnkernelVm,
  onLog?: (text: string) => void,
): Promise<void> {
  const dir = await vm.exec(
    '/bin/sh',
    ['-c', 'mkdir -p ~/.local/bin "$HOME/.apps" && echo ok',],
    { timeout: 15_000 },
  );
  if (dir.exitCode !== 0)
    throw new Error(
      `making the app dirs failed: ${(dir.stderr || dir.stdout).trim() || `exit ${dir.exitCode}`}`,
    );
  for (const app of APPS) {
    for (const [rel, file] of Object.entries(appFiles(app))) {
      await writeFile(vm, `.apps/${app.id}/${rel}`, file.content, (file.mode ?? 0o644).toString(8));
    }
  }
  // busybox sh's `help` builtin shadows a file of that name (probe: the
  // builtin won even with ~/.local/bin first on PATH), so the machine's
  // help command is cod-help; `help` at the prompt prints Cod's note and
  // the builtin's list.
  await writeFile(vm, '.local/bin/cod-help', helpScript(), '755');
  await writeFile(vm, '.local/bin/apps', appsScript(), '755');
  await writeFile(vm, '.local/bin/paint-test', paintTestScript(), '755');
  onLog?.(
    `App catalog written: ${APPS.map((a) => a.id).join(', ')} (~/.apps), ` +
      'cod-help, apps and paint-test (~/.local/bin)',
  );
}

/**
 * The install state of every app in one exec: "<id> ok" or "<id> no" per
 * app (an app with no test is always ok). Null when the machine does not
 * answer (the caller then syncs the catalog and asks again).
 */
export async function probeAppStates(
  vm: UnkernelVm,
): Promise<Record<string, boolean> | null> {
  const lines: string[] = ['cd ~ || exit 1'];
  for (const app of APPS) {
    if (!app.installed) {
      lines.push(`echo '${app.id} ok'`);
      continue;
    }
    lines.push(
      `( cd "$HOME/.apps/${app.id}" && eval ${q(app.installed)} ) >/dev/null 2>&1 && echo '${app.id} ok' || echo '${app.id} no'`,
    );
  }
  const r = await vm.exec('/bin/sh', ['-c', lines.join('\n')], { timeout: 30_000 });
  if (r.exitCode !== 0 || !r.stdout.trim()) return null;
  const states: Record<string, boolean> = {};
  for (const line of r.stdout.split('\n')) {
    const [id, state] = line.trim().split(/\s+/);
    if (id && (state === 'ok' || state === 'no')) states[id] = state === 'ok';
  }
  return states;
}