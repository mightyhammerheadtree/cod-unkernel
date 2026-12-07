import css1 from '../assets/common.css?inline';
import css2 from './app.css?inline';
import { mount } from 'svelte';
import App from './App.svelte';

const style = document.createElement('style');
style.textContent = css1 + css2;
document.head.appendChild(style);

mount(App, { target: document.body });