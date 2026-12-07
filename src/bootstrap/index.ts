import css1 from '../assets/common.css?inline';
import css2 from './bootstrap.css?inline';
import loader from './loader.svg';
import abundance from './abundance.svg';

// Cod is a static page on this repository's CDN. Opening it is what gives
// the browser the one thing a file:// page cannot have: a real HTTPS origin
// where 0K can install its service worker and open its tunnel.
const codPage = new URL('../index.svg', import.meta.url);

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

const abndnce = document.createElement('a');
abndnce.innerHTML = `Powered by <span>${abundance} 0K</span>`;
abndnce.href = 'https://github.com/abndnce/0k';
abndnce.target = '_blank';

body.replaceChildren(button, abndnce);

button.disabled = false;
button.onclick = () => {
  const appWindow = window.open(codPage, '_blank');
  if (!appWindow) throw new Error('failed to open Cod');
};
