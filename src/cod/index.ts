import css1 from '../assets/common.css?inline';
import css2 from './app.css?inline';
import { mount } from 'svelte';
import App from './App.svelte';

// jsDelivr serves the page as an SVG document (it will not serve GitHub
// HTML as text/html). The XHTML body/head inside foreignObject are not
// exposed as document.body/document.head on an SVG document, so use the
// same tag lookup 0K uses.
const head =
  document.head ??
  document.getElementsByTagName('head')[0] ??
  document.documentElement;
const target =
  document.body ?? document.getElementsByTagName('body')[0];

if (!target) throw new Error('Cod mount target missing');

const style = document.createElement('style');
style.textContent = css1 + css2;
head.appendChild(style);

mount(App, { target });
