import css1 from '../assets/common.css?inline';
import css2 from './bootstrap.css?inline';
import loader from './loader.svg';
import abundance from './abundance.svg';
import { mountDirect, type DirectMountOptions } from '../direct/mount';
import { createSession, type SpawnSession } from '../direct/spawn';

type CodTest = {
  session?: SpawnSession;
  mount?: DirectMountOptions;
};

// This is original Cod's CodeHS-side mechanism. A normal file:// document has
// no useful runtime, but a CodeHS run has scalinghub: it can allocate a
// container, accept files over its websocket, and run a Pulsar tunnel. The
// browser tab only needs to be a Pulsar client.
const test = (globalThis as typeof globalThis & { __COD_TEST__?: CodTest }).__COD_TEST__;
const uid = (Math.random() * 100000).toFixed(0);
const uidSpinup = test
  ? Promise.resolve()
  : fetch(`https://scalinghub.codehs.com/hub/api/spinup/${uid}/config/default`, {
      credentials: 'include',
    }).then((response) => {
      if (!response.ok) throw new Error(`CodeHS allocation returned ${response.status}`);
    });

const head =
  document.head ??
  document.getElementsByTagName('head')[0] ??
  document.documentElement;
const body = document.body ?? document.getElementsByTagName('body')[0];
if (!body) throw new Error('Cod launcher body missing');

const style = document.createElement('style');
style.textContent = css1 + css2;
head.appendChild(style);

const button = document.createElement('button');
button.innerHTML = loader;
button.disabled = true;
button.title = 'Preparing the CodeHS runtime…';

const abndnce = document.createElement('a');
abndnce.innerHTML = `Powered by <span>${abundance} 0K</span>`;
abndnce.href = 'https://github.com/abndnce/0k';
abndnce.target = '_blank';

const status = document.createElement('p');
status.className = 'cod-bootstrap-status';
status.textContent = 'Preparing CodeHS runtime…';

body.replaceChildren(button, abndnce, status);

let session: SpawnSession | undefined;
let sessionReady = Boolean(test);
let sessionError = '';

const withTimeout = <T,>(promise: Promise<T>, ms: number, message: string) =>
  new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(message)), ms);
    promise.then(resolve, reject).finally(() => clearTimeout(timer));
  });

const updateButton = () => {
  if (sessionReady) {
    button.disabled = false;
    button.title = 'Open Cod';
    status.textContent = sessionError
      ? `CodeHS runtime unavailable: ${sessionError}. Cod will use the public Pulsar tunnel.`
      : 'Cod is ready. The next tab is a Pulsar client; no hosted page is opened.';
  } else {
    button.disabled = true;
    button.title = 'Preparing the CodeHS runtime…';
  }
};

if (!test) {
  withTimeout(uidSpinup, 20_000, 'CodeHS allocation timed out')
    .then(async () => {
      const candidate = createSession(uid, window);
      await withTimeout(candidate.ready, 20_000, 'CodeHS runtime connection timed out');
      session = candidate;
      sessionReady = true;
      updateButton();
    })
    .catch((error) => {
      sessionError = error instanceof Error ? error.message : String(error);
      sessionReady = true;
      updateButton();
    });
}

updateButton();

button.onclick = () => {
  const appWindow = window.open('about:blank', '_blank');
  if (!appWindow) {
    status.textContent = 'The browser blocked the Cod tab. Allow popups for this page and try again.';
    return;
  }

  mountDirect(appWindow, {
    ...test?.mount,
    session: test?.mount?.session ?? session,
    uid: test?.mount?.uid ?? uid,
  });
};
