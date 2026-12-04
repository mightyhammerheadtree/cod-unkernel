var e=`*, :after, :before, ::backdrop, ::file-selector-button {
  box-sizing: border-box;
  border: 0 solid;
  margin: 0;
  padding: 0;
}

html, :host {
  -webkit-text-size-adjust: 100%;
  tab-size: 4;
  font-feature-settings: normal;
  font-variation-settings: normal;
  -webkit-tap-highlight-color: transparent;
  font-family: ui-sans-serif, system-ui, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji;
  line-height: 1.5;
}

hr {
  height: 0;
  color: inherit;
  border-top-width: 1px;
}

abbr:where([title]) {
  text-decoration: underline dotted;
}

h1, h2, h3, h4, h5, h6 {
  font-size: inherit;
  font-weight: inherit;
}

a {
  color: inherit;
  -webkit-text-decoration: inherit;
  text-decoration: inherit;
}

b, strong {
  font-weight: bolder;
}

code, kbd, samp, pre {
  font-feature-settings: normal;
  font-variation-settings: normal;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace;
  font-size: 1em;
}

small {
  font-size: 80%;
}

sub, sup {
  vertical-align: baseline;
  font-size: 75%;
  line-height: 0;
  position: relative;
}

sub {
  bottom: -.25em;
}

sup {
  top: -.5em;
}

table {
  text-indent: 0;
  border-color: inherit;
  border-collapse: collapse;
}

:-moz-focusring {
  outline: auto;
}

progress {
  vertical-align: baseline;
}

summary {
  display: list-item;
}

ol, ul, menu {
  list-style: none;
}

img, svg, video, canvas, audio, iframe, embed, object {
  vertical-align: middle;
  display: block;
}

img, video {
  max-width: 100%;
  height: auto;
}

button, input, select, optgroup, textarea, ::file-selector-button {
  font: inherit;
  font-feature-settings: inherit;
  font-variation-settings: inherit;
  letter-spacing: inherit;
  color: inherit;
  opacity: 1;
  background-color: #0000;
  border-radius: 0;
}

:where(select:is([multiple], [size])) optgroup {
  font-weight: bolder;
}

:where(select:is([multiple], [size])) optgroup option {
  padding-inline-start: 20px;
}

::file-selector-button {
  margin-inline-end: 4px;
}

::placeholder {
  opacity: 1;
}

@supports (not ((-webkit-appearance: -apple-pay-button))) or (contain-intrinsic-size: 1px) {
  ::placeholder {
    color: color-mix(in oklab, currentcolor 50%, transparent);
  }
}

textarea {
  resize: vertical;
}

::-webkit-search-decoration {
  -webkit-appearance: none;
}

::-webkit-date-and-time-value {
  min-height: 1lh;
  text-align: inherit;
}

::-webkit-datetime-edit {
  display: inline-flex;
}

::-webkit-datetime-edit-fields-wrapper {
  padding: 0;
}

::-webkit-datetime-edit, ::-webkit-datetime-edit-year-field, ::-webkit-datetime-edit-month-field, ::-webkit-datetime-edit-day-field, ::-webkit-datetime-edit-hour-field, ::-webkit-datetime-edit-minute-field, ::-webkit-datetime-edit-second-field, ::-webkit-datetime-edit-millisecond-field, ::-webkit-datetime-edit-meridiem-field {
  padding-block: 0;
}

::-webkit-calendar-picker-indicator {
  line-height: 1;
}

:-moz-ui-invalid {
  box-shadow: none;
}

button, input:where([type="button"], [type="reset"], [type="submit"]), ::file-selector-button {
  appearance: button;
}

::-webkit-inner-spin-button, ::-webkit-outer-spin-button {
  height: auto;
}

[hidden]:where(:not([hidden="until-found"])) {
  display: none !important;
}

:root {
  color-scheme: light dark;
  background-color: var(--m3c-surface);
  color: var(--m3c-on-surface);
  accent-color: var(--m3c-primary);
  --m3c-surface: light-dark(#daffec, #00120a);
  --m3c-surface-container-lowest: light-dark(#fff, #000);
  --m3c-surface-container-low: light-dark(#c1fee3, #00170f);
  --m3c-surface-container: light-dark(#b4f6d9, #001e14);
  --m3c-surface-container-high: light-dark(#aaf1d3, #00251a);
  --m3c-surface-container-highest: light-dark(#a0eccc, #002c1f);
  --m3c-on-surface: light-dark(#003627, #daffec);
  --m3c-on-surface-variant: light-dark(#326552, #81b69f);
  --m3c-outline: light-dark(#4e816c, #4c7f6b);
  --m3c-outline-variant: light-dark(#83b8a1, #1c513f);
  --m3c-inverse-surface: light-dark(#00120a, #e7fff2);
  --m3c-inverse-on-surface: light-dark(#74a891, #2b5e4b);
  --m3c-primary: light-dark(#006940, #b1ffcd);
  --m3c-on-primary: light-dark(#caffdb, #00663e);
  --m3c-primary-container: #07ffa2;
  --m3c-on-primary-container: #005c37;
  --m3c-inverse-primary: light-dark(#07ffa2, #006d42);
  --m3c-secondary: light-dark(#00684e, #65fcc8);
  --m3c-on-secondary: light-dark(#c6ffe5, #005e45);
  --m3c-secondary-container: light-dark(#65fcc8, #006c50);
  --m3c-on-secondary-container: light-dark(#005e45, #dfffef);
  --m3c-tertiary: light-dark(#00647a, #70ddff);
  --m3c-on-tertiary: light-dark(#e1f6ff, #004c5e);
  --m3c-tertiary-container: #00d2fe;
  --m3c-on-tertiary-container: #004352;
  --m3c-error: light-dark(#b31b25, #ff716c);
  --m3c-on-error: light-dark(#ffefee, #490006);
  --m3c-error-container: light-dark(#fb5151, #9f0519);
  --m3c-on-error-container: light-dark(#570008, #ffa8a3);
  --m3c-shadow: #000;
  --m3c-scrim: #000;
  --m3c-on-on-primary: light-dark(#006940, #aeffcc);
  --m3c-primary-container-subtle: light-dark(#00f299, #00341d);
  --m3c-on-primary-container-subtle: light-dark(#005532, #00c37b);
  --m3c-secondary-container-subtle: light-dark(#54edbb, #003324);
  --m3c-on-secondary-container-subtle: light-dark(#00543e, #00c293);
  --m3c-tertiary-container-subtle: light-dark(#87e1ff, #00313d);
  --m3c-on-tertiary-container-subtle: light-dark(#005063, #00bae1);
  --m3c-error-container-subtle: light-dark(#ffc7c3, #60000a);
  --m3c-on-error-container-subtle: light-dark(#970016, #ff8983);
}
`,t=`:root {
  --cod-font: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

body {
  background: var(--m3c-surface-container-lowest);
  height: 100dvh;
  overflow: hidden;
}

.m3-layer {
  position: relative;

  &:before {
    content: "";
    position: absolute;
    inset: 0;
  }

  &:after {
    border-radius: inherit;
    content: "";
    opacity: 0;
    pointer-events: none;
    background-color: currentColor;
    transition: opacity .15s;
    position: absolute;
    inset: 0;
  }
}

:disabled.m3-layer:after, button[aria-disabled="true"].m3-layer:after {
  display: none;
}

@media (hover: hover) {
  :hover.m3-layer:after, :active.m3-layer:after {
    opacity: .08;
  }
}

:focus-visible.m3-layer:after, html:not(.js) :active.m3-layer:after {
  opacity: .12;
}

.terminal-app {
  inset: auto max(.5rem, env(safe-area-inset-right))
    max(2.5rem, calc(env(safe-area-inset-bottom) + 2.5rem))
    max(.5rem, env(safe-area-inset-left));
  z-index: 80;
  background: var(--m3c-surface-container-lowest);
  width: min(72rem, 100%);
  height: min(34rem, 100dvh - 4rem);
  color: var(--m3c-on-surface);
  pointer-events: auto;
  border-radius: 1rem;
  grid-template-rows: auto 1fr;
  margin: 0 auto;
  font-size: .875rem;
  display: none;
  position: fixed;
  overflow: hidden;
  box-shadow: 0 -.5rem 2rem #0000003d, 0 1rem 3rem #00000073;

  &[open] {
    display: grid;
  }

  &::backdrop {
    background: #00000029;
  }

  &:focus {
    outline: none;
  }
}

.terminal-header {
  background: var(--m3c-surface-container-lowest);
  align-items: center;
  display: flex;
}

.terminal-tabs {
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  flex: 1;
  min-width: 0;
  min-height: 3.5rem;
  display: flex;
  overflow-x: auto;

  &::-webkit-scrollbar {
    display: none;
  }

  & .terminal-tab {
    min-width: min(9rem, 42vw);
    min-height: 3.5rem;
    color: var(--m3c-on-surface-variant);
    cursor: pointer;
    flex: 1 1 0;
    align-items: stretch;
    padding: .375rem;
    font-weight: 750;
    animation: .19s cubic-bezier(.2, 0, 0, 1) both terminal-tab-grow;
    display: flex;
    overflow: hidden;

    &:focus {
      outline: none;
    }

    &:focus-visible .terminal-tab-background {
      outline: 2px solid var(--m3c-primary);
      outline-offset: -2px;
    }

    &:hover .terminal-tab-background:after, &:active .terminal-tab-background:after {
      opacity: .08;
    }

    &.active {
      color: var(--m3c-on-primary-container-subtle);

      & .terminal-tab-background {
        background: var(--m3c-primary-container-subtle);
      }
    }
  }

  & .terminal-tab-cell {
    flex: 1 1 0;
    align-items: stretch;
    min-width: min(9rem, 42vw);
    display: flex;
    position: relative;

    & > .terminal-tab {
      flex: 1;
      min-width: 0;
    }
  }

  & .tab-close {
    z-index: 1;
    width: 1.375rem;
    height: 1.375rem;
    color: var(--m3c-on-surface-variant);
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: 999px;
    place-items: center;
    font-size: .9375rem;
    line-height: 1;
    display: grid;
    position: absolute;
    top: 50%;
    right: .5rem;
    translate: 0 -50%;

    &:hover {
      background: color-mix(in srgb, currentColor 14%, transparent);
    }

    &:focus-visible {
      outline: 2px solid var(--m3c-primary);
      outline-offset: -2px;
    }
  }

  & .terminal-tab-background {
    pointer-events: none;
    background: none;
    border-radius: .875rem;
    flex: 1;
    justify-content: center;
    align-items: center;
    min-width: 0;
    padding: 0 .75rem;
    transition: background-color .15s, outline-color .15s;
    display: flex;

    & span {
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
    }
  }
}

.terminal-empty button {
  background: var(--m3c-secondary-container-subtle);
  box-shadow: inset 0 0 0 1px var(--m3c-outline);
  color: var(--m3c-on-secondary-container-subtle);
  cursor: pointer;
  border-radius: 999px;
  padding: 0 1ch;
  font-weight: 750;
}

.new-terminal {
  width: 3.5rem;
  height: 3.5rem;
  color: var(--m3c-on-surface-variant);
  cursor: pointer;
  flex: none;
  align-items: stretch;
  display: flex;

  &:focus {
    outline: none;
  }

  &:focus-visible .new-terminal-background {
    outline-offset: -2px;
    outline: 2px solid;
  }

  &:hover .new-terminal-background:after, &:active .new-terminal-background:after {
    opacity: .08;
  }
}

.new-terminal-background {
  pointer-events: none;
  background: none;
  border-radius: .875rem;
  flex: 1;
  place-items: center;
  min-width: 0;
  margin: .375rem;
  transition: outline-color .15s;
  display: grid;
}

@keyframes terminal-tab-grow {
  from {
    opacity: 0;
    flex-grow: 0;
    min-width: 0;
  }
}

.task-list {
  overflow: auto;
}

.task-entry {
  overflow: hidden;

  &.finished .task-summary {
    color: var(--m3c-on-surface-variant);
    opacity: .62;
  }

  &.error .task-summary {
    color: var(--m3c-on-error-container-subtle);
  }
}

.task-summary {
  background: var(--m3c-surface-container-lowest);
  width: 100%;
  height: 2rem;
  color: var(--m3c-on-surface);
  text-align: left;
  cursor: pointer;
  align-items: center;
  gap: 1ch;
  padding-inline: 1ch;
  display: flex;

  &:hover {
    background: var(--m3c-surface-container-low);
  }

  & .task-chevron {
    color: var(--m3c-primary);
    font-family: var(--cod-font);
    flex: none;
    font-weight: 850;
  }

  & .task-label {
    min-width: 0;
    color: var(--m3c-on-surface);
    flex: 1;
    align-items: center;
    font-weight: 700;
    display: flex;

    & .task-title {
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
      color: var(--m3c-on-surface-variant);
      font-weight: 500;
      overflow: hidden;
    }

    & .task-loader {
      object-fit: contain;
      flex: none;
      width: 2.25ch;
      height: 2.25ch;
      margin-inline-start: .5ch;
    }
  }
}

.terminal-app pre {
  background: var(--m3c-surface-container-lowest);
  min-height: 0;
  color: var(--m3c-on-surface);
  font: .875rem/1.5 var(--cod-font);
  white-space: pre-wrap;
  user-select: text;
  padding: 1ch;
  overflow: auto;
}

.empty {
  color: var(--m3c-on-surface-variant);
  padding: 1rem;
}

.terminal-empty {
  text-align: center;
  place-content: center;
  gap: .5rem;
  min-height: 12rem;
  display: grid;
}

@media (width <= 640px) {
  .terminal-app {
    border-radius: 1rem 1rem .75rem .75rem;
    height: min(30rem, 100dvh - 3rem);
  }

  .terminal-header {
    align-items: stretch;
  }
}

@media (height <= 460px) {
  .terminal-app {
    height: calc(100dvh - 1rem);
  }
}

.cod-ansi-black {
  color: light-dark(#303030, #848484);
}

.cod-ansi-red {
  color: light-dark(#ae3e0c, #ffa17f);
}

.cod-ansi-green {
  color: light-dark(#007246, #3ad18b);
}

.cod-ansi-yellow {
  color: light-dark(#597700, #a5cf3e);
}

.cod-ansi-blue {
  color: light-dark(#00699d, #75c3ff);
}

.cod-ansi-magenta {
  color: light-dark(#8c3fb4, #e2a4ff);
}

.cod-ansi-cyan {
  color: light-dark(#006e79, #3fcdde);
}

.cod-ansi-white {
  color: light-dark(#525252, #ddd);
}

.cod-ansi-bright-black {
  color: light-dark(#6a6a6a, #a6a6a6);
}

.cod-ansi-bright-red {
  color: light-dark(#c9450f, #ffbda7);
}

.cod-ansi-bright-green {
  color: light-dark(#008352, #48e69c);
}

.cod-ansi-bright-yellow {
  color: light-dark(#658700, #bae750);
}

.cod-ansi-bright-blue {
  color: light-dark(#0079b1, #a7d7ff);
}

.cod-ansi-bright-magenta {
  color: light-dark(#9a51c5, #ecc3ff);
}

.cod-ansi-bright-cyan {
  color: light-dark(#007e88, #57e4f3);
}

.cod-ansi-bright-white {
  color: light-dark(#1b1b1b, #f3f3f3);
}
`;const n=globalThis.process?.env?.NODE_ENV;var r=n&&!n.toLowerCase().startsWith(`prod`),i=Array.isArray,a=Array.prototype.indexOf,o=Array.prototype.includes,s=Array.from,c=Object.defineProperty,l=Object.getOwnPropertyDescriptor,u=Object.getOwnPropertyDescriptors,d=Object.prototype,f=Array.prototype,p=Object.getPrototypeOf,m=Object.isExtensible;const h=()=>{};function g(e){for(var t=0;t<e.length;t++)e[t]()}function _(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}const v=1024,y=2048,b=4096,x=8192,S=32768,C=1<<25,w=65536,ee=1<<25,te=65536,ne=1<<21,re=1<<23,T=Symbol(`$state`),ie=Symbol(`legacy props`),ae=Symbol(``),oe=Symbol(`proxy path`),se=Symbol(`attributes`),ce=Symbol(`class`),le=Symbol(`style`),ue=Symbol(`text`),E=Symbol(`form reset`),de=Symbol(`hmr anchor`),fe=new class extends Error{name=`StaleReactionError`;message="The reaction that called `getAbortSignal()` was re-run or destroyed"},pe=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`);function me(e){if(r){let t=Error(`lifecycle_outside_component\n\`${e}(...)\` can only be used during component initialisation\nhttps://svelte.dev/e/lifecycle_outside_component`);throw t.name=`Svelte error`,t}else throw Error(`https://svelte.dev/e/lifecycle_outside_component`)}function he(){if(r){let e=Error("async_derived_orphan\nCannot create a `$derived(...)` with an `await` expression outside of an effect tree\nhttps://svelte.dev/e/async_derived_orphan");throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/async_derived_orphan`)}function D(){if(r){let e=Error(`derived_references_self
A derived value cannot reference itself recursively
https://svelte.dev/e/derived_references_self`);throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/derived_references_self`)}function ge(e,t,n){if(r){let r=Error(`each_key_duplicate\n${n?`Keyed each block has duplicate key \`${n}\` at indexes ${e} and ${t}`:`Keyed each block has duplicate key at indexes ${e} and ${t}`}\nhttps://svelte.dev/e/each_key_duplicate`);throw r.name=`Svelte error`,r}else throw Error(`https://svelte.dev/e/each_key_duplicate`)}function _e(e,t,n){if(r){let r=Error(`each_key_volatile\nKeyed each block has key that is not idempotent — the key for item at index ${e} was \`${t}\` but is now \`${n}\`. Keys must be the same each time for a given item\nhttps://svelte.dev/e/each_key_volatile`);throw r.name=`Svelte error`,r}else throw Error(`https://svelte.dev/e/each_key_volatile`)}function ve(e){if(r){let t=Error(`effect_in_teardown\n\`${e}\` cannot be used inside an effect cleanup function\nhttps://svelte.dev/e/effect_in_teardown`);throw t.name=`Svelte error`,t}else throw Error(`https://svelte.dev/e/effect_in_teardown`)}function ye(){if(r){let e=Error(`effect_in_unowned_derived
Effect cannot be created inside a \`$derived\` value that was not itself created inside an effect
https://svelte.dev/e/effect_in_unowned_derived`);throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}function be(e){if(r){let t=Error(`effect_orphan\n\`${e}\` can only be used inside an effect (e.g. during component initialisation)\nhttps://svelte.dev/e/effect_orphan`);throw t.name=`Svelte error`,t}else throw Error(`https://svelte.dev/e/effect_orphan`)}function xe(){if(r){let e=Error(`effect_update_depth_exceeded
Maximum update depth exceeded. This typically indicates that an effect reads and writes the same piece of state
https://svelte.dev/e/effect_update_depth_exceeded`);throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function Se(e){if(r){let t=Error(`props_invalid_value\nCannot do \`bind:${e}={undefined}\` when \`${e}\` has a fallback value\nhttps://svelte.dev/e/props_invalid_value`);throw t.name=`Svelte error`,t}else throw Error(`https://svelte.dev/e/props_invalid_value`)}function Ce(e){if(r){let t=Error(`rune_outside_svelte\nThe \`${e}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files\nhttps://svelte.dev/e/rune_outside_svelte`);throw t.name=`Svelte error`,t}else throw Error(`https://svelte.dev/e/rune_outside_svelte`)}function we(){if(r){let e=Error("state_descriptors_fixed\nProperty descriptors defined on `$state` objects must contain `value` and always be `enumerable`, `configurable` and `writable`.\nhttps://svelte.dev/e/state_descriptors_fixed");throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}function Te(){if(r){let e=Error(`state_prototype_fixed
Cannot set prototype of \`$state\` object
https://svelte.dev/e/state_prototype_fixed`);throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/state_prototype_fixed`)}function Ee(){if(r){let e=Error("state_unsafe_mutation\nUpdating state inside `$derived(...)`, `$inspect(...)` or a template expression is forbidden. If the value should not be reactive, declare it without `$state`\nhttps://svelte.dev/e/state_unsafe_mutation");throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}function De(){if(r){let e=Error("svelte_boundary_reset_onerror\nA `<svelte:boundary>` `reset` function cannot be called while an error is still being handled\nhttps://svelte.dev/e/svelte_boundary_reset_onerror");throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}const Oe={},O=Symbol(`uninitialized`),ke=Symbol(`filename`);var Ae=`font-weight: bold`,k=`font-weight: normal`;function je(e){r?console.warn(`%c[svelte] await_reactivity_loss\n%cDetected reactivity loss when reading \`${e}\`. This happens when state is read in an async function after an earlier \`await\`\nhttps://svelte.dev/e/await_reactivity_loss`,Ae,k):console.warn(`https://svelte.dev/e/await_reactivity_loss`)}function Me(e,t){r?console.warn(`%c[svelte] await_waterfall\n%cAn async derived, \`${e}\` (${t}) was not read immediately after it resolved. This often indicates an unnecessary waterfall, which can slow down your app\nhttps://svelte.dev/e/await_waterfall`,Ae,k):console.warn(`https://svelte.dev/e/await_waterfall`)}function Ne(){r?console.warn(`%c[svelte] derived_inert
%cReading a derived belonging to a now-destroyed effect may result in stale values
https://svelte.dev/e/derived_inert`,Ae,k):console.warn(`https://svelte.dev/e/derived_inert`)}function Pe(e,t,n){r?console.warn(`%c[svelte] hydration_attribute_changed\n%cThe \`${e}\` attribute on \`${t}\` changed its value between server and client renders. The client value, \`${n}\`, will be ignored in favour of the server value\nhttps://svelte.dev/e/hydration_attribute_changed`,Ae,k):console.warn(`https://svelte.dev/e/hydration_attribute_changed`)}function Fe(e){r?console.warn(`%c[svelte] hydration_mismatch\n%c${e?`Hydration failed because the initial UI does not match what was rendered on the server. The error occurred near ${e}`:`Hydration failed because the initial UI does not match what was rendered on the server`}\nhttps://svelte.dev/e/hydration_mismatch`,Ae,k):console.warn(`https://svelte.dev/e/hydration_mismatch`)}function Ie(e){r?console.warn(`%c[svelte] state_proxy_equality_mismatch\n%cReactive \`$state(...)\` proxies and the values they proxy have different identities. Because of this, comparisons with \`${e}\` will produce unexpected results\nhttps://svelte.dev/e/state_proxy_equality_mismatch`,Ae,k):console.warn(`https://svelte.dev/e/state_proxy_equality_mismatch`)}function Le(){r?console.warn("%c[svelte] svelte_boundary_reset_noop\n%cA `<svelte:boundary>` `reset` function only resets the boundary the first time it is called\nhttps://svelte.dev/e/svelte_boundary_reset_noop",Ae,k):console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`)}let A=!1;function Re(e){A=e}let j;function M(e){if(e===null)throw Fe(),Oe;return j=e}function ze(){return M(Mn(j))}function N(e){if(A){if(Mn(j)!==null)throw Fe(),Oe;j=e}}function Be(e=1){if(A){for(var t=e,n=j;t--;)n=Mn(n);j=n}}function Ve(e=!0){for(var t=0,n=j;;){if(n.nodeType===8){var r=n.data;if(r===`]`){if(t===0)return n;--t}else (r===`[`||r===`[!`||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=Mn(n);e&&n.remove(),n=i}}function He(e){if(!e||e.nodeType!==8)throw Fe(),Oe;return e.data}function Ue(e){return e===this.v}function We(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}function Ge(e){return!We(e,this.v)}function Ke(e,t){return e.label=t,qe(e.v,t),e}function qe(e,t){return e?.[oe]?.(t),e}function Je(e){let t=Error(),n=Ye();return n.length===0?null:(n.unshift(`
`),c(t,`stack`,{value:n.join(`
`)}),c(t,`name`,{value:e}),t)}function Ye(){let e=Error.stackTraceLimit;Error.stackTraceLimit=1/0;let t=Error().stack;if(Error.stackTraceLimit=e,!t)return[];let n=t.split(`
`),r=[];for(let e=0;e<n.length;e++){let t=n[e],i=t.replaceAll(`\\`,`/`);if(t.trim()!==`Error`){if(t.includes(`validate_each_keys`))return[];i.includes(`svelte/src/internal`)||i.includes(`node_modules/.vite`)||r.push(t)}}return r}let P=null;function Xe(e){P=e}let Ze=null;function Qe(e){Ze=e}let $e=null;function et(e){$e=e}function tt(e,t=!1,n){P={p:P,i:!1,c:null,e:null,s:e,x:null,r:W,l:null},r&&(P.function=n,$e=n)}function nt(e){var t=P,n=t.e;if(n!==null){t.e=null;for(var i of n)qn(i)}return e!==void 0&&(t.x=e),t.i=!0,P=t.p,r&&($e=P?.function??null),e??{}}function rt(){return!0}let it=[];function at(){var e=it;it=[],g(e)}function ot(e){if(it.length===0&&!xt){var t=it;queueMicrotask(()=>{t===it&&at()})}it.push(e)}function st(){for(;it.length>0;)at()}const ct=new WeakMap;function lt(e){var t=W;if(t===null)return U.f|=re,e;if(r&&e instanceof Error&&!ct.has(e)&&ct.set(e,dt(e,t)),!(t.f&32768)&&!(t.f&4))throw r&&!t.parent&&e instanceof Error&&ft(e),e;ut(e,t)}function ut(e,t){for(;t!==null;){if(t.f&128){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw r&&e instanceof Error&&ft(e),e}function dt(e,t){let n=l(e,`message`);if(!(n&&!n.configurable)){for(var r=En?`  `:`	`,i=`\n${r}in ${t.fn?.name||`<unknown>`}`,a=t.ctx;a!==null;)i+=`\n${r}in ${a.function?.[ke].split(`/`).pop()}`,a=a.p;return{message:e.message+`\n${i}\n`,stack:e.stack?.split(`
`).filter(e=>!e.includes(`svelte/src/internal`)).join(`
`)}}}function ft(e){let t=ct.get(e);t&&(c(e,`message`,{value:t.message}),c(e,`stack`,{value:t.stack}))}function F(e,t){e.f=e.f&-7169|t}function pt(e){e.f&512||e.deps===null?F(e,v):F(e,b)}function mt(e){if(e!==null)for(let t of e)!(t.f&2)||!(t.f&65536)||(t.f^=te,mt(t.deps))}function ht(e,t,n){e.f&2048?t.add(e):e.f&4096&&n.add(e),mt(e.deps),F(e,v)}let gt=!1;function _t(e){var t=gt;try{return gt=!1,[e(),gt]}finally{gt=t}}let vt=null,I=null,yt=null,L=null,bt=null,xt=!1,St=!1,Ct=null,wt=null;var Tt=0,Et=new Set;let Dt=1;var Ot=class e{id=Dt++;#e=!1;linked=!0;#t=null;#n=null;async_deriveds=new Map;current=new Map;previous=new Map;unblocked=new Set;#r=new Set;#i=new Set;#a=new Set;#o=0;#s=new Map;#c=null;#l=[];#u=[];#d=new Set;#f=new Set;#p=new Map;#m=new Set;is_fork=!1;#h=!1;#g(){if(this.is_fork)return!0;for(let n of this.#s.keys()){for(var e=n,t=!1;e.parent!==null;){if(this.#p.has(e)){t=!0;break}e=e.parent}if(!t)return!0}return!1}skip_effect(e){this.#p.has(e)||this.#p.set(e,{d:[],m:[]}),this.#m.delete(e)}unskip_effect(e,t=e=>this.schedule(e)){var n=this.#p.get(e);if(n){this.#p.delete(e);for(var r of n.d)F(r,y),t(r);for(r of n.m)F(r,b),t(r)}this.#m.add(e)}#_(){if(this.#e=!0,Tt++>1e3&&(this.#C(),At()),r)for(let e of this.current.keys())Et.add(e);if(!this.#g()){for(let e of this.#d)this.#f.delete(e),F(e,y),this.schedule(e);for(let e of this.#f)F(e,b),this.schedule(e)}let t=this.#l;this.#l=[],this.apply();var n=Ct=[],i=[],a=wt=[];for(let e of t)try{this.#v(e,n,i)}catch(t){throw Lt(e),t}if(I=null,a.length>0){var o=e.ensure();for(let e of a)o.schedule(e)}if(Ct=null,wt=null,this.#g()){this.#x(i),this.#x(n);for(let[e,t]of this.#p)It(e,t);a.length>0&&I.#_();return}let s=this.#y();if(s){s.#b(this);return}this.#d.clear(),this.#f.clear();for(let e of this.#r)e(this);this.#r.clear(),yt=this,Mt(i),Mt(n),yt=null,this.#c?.resolve();var c=I;if(this.linked&&this.#o===0&&this.#C(),this.#l.length>0){c===null&&(c=this,this.#S());let e=c;e.#l.push(...this.#l.filter(t=>!e.#l.includes(t)))}c!==null&&c.#_()}#v(e,t,n){e.f^=v;for(var r=e.first;r!==null;){var i=r.f,a=(i&96)!=0;if(!(a&&i&1024||i&8192||this.#p.has(r))&&r.fn!==null){a?r.f^=v:i&4?t.push(r):Dr(r)&&(i&16&&this.#f.add(r),Mr(r));var o=r.first;if(o!==null){r=o;continue}}for(;r!==null;){var s=r.next;if(s!==null){r=s;break}r=r.parent}}}#y(){for(var e=this.#t;e!==null;){if(!e.is_fork){for(let[t,[,n]]of this.current)if(e.current.has(t)&&!n)return e}e=e.#t}return null}#b(e){for(let[t,n]of e.current)!this.previous.has(t)&&e.previous.has(t)&&this.previous.set(t,e.previous.get(t)),this.current.set(t,n);for(let[t,n]of e.async_deriveds){let e=this.async_deriveds.get(t);e&&n.promise.then(e.resolve)}let t=e=>{var n=e.reactions;if(n!==null)for(let e of n){var r=e.f;if(r&2)t(e);else{var i=e;r&4194320&&!this.async_deriveds.has(i)&&(this.#f.delete(i),F(i,y),this.schedule(i))}}};for(let e of this.current.keys())t(e);this.oncommit(()=>e.discard()),e.#C(),I=this,this.#_()}#x(e){for(var t=0;t<e.length;t+=1)ht(e[t],this.#d,this.#f)}capture(e,t,n=!1){e.v!==O&&!this.previous.has(e)&&this.previous.set(e,e.v),e.f&8388608||(this.current.set(e,[t,n]),L?.set(e,t)),this.is_fork||(e.v=t)}activate(){I=this}deactivate(){I=null,L=null}flush(){try{r&&Et.clear(),St=!0,I=this,this.#_()}finally{if(Tt=0,bt=null,Ct=null,wt=null,St=!1,I=null,L=null,cn.clear(),r)for(let e of Et)e.updated=null}}discard(){for(let e of this.#i)e(this);this.#i.clear(),this.#a.clear(),this.#C()}register_created_effect(e){this.#u.push(e)}increment(e,t){if(this.#o+=1,e){let e=this.#s.get(t)??0;this.#s.set(t,e+1)}}decrement(e,t){if(--this.#o,e){let e=this.#s.get(t)??0;e===1?this.#s.delete(t):this.#s.set(t,e-1)}this.#h||(this.#h=!0,ot(()=>{this.#h=!1,this.linked&&this.flush()}))}transfer_effects(e,t){for(let t of e)this.#d.add(t);for(let e of t)this.#f.add(e);e.clear(),t.clear()}oncommit(e){this.#r.add(e)}ondiscard(e){this.#i.add(e)}on_fork_commit(e){this.#a.add(e)}run_fork_commit_callbacks(){for(let e of this.#a)e(this);this.#a.clear()}settled(){return(this.#c??=_()).promise}static ensure(){if(I===null){let t=I=new e;t.#S(),!St&&!xt&&ot(()=>{t.#e||t.flush()})}return I}apply(){L=null}schedule(e){if(bt=e,e.b?.is_pending&&e.f&16777228&&!(e.f&32768)){e.b.defer_effect(e);return}for(var t=e;t.parent!==null;){t=t.parent;var n=t.f;if(Ct!==null&&t===W&&(U===null||!(U.f&2)))return;if(n&96){if(!(n&1024))return;t.f^=v}}this.#l.push(t)}#S(){vt===null?vt=this:(vt.#n=this,this.#t=vt),vt=this}#C(){var e=this.#t,t=this.#n;e===null||(e.#n=t),t===null?vt=e:t.#t=e,this.linked=!1}};function kt(e){var t=xt;xt=!0;try{var n;for(e&&(I!==null&&!I.is_fork&&I.flush(),n=e());;){if(st(),I===null)return n;I.flush()}}finally{xt=t}}function At(){if(r){var e=new Map;for(let n of I.current.keys())for(let[r,i]of n.updated??[]){var t=e.get(r);t||(t={error:i.error,count:0},e.set(r,t)),t.count+=i.count}for(let t of e.values())t.error&&console.error(t.error)}try{xe()}catch(e){r&&c(e,`stack`,{value:``}),ut(e,bt)}}let jt=null;function Mt(e){var t=e.length;if(t!==0){for(var n=0;n<t;){var r=e[n++];if(!(r.f&24576)&&Dr(r)&&(jt=new Set,Mr(r),r.deps===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&ar(r),jt?.size>0)){cn.clear();for(let e of jt){if(e.f&24576)continue;let t=[e],n=e.parent;for(;n!==null;)jt.has(n)&&(jt.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||Mr(n)}}jt.clear()}}jt=null}}function Nt(e,t,n,r){if(!n.has(e)&&(n.add(e),e.reactions!==null))for(let i of e.reactions){let e=i.f;e&2?Nt(i,t,n,r):e&4194320&&!(e&2048)&&Pt(i,t,r)&&(F(i,y),Ft(i))}}function Pt(e,t,n){let r=n.get(e);if(r!==void 0)return r;if(e.deps!==null)for(let r of e.deps){if(o.call(t,r))return!0;if(r.f&2&&Pt(r,t,n))return n.set(r,!0),!0}return n.set(e,!1),!1}function Ft(e){I.schedule(e)}function It(e,t){if(!(e.f&32&&e.f&1024)){e.f&2048?t.d.push(e):e.f&4096&&t.m.push(e),F(e,v);for(var n=e.first;n!==null;)It(n,t),n=n.next}}function Lt(e){F(e,v);for(var t=e.first;t!==null;)Lt(t),t=t.next}function Rt(e){let t=0,n=fn(0),i;return r&&Ke(n,`createSubscriber version`),()=>{Wn()&&(K(n),Zn(()=>(t===0&&(i=Ir(()=>e(()=>gn(n)))),t+=1,()=>{ot(()=>{--t,t===0&&(i?.(),i=void 0,gn(n))})})))}}var zt=589824;function Bt(e,t,n,r){new Vt(e,t,n,r)}var Vt=class{parent;is_pending=!1;transform_error;#e;#t=A?j:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;#l=0;#u=0;#d=!1;#f=new Set;#p=new Set;#m=null;#h=Rt(()=>(this.#m=fn(this.#l),r&&Ke(this.#m,`$effect.pending()`),()=>{this.#m=null}));constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=W;t.b=this,t.f|=128,n(e)},this.parent=W.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=Qn(()=>{if(A){let e=this.#t;ze();let t=e.data===`[!`;if(e.data.startsWith(`[?`)){let t=JSON.parse(e.data.slice(2));this.#_(t)}else t?this.#v():this.#g()}else this.#y()},zt),A&&(this.#e=j)}#g(){try{this.#a=$n(()=>this.#r(this.#e))}catch(e){this.error(e)}}#_(e){let t=this.#n.failed;t&&(this.#s=$n(()=>{t(this.#e,()=>e,()=>()=>{})}))}#v(){let e=this.#n.pending;e&&(this.is_pending=!0,this.#o=$n(()=>e(this.#e)),ot(()=>{var e=this.#c=document.createDocumentFragment(),t=An();e.append(t),this.#a=this.#x(()=>$n(()=>this.#r(t))),this.#u===0&&(this.#e.before(e),this.#c=null,or(this.#o,()=>{this.#o=null}),this.#b(I))}))}#y(){try{if(this.is_pending=this.has_pending_snippet(),this.#u=0,this.#l=0,this.#a=$n(()=>{this.#r(this.#e)}),this.#u>0){var e=this.#c=document.createDocumentFragment();ur(this.#a,e);let t=this.#n.pending;this.#o=$n(()=>t(this.#e))}else this.#b(I)}catch(e){this.error(e)}}#b(e){this.is_pending=!1,e.transfer_effects(this.#f,this.#p)}defer_effect(e){ht(e,this.#f,this.#p)}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!this.#n.pending}#x(e){var t=W,n=U,r=P;gr(this.#i),hr(this.#i),Xe(this.#i.ctx);try{return Ot.ensure(),e()}catch(e){return lt(e),null}finally{gr(t),hr(n),Xe(r)}}#S(e,t){if(!this.has_pending_snippet()){this.parent&&this.parent.#S(e,t);return}this.#u+=e,this.#u===0&&(this.#b(t),this.#o&&or(this.#o,()=>{this.#o=null}),this.#c&&=(this.#e.before(this.#c),null))}update_pending_count(e,t){this.#S(e,t),this.#l+=e,!(!this.#m||this.#d)&&(this.#d=!0,ot(()=>{this.#d=!1,this.#m&&mn(this.#m,this.#l)}))}get_effect_pending(){return this.#h(),K(this.#m)}error(e){if(!this.#n.onerror&&!this.#n.failed)throw e;I?.is_fork?(this.#a&&I.skip_effect(this.#a),this.#o&&I.skip_effect(this.#o),this.#s&&I.skip_effect(this.#s),I.on_fork_commit(()=>{this.#C(e)})):this.#C(e)}#C(e){this.#a&&=(rr(this.#a),null),this.#o&&=(rr(this.#o),null),this.#s&&=(rr(this.#s),null),A&&(M(this.#t),Be(),M(Ve()));var t=this.#n.onerror;let n=this.#n.failed;var r=!1,i=!1;let a=()=>{if(r){Le();return}r=!0,i&&De(),this.#s!==null&&or(this.#s,()=>{this.#s=null}),this.#x(()=>{this.#y()})},o=e=>{try{i=!0,t?.(e,a),i=!1}catch(e){ut(e,this.#i&&this.#i.parent)}n&&(this.#s=this.#x(()=>{try{return $n(()=>{var t=W;t.b=this,t.f|=128,n(this.#e,()=>e,()=>a)})}catch(e){return ut(e,this.#i.parent),null}}))};ot(()=>{var t;try{t=this.transform_error(e)}catch(e){ut(e,this.#i&&this.#i.parent);return}typeof t==`object`&&t&&typeof t.then==`function`?t.then(o,e=>ut(e,this.#i&&this.#i.parent)):o(t)})}};function Ht(e,t,n,r){let i=rt()?Yt:$t;var a=e.filter(e=>!e.settled);if(n.length===0&&a.length===0){r(t.map(i));return}var o=W,s=Ut(),c=a.length===1?a[0].promise:a.length>1?Promise.all(a.map(e=>e.promise)):null;function l(e){if(!(o.f&16384)){s();try{r(e)}catch(e){ut(e,o)}Wt()}}var u=Gt();if(n.length===0){c.then(()=>l(t.map(i))).finally(u);return}function d(){Promise.all(n.map(e=>Zt(e))).then(e=>l([...t.map(i),...e])).catch(e=>ut(e,o)).finally(u)}c?c.then(()=>{s(),d(),Wt()}):d()}function Ut(){var e=W,t=U,n=P,i=I;if(r)var a=Ze;return function(o=!0){gr(e),hr(t),Xe(n),o&&!(e.f&16384)&&(i?.activate(),i?.apply()),r&&(qt(null),Qe(a))}}function Wt(e=!0){gr(null),hr(null),Xe(null),e&&I?.deactivate(),r&&(qt(null),Qe(null))}function Gt(){var e=W,t=e.b,n=I,r=t.is_rendered();return t.update_pending_count(1,n),n.increment(r,e),()=>{t.update_pending_count(-1,n),n.decrement(r,e)}}let Kt=null;function qt(e){Kt=e}const Jt=new Set;function Yt(e){return W!==null&&(W.f|=524288),{ctx:P,deps:null,effects:null,equals:Ue,f:2050,fn:e,reactions:null,rv:0,v:O,wv:0,parent:W,ac:null}}const Xt=Symbol(`obsolete`);function Zt(e,t,n){let i=W;i===null&&he();var a=void 0,o=fn(O);r&&(o.label=t??e.toString());var s=!U,c=new Set;return Xn(()=>{var t=W;r&&(Kt={effect:t,effect_deps:new Set,warned:!1});var l=_();a=l.promise;try{Promise.resolve(e()).then(l.resolve,e=>{e!==fe&&l.reject(e)}).finally(Wt)}catch(e){l.reject(e),Wt()}if(r){if(Kt){if(t.deps!==null)for(let e=0;e<yr;e+=1)Kt.effect_deps.add(t.deps[e]);if(G!==null)for(let e=0;e<G.length;e+=1)Kt.effect_deps.add(G[e])}Kt=null}var u=I;if(s){if(t.f&32768)var d=Gt();if(i.b.is_rendered())u.async_deriveds.get(t)?.reject(Xt);else for(let e of c.values())e.reject(Xt);c.add(l),u.async_deriveds.set(t,l)}let f=(e,i=void 0)=>{r&&(Kt=null),d?.(),c.delete(l),i!==Xt&&(u.activate(),i?(o.f|=re,mn(o,i)):(o.f&8388608&&(o.f^=re),mn(o,e),r&&n!==void 0&&(Jt.add(o),setTimeout(()=>{Jt.has(o)&&!(t.f&16384)&&(Me(o.label,n),Jt.delete(o))}))),u.deactivate())};l.promise.then(f,e=>f(null,e||`unknown`))}),Gn(()=>{for(let e of c)e.reject(Xt)}),r&&(o.f|=4194304),new Promise(e=>{function t(n){function r(){n===a?e(o):t(a)}n.then(r,r)}t(a)})}function Qt(e){let t=Yt(e);return vr(t),t}function $t(e){let t=Yt(e);return t.equals=Ge,t}function en(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)rr(t[n])}}let tn=[];function nn(e){var t,n=W,i=e.parent;if(!fr&&i!==null&&e.v!==O&&i.f&24576)return Ne(),e.v;if(gr(i),r){let r=sn;ln(new Set);try{o.call(tn,e)&&D(),tn.push(e),e.f&=-65537,en(e),t=kr(e)}finally{gr(n),ln(r),tn.pop()}}else try{e.f&=-65537,en(e),t=kr(e)}finally{gr(n)}return t}function rn(e){var t=nn(e);if(!e.equals(t)&&(e.wv=Er(),(!I?.is_fork||e.deps===null)&&(I===null?e.v=t:(I.capture(e,t,!0),yt?.capture(e,t,!0)),e.deps===null))){F(e,v);return}fr||(L===null?pt(e):(Wn()||I?.is_fork)&&L.set(e,t))}function an(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.ac)&&(t.teardown?.(),t.ac?.abort(fe),t.fn!==null&&(t.teardown=h),t.ac=null,jr(t,0),tr(t))}function on(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&Mr(t)}let sn=new Set;const cn=new Map;function ln(e){sn=e}let un=!1;function dn(){un=!0}function fn(e,t){return{f:0,v:e,reactions:null,equals:Ue,rv:0,wv:0}}function R(e,t){let n=fn(e,t);return vr(n),n}function pn(e,t=!1,n=!0){let r=fn(e);return t||(r.equals=Ge),r}function z(e,t,n=!1){U!==null&&(!mr||U.f&131072)&&rt()&&U.f&4325394&&(_r===null||!o.call(_r,e))&&Ee();let i=n?yn(t):t;return r&&qe(i,e.label),mn(e,i,wt)}function mn(e,t,n=null){if(!e.equals(t)){cn.set(e,fr?t:e.v);var i=Ot.ensure();if(i.capture(e,t),r){if(W!==null){e.updated??=new Map;let t=(e.updated.get(``)?.count??0)+1;if(e.updated.set(``,{error:null,count:t}),t>5){let t=Je(`updated at`);if(t!==null){let n=e.updated.get(t.stack);n||(n={error:t,count:0},e.updated.set(t.stack,n)),n.count++}}}W!==null&&(e.set_during_effect=!0)}if(e.f&2){let t=e;e.f&2048&&nn(t),L===null&&pt(t)}e.wv=Er(),_n(e,y,n),rt()&&W!==null&&W.f&1024&&!(W.f&96)&&(br===null?xr([e]):br.push(e)),!i.is_fork&&sn.size>0&&!un&&hn()}return t}function hn(){un=!1;for(let e of sn){e.f&1024&&F(e,b);let t;try{t=Dr(e)}catch{t=!0}t&&Mr(e)}sn.clear()}function gn(e){z(e,e.v+1)}function _n(e,t,n){var r=e.reactions;if(r!==null)for(var i=rt(),a=r.length,o=0;o<a;o++){var s=r[o],c=s.f;if(!(!i&&s===W)){var l=(c&y)==0;if(l&&F(s,t),c&131072)sn.add(s);else if(c&2){var u=s;L?.delete(u),c&65536||(c&512&&(W===null||!(W.f&2097152))&&(s.f|=te),_n(u,b,n))}else if(l){var d=s;c&16&&jt!==null&&jt.add(d),n===null?Ft(d):n.push(d)}}}}const vn=/^[a-zA-Z_$][a-zA-Z_$0-9]*$/;function yn(e){if(typeof e!=`object`||!e||T in e)return e;let t=p(e);if(t!==d&&t!==f)return e;var n=new Map,a=i(e),o=R(0),s=null,c=wr,u=e=>{if(wr===c)return e();var t=U,n=wr;hr(null),Tr(c);var r=e();return hr(t),Tr(n),r};a&&(n.set(`length`,R(e.length,s)),r&&(e=Cn(e)));var m=``;let h=!1;function g(e){if(!h){h=!0,m=e,Ke(o,`${m} version`);for(let[e,t]of n)Ke(t,bn(m,e));h=!1}}return new Proxy(e,{defineProperty(e,t,i){(!(`value`in i)||i.configurable===!1||i.enumerable===!1||i.writable===!1)&&we();var a=n.get(t);return a===void 0?u(()=>{var e=R(i.value,s);return n.set(t,e),r&&typeof t==`string`&&Ke(e,bn(m,t)),e}):z(a,i.value,!0),!0},deleteProperty(e,t){var i=n.get(t);if(i===void 0){if(t in e){let e=u(()=>R(O,s));n.set(t,e),gn(o),r&&Ke(e,bn(m,t))}}else z(i,O),gn(o);return!0},get(t,i,a){if(i===T)return e;if(r&&i===oe)return g;var o=n.get(i),c=i in t;if(o===void 0&&(!c||l(t,i)?.writable)&&(o=u(()=>{var e=R(yn(c?t[i]:O),s);return r&&Ke(e,bn(m,i)),e}),n.set(i,o)),o!==void 0){var d=K(o);return d===O?void 0:d}return Reflect.get(t,i,a)},getOwnPropertyDescriptor(e,t){var r=Reflect.getOwnPropertyDescriptor(e,t);if(r&&`value`in r){var i=n.get(t);i&&(r.value=K(i))}else if(r===void 0){var a=n.get(t),o=a?.v;if(a!==void 0&&o!==O)return{enumerable:!0,configurable:!0,value:o,writable:!0}}return r},has(e,t){if(t===T)return!0;var i=n.get(t),a=i!==void 0&&i.v!==O||Reflect.has(e,t);return(i!==void 0||W!==null&&(!a||l(e,t)?.writable))&&(i===void 0&&(i=u(()=>{var n=R(a?yn(e[t]):O,s);return r&&Ke(n,bn(m,t)),n}),n.set(t,i)),K(i)===O)?!1:a},set(e,t,i,c){var d=n.get(t),f=t in e;if(a&&t===`length`)for(var p=i;p<d.v;p+=1){var h=n.get(p+``);h===void 0?p in e&&(h=u(()=>R(O,s)),n.set(p+``,h),r&&Ke(h,bn(m,p))):z(h,O)}if(d===void 0)(!f||l(e,t)?.writable)&&(d=u(()=>R(void 0,s)),r&&Ke(d,bn(m,t)),z(d,yn(i)),n.set(t,d));else{f=d.v!==O;var g=u(()=>yn(i));z(d,g)}var _=Reflect.getOwnPropertyDescriptor(e,t);if(_?.set&&_.set.call(c,i),!f){if(a&&typeof t==`string`){var v=n.get(`length`),y=Number(t);Number.isInteger(y)&&y>=v.v&&z(v,y+1)}gn(o)}return!0},ownKeys(e){K(o);var t=Reflect.ownKeys(e).filter(e=>{var t=n.get(e);return t===void 0||t.v!==O});for(var[r,i]of n)i.v!==O&&!(r in e)&&t.push(r);return t},setPrototypeOf(){Te()}})}function bn(e,t){return typeof t==`symbol`?`${e}[Symbol(${t.description??``})]`:vn.test(t)?`${e}.${t}`:/^\d+$/.test(t)?`${e}[${t}]`:`${e}['${t}']`}function xn(e){try{if(typeof e==`object`&&e&&T in e)return e[T]}catch{}return e}const Sn=new Set([`copyWithin`,`fill`,`pop`,`push`,`reverse`,`shift`,`sort`,`splice`,`unshift`]);function Cn(e){return new Proxy(e,{get(e,t,n){var r=Reflect.get(e,t,n);return Sn.has(t)?function(...e){dn();var t=r.apply(this,e);return hn(),t}:r}})}function wn(){let e=Array.prototype,t=Array.__svelte_cleanup;t&&t();let{indexOf:n,lastIndexOf:r,includes:i}=e;e.indexOf=function(e,t){let r=n.call(this,e,t);if(r===-1){for(let n=t??0;n<this.length;n+=1)if(xn(this[n])===e){Ie(`array.indexOf(...)`);break}}return r},e.lastIndexOf=function(e,t){let n=r.call(this,e,t??this.length-1);if(n===-1){for(let n=0;n<=(t??this.length-1);n+=1)if(xn(this[n])===e){Ie(`array.lastIndexOf(...)`);break}}return n},e.includes=function(e,t){let n=i.call(this,e,t);if(!n){for(let t=0;t<this.length;t+=1)if(xn(this[t])===e){Ie(`array.includes(...)`);break}}return n},Array.__svelte_cleanup=()=>{e.indexOf=n,e.lastIndexOf=r,e.includes=i}}var Tn,En,Dn,On;function kn(){if(Tn===void 0){Tn=window,En=/Firefox/.test(navigator.userAgent);var e=Element.prototype,t=Node.prototype,n=Text.prototype;Dn=l(t,`firstChild`).get,On=l(t,`nextSibling`).get,m(e)&&(e[ce]=void 0,e[se]=null,e[le]=void 0,e.__e=void 0),m(n)&&(n[ue]=void 0),r&&(e.__svelte_meta=null,wn())}}function An(e=``){return document.createTextNode(e)}function jn(e){return Dn.call(e)}function Mn(e){return On.call(e)}function B(e,t){if(!A)return jn(e);var n=jn(j);if(n===null)n=j.appendChild(An());else if(t&&n.nodeType!==3){var r=An();return n?.before(r),M(r),r}return t&&Ln(n),M(n),n}function Nn(e,t=!1){if(!A){var n=jn(e);return n instanceof Comment&&n.data===``?Mn(n):n}if(t){if(j?.nodeType!==3){var r=An();return j?.before(r),M(r),r}Ln(j)}return j}function V(e,t=1,n=!1){let r=A?j:e;for(var i;t--;)i=r,r=Mn(r);if(!A)return r;if(n){if(r?.nodeType!==3){var a=An();return r===null?i?.after(a):r.before(a),M(a),a}Ln(r)}return M(r),r}function Pn(e){e.textContent=``}function Fn(){return!1}function In(e,t,n){let r=n?{is:n}:void 0;return document.createElementNS(t??`http://www.w3.org/1999/xhtml`,e,r)}function Ln(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&t.nodeType===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}let Rn=!1;function zn(){Rn||(Rn=!0,document.addEventListener(`reset`,e=>{Promise.resolve().then(()=>{if(!e.defaultPrevented)for(let t of e.target.elements)t[E]?.()})},{capture:!0}))}function Bn(e){var t=U,n=W;hr(null),gr(null);try{return e()}finally{hr(t),gr(n)}}function Vn(e){W===null&&(U===null&&be(e),ye()),fr&&ve(e)}function Hn(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}function Un(e,t){var n=W;if(r)for(;n!==null&&n.f&131072;)n=n.parent;n!==null&&n.f&8192&&(e|=x);var i={ctx:P,deps:null,nodes:null,f:e|2560,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null};r&&(i.component_function=$e),I?.register_created_effect(i);var a=i;if(e&4)Ct===null?Ot.ensure().schedule(i):Ct.push(i);else if(t!==null){try{Mr(i)}catch(e){throw rr(i),e}a.deps===null&&a.teardown===null&&a.nodes===null&&a.first===a.last&&!(a.f&524288)&&(a=a.first,e&16&&e&65536&&a!==null&&(a.f|=w))}if(a!==null&&(a.parent=n,n!==null&&Hn(a,n),U!==null&&U.f&2&&!(e&64))){var o=U;(o.effects??=[]).push(a)}return i}function Wn(){return U!==null&&!mr}function Gn(e){let t=Un(8,null);return F(t,v),t.teardown=e,t}function Kn(e){Vn(`$effect`),r&&c(e,`name`,{value:`$effect`});var t=W.f;if(!U&&t&32&&!(t&32768)){var n=P;(n.e??=[]).push(e)}else return qn(e)}function qn(e){return Un(1048580,e)}function Jn(e){Ot.ensure();let t=Un(524352,e);return(e={})=>new Promise(n=>{e.outro?or(t,()=>{rr(t),n(void 0)}):(rr(t),n(void 0))})}function Yn(e){return Un(4,e)}function Xn(e){return Un(4718592,e)}function Zn(e,t=0){return Un(8|t,e)}function H(e,t=[],n=[],r=[]){Ht(r,t,n,t=>{Un(8,()=>e(...t.map(K)))})}function Qn(e,t=0){var n=Un(16|t,e);return r&&(n.dev_stack=Ze),n}function $n(e){return Un(524320,e)}function er(e){var t=e.teardown;if(t!==null){let e=fr,n=U;pr(!0),hr(null);try{t.call(null)}finally{pr(e),hr(n)}}}function tr(e,t=!1){var n=e.first;for(e.first=e.last=null;n!==null;){let e=n.ac;e!==null&&Bn(()=>{e.abort(fe)});var r=n.next;n.f&64?n.parent=null:rr(n,t),n=r}}function nr(e){for(var t=e.first;t!==null;){var n=t.next;t.f&32||rr(t),t=n}}function rr(e,t=!0){var n=!1;(t||e.f&262144)&&e.nodes!==null&&e.nodes.end!==null&&(ir(e.nodes.start,e.nodes.end),n=!0),F(e,C),tr(e,t&&!n),jr(e,0);var i=e.nodes&&e.nodes.t;if(i!==null)for(let e of i)e.stop();er(e),e.f^=C,e.f|=16384;var a=e.parent;a!==null&&a.first!==null&&ar(e),r&&(e.component_function=null),e.next=e.prev=e.teardown=e.ctx=e.deps=e.fn=e.nodes=e.ac=e.b=null}function ir(e,t){for(;e!==null;){var n=e===t?null:Mn(e);e.remove(),e=n}}function ar(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function or(e,t,n=!0){var r=[];sr(e,r,!0);var i=()=>{n&&rr(e),t&&t()},a=r.length;if(a>0){var o=()=>--a||i();for(var s of r)s.out(o)}else i()}function sr(e,t,n){if(!(e.f&8192)){e.f^=x;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&64)){var o=(i.f&65536)!=0||(i.f&32)!=0&&(e.f&16)!=0;sr(i,t,o?n:!1)}i=a}}}function cr(e){lr(e,!0)}function lr(e,t){if(e.f&8192){e.f^=x,e.f&1024||(F(e,y),Ot.ensure().schedule(e));for(var n=e.first;n!==null;){var r=n.next,i=(n.f&65536)!=0||(n.f&32)!=0;lr(n,i?t:!1),n=r}var a=e.nodes&&e.nodes.t;if(a!==null)for(let e of a)(e.is_global||t)&&e.in()}}function ur(e,t){if(e.nodes)for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:Mn(n);t.append(n),n=i}}let dr=!1,fr=!1;function pr(e){fr=e}let U=null,mr=!1;function hr(e){U=e}let W=null;function gr(e){W=e}let _r=null;function vr(e){U!==null&&(_r===null?_r=[e]:_r.push(e))}let G=null,yr=0,br=null;function xr(e){br=e}let Sr=1,Cr=0,wr=Cr;function Tr(e){wr=e}function Er(){return++Sr}function Dr(e){var t=e.f;if(t&2048)return!0;if(t&2&&(e.f&=-65537),t&4096){for(var n=e.deps,r=n.length,i=0;i<r;i++){var a=n[i];if(Dr(a)&&rn(a),a.wv>e.wv)return!0}t&512&&L===null&&F(e,v)}return!1}function Or(e,t,n=!0){var r=e.reactions;if(r!==null&&!(_r!==null&&o.call(_r,e)))for(var i=0;i<r.length;i++){var a=r[i];a.f&2?Or(a,t,!1):t===a&&(n?F(a,y):a.f&1024&&F(a,b),Ft(a))}}function kr(e){var t=G,n=yr,r=br,i=U,a=_r,o=P,s=mr,c=wr,l=e.f;G=null,yr=0,br=null,U=l&96?null:e,_r=null,Xe(e.ctx),mr=!1,wr=++Cr,e.ac!==null&&(Bn(()=>{e.ac.abort(fe)}),e.ac=null);try{e.f|=ne;var u=e.fn,d=u();e.f|=S;var f=e.deps,p=I?.is_fork;if(G!==null){var m;if(p||jr(e,yr),f!==null&&yr>0)for(f.length=yr+G.length,m=0;m<G.length;m++)f[yr+m]=G[m];else e.deps=f=G;if(Wn()&&e.f&512)for(m=yr;m<f.length;m++)(f[m].reactions??=[]).push(e)}else !p&&f!==null&&yr<f.length&&(jr(e,yr),f.length=yr);if(rt()&&br!==null&&!mr&&f!==null&&!(e.f&6146))for(m=0;m<br.length;m++)Or(br[m],e);if(i!==null&&i!==e){if(Cr++,i.deps!==null)for(let e=0;e<n;e+=1)i.deps[e].rv=Cr;if(t!==null)for(let e of t)e.rv=Cr;br!==null&&(r===null?r=br:r.push(...br))}return e.f&8388608&&(e.f^=re),d}catch(e){return lt(e)}finally{e.f^=ne,G=t,yr=n,br=r,U=i,_r=a,Xe(o),mr=s,wr=c}}function Ar(e,t){let n=t.reactions;if(n!==null){var r=a.call(n,e);if(r!==-1){var i=n.length-1;i===0?n=t.reactions=null:(n[r]=n[i],n.pop())}}if(n===null&&t.f&2&&(G===null||!o.call(G,t))){var s=t;s.f&512&&(s.f^=512,s.f&=-65537),s.v!==O&&pt(s),an(s),jr(s,0)}}function jr(e,t){var n=e.deps;if(n!==null)for(var r=t;r<n.length;r++)Ar(e,n[r])}function Mr(e){var t=e.f;if(!(t&16384)){F(e,v);var n=W,i=dr;if(W=e,dr=!0,r){var a=$e;et(e.component_function);var o=Ze;Qe(e.dev_stack??Ze)}try{t&16777232?nr(e):tr(e),er(e);var s=kr(e);e.teardown=typeof s==`function`?s:null,e.wv=Sr}finally{dr=i,W=n,r&&(et(a),Qe(o))}}}async function Nr(){await Promise.resolve(),kt()}function K(e){var t=(e.f&2)!=0;if(U!==null&&!mr&&!(W!==null&&W.f&16384)&&(_r===null||!o.call(_r,e))){var n=U.deps;if(U.f&2097152)e.rv<Cr&&(e.rv=Cr,G===null&&n!==null&&n[yr]===e?yr++:G===null?G=[e]:G.push(e));else{U.deps??=[],o.call(U.deps,e)||U.deps.push(e);var i=e.reactions;i===null?e.reactions=[U]:o.call(i,U)||i.push(U)}}if(r){if(!mr&&Kt&&!Kt.warned&&!(Kt.effect.f&2097152)&&!Kt.effect_deps.has(e)){Kt.warned=!0,je(e.label);var a=Je(`traced at`);a&&console.warn(a)}Jt.delete(e)}if(fr&&cn.has(e))return cn.get(e);if(t){var s=e;if(fr){var c=s.v;return(!(s.f&1024)&&s.reactions!==null||Fr(s))&&(c=nn(s)),cn.set(s,c),c}var l=(s.f&512)==0&&!mr&&U!==null&&(dr||(U.f&512)!=0),u=(s.f&S)==0;Dr(s)&&(l&&(s.f|=512),rn(s)),l&&!u&&(on(s),Pr(s))}if(L?.has(e))return L.get(e);if(e.f&8388608)throw e.v;return e.v}function Pr(e){if(e.f|=512,e.deps!==null)for(let t of e.deps)(t.reactions??=[]).push(e),t.f&2&&!(t.f&512)&&(on(t),Pr(t))}function Fr(e){if(e.v===O)return!0;if(e.deps===null)return!1;for(let t of e.deps)if(cn.has(t)||t.f&2&&Fr(t))return!0;return!1}function Ir(e){var t=mr;try{return mr=!0,e()}finally{mr=t}}[...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`)];const Lr=[`touchstart`,`touchmove`];function Rr(e){return Lr.includes(e)}var zr=new Map;function Br(e,t){var n=zr.get(e);n||(n=new Set,zr.set(e,n)),n.add(t)}const Vr=Symbol(`events`),Hr=new Set,Ur=new Set;function Wr(e,t,n,r={}){function i(e){if(r.capture||Jr.call(t,e),!e.cancelBubble)return Bn(()=>n?.call(this,e))}return e.startsWith(`pointer`)||e.startsWith(`touch`)||e===`wheel`?ot(()=>{t.addEventListener(e,i,r)}):t.addEventListener(e,i,r),i}function Gr(e,t,n,r,i){var a={capture:r,passive:i},o=Wr(e,t,n,a);(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&Gn(()=>{t.removeEventListener(e,o,a)})}function q(e,t,n){(t[Vr]??={})[e]=n}function Kr(e){for(var t=0;t<e.length;t++)Hr.add(e[t]);for(var n of Ur)n(e)}let qr=null;function Jr(e){var t=this,n=t.ownerDocument,r=e.type,i=e.composedPath?.()||[],a=i[0]||e.target;qr=e;var o=0,s=qr===e&&e[Vr];if(s){var l=i.indexOf(s);if(l!==-1&&(t===document||t===window)){e[Vr]=t;return}var u=i.indexOf(t);if(u===-1)return;l<=u&&(o=l)}if(a=i[o]||e.target,a!==t){c(e,`currentTarget`,{configurable:!0,get(){return a||n}});var d=U,f=W;hr(null),gr(null);try{for(var p,m=[];a!==null;){var h=a.assignedSlot||a.parentNode||a.host||null;try{var g=a[Vr]?.[r];g!=null&&(!a.disabled||e.target===a)&&g.call(a,e)}catch(e){p?m.push(e):p=e}if(e.cancelBubble||h===t||h===null)break;a=h}if(p){for(let e of m)queueMicrotask(()=>{throw e});throw p}}finally{e[Vr]=t,delete e.currentTarget,hr(d),gr(f)}}}const Yr=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function Xr(e){return Yr?.createHTML(e)??e}function Zr(e){var t=In(`template`);return t.innerHTML=Xr(e.replaceAll(`<!>`,`<!---->`)),t.content}function Qr(e,t){var n=W;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function J(e,t){var n=(t&1)!=0,r=(t&2)!=0,i,a=!e.startsWith(`<!>`);return()=>{if(A)return Qr(j,null),j;i===void 0&&(i=Zr(a?e:`<!>`+e),n||(i=jn(i)));var t=r||En?document.importNode(i,!0):i.cloneNode(!0);if(n){var o=jn(t),s=t.lastChild;Qr(o,s)}else Qr(t,t);return t}}function $r(e=``){if(!A){var t=An(e+``);return Qr(t,t),t}var n=j;return n.nodeType===3?Ln(n):(n.before(n=An()),M(n)),Qr(n,n),n}function Y(e,t){if(A){var n=W;(!(n.f&32768)||n.nodes.end===null)&&(n.nodes.end=j),ze();return}e!==null&&e.before(t)}function X(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[ue]??=e.nodeValue)&&(e[ue]=n,e.nodeValue=`${n}`)}function ei(e,t){return ni(e,t)}const ti=new Map;function ni(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:c}){kn();var l=void 0,u=Jn(()=>{var o=n??t.appendChild(An());Bt(o,{pending:()=>{}},t=>{tt({});var n=P;if(a&&(n.c=a),i&&(r.$$events=i),A&&Qr(t,null),l=e(t,r)||{},A&&(W.nodes.end=j,j===null||j.nodeType!==8||j.data!==`]`))throw Fe(),Oe;nt()},c);var u=new Set,d=e=>{for(var n=0;n<e.length;n++){var r=e[n];if(!u.has(r)){u.add(r);var i=Rr(r);for(let e of[t,document]){var a=ti.get(e);a===void 0&&(a=new Map,ti.set(e,a));var o=a.get(r);o===void 0?(e.addEventListener(r,Jr,{passive:i}),a.set(r,1)):a.set(r,o+1)}}}};return d(s(Hr)),Ur.add(d),()=>{for(var e of u)for(let n of[t,document]){var r=ti.get(n),i=r.get(e);--i==0?(n.removeEventListener(e,Jr),r.delete(e),r.size===0&&ti.delete(n)):r.set(e,i)}Ur.delete(d),o!==n&&o.parentNode?.removeChild(o)}});return ri.set(l,u),l}let ri=new WeakMap;var ii=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;constructor(e,t=!0){this.anchor=e,this.#i=t}#a=e=>{if(this.#e.has(e)){var t=this.#e.get(e),n=this.#t.get(t);if(n)cr(n),this.#r.delete(t);else{var i=this.#n.get(t);i&&(this.#t.set(t,i.effect),this.#n.delete(t),r&&(i.fragment.lastChild[de]=this.anchor),i.fragment.lastChild.remove(),this.anchor.before(i.fragment),n=i.effect)}for(let[t,n]of this.#e){if(this.#e.delete(t),t===e)break;let r=this.#n.get(n);r&&(rr(r.effect),this.#n.delete(n))}for(let[e,r]of this.#t){if(e===t||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var t=document.createDocumentFragment();ur(r,t),t.append(An()),this.#n.set(e,{effect:r,fragment:t})}else rr(r);this.#r.delete(e),this.#t.delete(e)};this.#i||!n?(this.#r.add(e),or(r,i,!1)):i()}}};#o=e=>{this.#e.delete(e);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(rr(n.effect),this.#n.delete(e))};ensure(e,t){var n=I,r=Fn();if(t&&!this.#t.has(e)&&!this.#n.has(e))if(r){var i=document.createDocumentFragment(),a=An();i.append(a),this.#n.set(e,{effect:$n(()=>t(a)),fragment:i})}else this.#t.set(e,$n(()=>t(this.anchor)));if(this.#e.set(n,e),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);n.oncommit(this.#a),n.ondiscard(this.#o)}else A&&(this.anchor=j),this.#a(n)}};function Z(e,t,n=!1){var r;A&&(r=j,ze());var i=new ii(e),a=n?w:0;function o(e,t){if(A){var n=He(r);if(e!==parseInt(n.substring(1))){var a=Ve();M(a),i.anchor=a,Re(!1),i.ensure(e,t),Re(!0);return}}i.ensure(e,t)}Qn(()=>{var e=!1;t((t,n=0)=>{e=!0,o(n,t)}),e||o(-1,null)},a)}function ai(e,t){return t}function oi(e,t,n){for(var r=[],i=t.length,a,o=t.length,c=0;c<i;c++){let n=t[c];or(n,()=>{if(a){if(a.pending.delete(n),a.done.add(n),a.pending.size===0){var t=e.outrogroups;si(e,s(a.done)),t.delete(a),t.size===0&&(e.outrogroups=null)}}else --o},!1)}if(o===0){var l=r.length===0&&n!==null;if(l){var u=n,d=u.parentNode;Pn(d),d.append(u),e.items.clear()}si(e,t,!l)}else a={pending:new Set(t),done:new Set},(e.outrogroups??=new Set).add(a)}function si(e,t,n=!0){var r;if(e.pending.size>0){r=new Set;for(let t of e.pending.values())for(let n of t)r.add(e.items.get(n).e)}for(var i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=ee,ur(a,document.createDocumentFragment())):rr(t[i],n)}}var ci;function li(e,t,n,a,o,c=null){var l=e,u=new Map;if(t&4){var d=e;l=A?M(jn(d)):d.appendChild(An())}A&&ze();var f=null,p=$t(()=>{var e=n();return i(e)?e:e==null?[]:s(e)});r&&Ke(p,`{#each ...}`);var m,h=new Map,g=!0;function _(e){y.effect.f&16384||(y.pending.delete(e),y.fallback=f,di(y,m,l,t,a),f!==null&&(m.length===0?f.f&33554432?(f.f^=ee,pi(f,null,l)):cr(f):or(f,()=>{f=null})))}function v(e){y.pending.delete(e)}var y={effect:Qn(()=>{m=K(p);var e=m.length;let i=!1;A&&He(l)===`[!`!=(e===0)&&(l=Ve(),M(l),Re(!1),i=!0);for(var s=new Set,d=I,y=Fn(),b=0;b<e;b+=1){A&&j.nodeType===8&&j.data===`]`&&(l=j,i=!0,Re(!1));var x=m[b],S=a(x,b);if(r){var C=a(x,b);S!==C&&_e(String(b),String(S),String(C))}var w=g?null:u.get(S);w?(w.v&&mn(w.v,x),w.i&&mn(w.i,b),y&&d.unskip_effect(w.e)):(w=fi(u,g?l:ci??=An(),x,S,b,o,t,n),g||(w.e.f|=ee),u.set(S,w)),s.add(S)}if(e===0&&c&&!f&&(g?f=$n(()=>c(l)):(f=$n(()=>c(ci??=An())),f.f|=ee)),e>s.size&&(r?hi(m,a):ge(``,``,``)),A&&e>0&&M(Ve()),!g)if(h.set(d,s),y){for(let[e,t]of u)s.has(e)||d.skip_effect(t.e);d.oncommit(_),d.ondiscard(v)}else _(d);i&&Re(!0),K(p)}),flags:t,items:u,pending:h,outrogroups:null,fallback:f};g=!1,A&&(l=j)}function ui(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function di(e,t,n,r,i){var a=(r&8)!=0,o=t.length,c=e.items,l=ui(e.effect.first),u,d=null,f,p=[],m=[],h,g,_,v;if(a)for(v=0;v<o;v+=1)h=t[v],g=i(h,v),_=c.get(g).e,_.f&33554432||(_.nodes?.a?.measure(),(f??=new Set).add(_));for(v=0;v<o;v+=1){if(h=t[v],g=i(h,v),_=c.get(g).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(_),t.done.delete(_);if(_.f&8192&&(cr(_),a&&(_.nodes?.a?.unfix(),(f??=new Set).delete(_))),_.f&33554432)if(_.f^=ee,_===l)pi(_,null,n);else{var y=d?d.next:l;_===e.effect.last&&(e.effect.last=_.prev),_.prev&&(_.prev.next=_.next),_.next&&(_.next.prev=_.prev),mi(e,d,_),mi(e,_,y),pi(_,y,n),d=_,p=[],m=[],l=ui(d.next);continue}if(_!==l){if(u!==void 0&&u.has(_)){if(p.length<m.length){var b=m[0],x;d=b.prev;var S=p[0],C=p[p.length-1];for(x=0;x<p.length;x+=1)pi(p[x],b,n);for(x=0;x<m.length;x+=1)u.delete(m[x]);mi(e,S.prev,C.next),mi(e,d,S),mi(e,C,b),l=b,d=C,--v,p=[],m=[]}else u.delete(_),pi(_,l,n),mi(e,_.prev,_.next),mi(e,_,d===null?e.effect.first:d.next),mi(e,d,_),d=_;continue}for(p=[],m=[];l!==null&&l!==_;)(u??=new Set).add(l),m.push(l),l=ui(l.next);if(l===null)continue}_.f&33554432||p.push(_),d=_,l=ui(_.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(si(e,s(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||u!==void 0){var w=[];if(u!==void 0)for(_ of u)_.f&8192||w.push(_);for(;l!==null;)!(l.f&8192)&&l!==e.fallback&&w.push(l),l=ui(l.next);var te=w.length;if(te>0){var ne=r&4&&o===0?n:null;if(a){for(v=0;v<te;v+=1)w[v].nodes?.a?.measure();for(v=0;v<te;v+=1)w[v].nodes?.a?.fix()}oi(e,w,ne)}}a&&ot(()=>{if(f!==void 0)for(_ of f)_.nodes?.a?.apply()})}function fi(e,t,n,i,a,o,s,c){var l=s&1?s&16?fn(n):pn(n,!1,!1):null,u=s&2?fn(a):null;return r&&l&&(l.trace=()=>{c()[u?.v??a]}),{v:l,i:u,e:$n(()=>(o(t,l??n,u??a,c),()=>{e.delete(i)}))}}function pi(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&33554432)?t.nodes.start:n;r!==null;){var o=Mn(r);if(a.before(r),r===i)return;r=o}}function mi(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function hi(e,t){let n=new Map,r=e.length;for(let i=0;i<r;i++){let r=t(e[i],i);if(n.has(r)){let e=String(n.get(r)),t=String(i),a=String(r);a.startsWith(`[object `)&&(a=null),ge(e,t,a)}n.set(r,i)}}function gi(e,t){Yn(()=>{var n=e.getRootNode(),i=n.host?n:n.head??n.ownerDocument.head;if(!i.querySelector(`#`+t.hash)){let e=In(`style`);e.id=t.hash,e.textContent=t.code,i.appendChild(e),r&&Br(t.hash,e)}})}function _i(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`)if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=_i(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n);return r}function vi(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=_i(e))&&(r&&(r+=` `),r+=t);return r}function yi(e){return typeof e==`object`?vi(e):e??``}const bi=[...` 	
\r\f\xA0\v﻿`];function xi(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n){for(var i of Object.keys(n))if(n[i])r=r?r+` `+i:i;else if(r.length)for(var a=i.length,o=0;(o=r.indexOf(i,o))>=0;){var s=o+a;(o===0||bi.includes(r[o-1]))&&(s===r.length||bi.includes(r[s]))?r=(o===0?``:r.substring(0,o))+r.substring(s+1):o=s}}return r===``?null:r}function Si(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function Ci(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function wi(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).replaceAll(/\s*\/\*.*?\*\/\s*/g,``).trim();var a=!1,o=0,s=!1,c=[];r&&c.push(...Object.keys(r).map(Ci)),i&&c.push(...Object.keys(i).map(Ci));var l=0,u=-1;let t=e.length;for(var d=0;d<t;d++){var f=e[d];if(s?f===`/`&&e[d-1]===`*`&&(s=!1):a?a===f&&(a=!1):f===`/`&&e[d+1]===`*`?s=!0:f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`&&o--,!s&&a===!1&&o===0){if(f===`:`&&u===-1)u=d;else if(f===`;`||d===t-1){if(u!==-1){var p=Ci(e.substring(l,u).trim());if(!c.includes(p)){f!==`;`&&d++;var m=e.substring(l,d).trim();n+=` `+m+`;`}}l=d+1,u=-1}}}}return r&&(n+=Si(r)),i&&(n+=Si(i,!0)),n=n.trim(),n===``?null:n}return e==null?null:String(e)}function Ti(e,t,n,r,i,a){var o=e[ce];if(A||o!==n||o===void 0){var s=xi(n,r,a);(!A||s!==e.getAttribute(`class`))&&(s==null?e.removeAttribute(`class`):t?e.className=s:e.setAttribute(`class`,s)),e[ce]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&e.classList.toggle(c,l)}return a}function Ei(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?e.style.removeProperty(i):e.style.setProperty(i,a,r))}}function Di(e,t,n,r){var i=e[le];if(A||i!==t){var a=wi(t,r);(!A||a!==e.getAttribute(`style`))&&(a==null?e.removeAttribute(`style`):e.style.cssText=a),e[le]=t}else r&&(Array.isArray(r)?(Ei(e,n?.[0],r[0]),Ei(e,n?.[1],r[1],`important`)):Ei(e,n,r));return r}const Oi=Symbol(`is custom element`),ki=Symbol(`is html`),Ai=pe?`link`:`LINK`,ji=pe?`progress`:`PROGRESS`;function Mi(e){if(A){var t=!1,n=()=>{if(!t){if(t=!0,e.hasAttribute(`value`)){var n=e.value;Q(e,`value`,null),e.value=n}if(e.hasAttribute(`checked`)){var r=e.checked;Q(e,`checked`,null),e.checked=r}}};e[E]=n,ot(n),zn()}}function Ni(e,t){var n=Pi(e);n.value===(n.value=t??void 0)||e.value===t&&(t!==0||e.nodeName!==ji)||(e.value=t??``)}function Q(e,t,n,r){var i=Pi(e);if(A&&(i[t]=e.getAttribute(t),t===`src`||t===`srcset`||t===`href`&&e.nodeName===Ai)){r||Li(e,t,n??``);return}i[t]!==(i[t]=n)&&(t===`loading`&&(e[ae]=n),n==null?e.removeAttribute(t):typeof n!=`string`&&Ii(e).includes(t)?e[t]=n:e.setAttribute(t,n))}function Pi(e){return e[se]??={[Oi]:e.nodeName.includes(`-`),[ki]:e.namespaceURI===`http://www.w3.org/1999/xhtml`}}var Fi=new Map;function Ii(e){var t=e.getAttribute(`is`)||e.nodeName,n=Fi.get(t);if(n)return n;Fi.set(t,n=[]);for(var r,i=e,a=Element.prototype;a!==i;){for(var o in r=u(i),r)r[o].set&&o!==`innerHTML`&&o!==`textContent`&&o!==`innerText`&&n.push(o);i=p(i)}return n}function Li(e,t,n){r&&(t===`srcset`&&Bi(e,n)||Ri(e.getAttribute(t)??``,n)||Pe(t,e.outerHTML.replace(e.innerHTML,e.innerHTML&&`...`),String(n)))}function Ri(e,t){return e===t?!0:new URL(e,document.baseURI).href===new URL(t,document.baseURI).href}function zi(e){return e.split(`,`).map(e=>e.trim().split(` `).filter(Boolean))}function Bi(e,t){var n=zi(e.srcset),r=zi(t);return r.length===n.length&&r.every(([e,t],r)=>t===n[r][1]&&(Ri(n[r][0],e)||Ri(e,n[r][0])))}function Vi(e,t){return e===t||e?.[T]===t}function Hi(e={},t,n,r){var i=P.r,a=W;return Yn(()=>{var o,s;return Zn(()=>{o=s,s=r?.()||[],Ir(()=>{Vi(n(...s),e)||(t(e,...s),o&&Vi(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&Vi(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}function Ui(e,t,n,i){var a=!0,o=(n&8)!=0,s=(n&16)!=0,c=i,u=!0,d=void 0,f=()=>s&&a?(d??=Yt(i),K(d)):(u&&(u=!1,c=s?Ir(i):i),c);let p;if(o){var m=T in e||ie in e;p=l(e,t)?.set??(m&&t in e?n=>e[t]=n:void 0)}var h,g=!1;o?[h,g]=_t(()=>e[t]):h=e[t],h===void 0&&i!==void 0&&(h=f(),p&&(a&&Se(t),p(h)));var _=a?()=>{var n=e[t];return n===void 0?f():(u=!0,n)}:()=>{var n=e[t];return n!==void 0&&(c=void 0),n===void 0?c:n};if(a&&!(n&4))return _;if(p){var v=e.$$legacy;return(function(e,t){return arguments.length>0?((!a||!t||v||g)&&p(t?_():e),e):_()})}var y=!1,b=(n&1?Yt:$t)(()=>(y=!1,_()));r&&(b.label=t),o&&K(b);var x=W;return(function(e,t){if(arguments.length>0){let n=t?K(b):a&&o?yn(e):e;return z(b,n),y=!0,c!==void 0&&(c=n),e}return fr&&y||x.f&16384?b.v:K(b)})}if(r){function e(e){if(!(e in globalThis)){let t;Object.defineProperty(globalThis,e,{configurable:!0,get:()=>{if(t!==void 0)return t;Ce(e)},set:e=>{t=e}})}}e(`$state`),e(`$effect`),e(`$derived`),e(`$inspect`),e(`$props`),e(`$bindable`)}function Wi(e){P===null&&me(`onMount`),Kn(()=>{let t=Ir(e);if(typeof t==`function`)return t})}typeof window<`u`&&((window.__svelte??={}).v??=new Set).add(`5`);var Gi=`data:image/webp;base64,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`,Ki=J(`<span> </span>`),qi=J(`<pre></pre>`);function Ji(e,t){tt(t,!0);let n=(e,t)=>{let n=[],r=e=>{let t=n.at(-1);t&&t.className===e.className?t.text+=e.text:e.text&&n.push(e)},i=0;for(let n of t)n.start>i&&r({text:e.slice(i,n.start)}),r({className:n.name,text:e.slice(n.start,n.end)}),i=n.end;return i<e.length&&r({text:e.slice(i)}),n},r=R(void 0),i=Qt(()=>n(t.text,t.ranges));Kn(()=>{t.text,K(r),Nr().then(()=>{K(r)&&(K(r).scrollTop=K(r).scrollHeight)})});var a=qi();li(a,21,()=>K(i),ai,(e,t)=>{var n=Ki(),r=B(n,!0);N(n),H(()=>{Ti(n,1,yi(K(t).className)),X(r,K(t).text)}),Y(e,n)}),N(a),Hi(a,e=>z(r,e),()=>K(r)),H(()=>Q(a,`data-terminal-id`,t.id)),Y(e,a),nt()}const Yi={30:`black`,31:`red`,32:`green`,33:`yellow`,34:`blue`,35:`magenta`,36:`cyan`,37:`white`,90:`bright-black`,91:`bright-red`,92:`bright-green`,93:`bright-yellow`,94:`bright-blue`,95:`bright-magenta`,96:`bright-cyan`,97:`bright-white`},Xi=e=>{let t=e.key.toLowerCase(),n=e.view?.getSelection(),r=n?!n.isCollapsed:!1;if(!(e.ctrlKey&&t===`v`)&&!(e.ctrlKey&&t===`c`&&r)){if(e.ctrlKey&&e.key.length===1){let t=e.key.toUpperCase().charCodeAt(0)-64;if(t>=1&&t<=26)return String.fromCharCode(t)}if(e.key===`Enter`)return`\r`;if(e.key===`Backspace`)return``;if(e.key===`Tab`)return`	`;if(e.key===`Escape`)return`\x1B`;if(e.key===`ArrowUp`)return`\x1B[A`;if(e.key===`ArrowDown`)return`\x1B[B`;if(e.key===`ArrowRight`)return`\x1B[C`;if(e.key===`ArrowLeft`)return`\x1B[D`;if(e.key===`Home`)return`\x1B[H`;if(e.key===`End`)return`\x1B[F`;if(e.key===`Delete`)return`\x1B[3~`;if(e.key===`PageUp`)return`\x1B[5~`;if(e.key===`PageDown`)return`\x1B[6~`;if(e.key.length===1&&!e.metaKey&&!e.altKey)return e.key}},Zi=e=>{let t=e.lines.map(e=>e.text).join(``).replace(/\x1b(?!\[)/g,``),n=[],r=[[]],i=0,a=0,o=``,s=!1,c=()=>(r[i]??=[],r[i]),l=e=>{let t=c();for(;t.length<a;)t.push({text:` `,foreground:``,bold:!1});t[a]={text:e,foreground:o,bold:s},a+=1},u=e=>{let t=c();if(e===2)r[i]=[],a=0;else if(e===1)for(let e=0;e<=a;e+=1)t[e]={text:` `,foreground:``,bold:!1};else t.length=a},d=e=>{let t=e?e.split(`;`).map(Number):[0];for(let e of t)e===0?(o=``,s=!1):e===1?s=!0:e===22?s=!1:e===39?o=``:Yi[e]&&(o=Yi[e])};for(let e=0;e<t.length;e+=1){let n=t[e];if(n===`\x1B`&&t[e+1]===`[`){let n=t.slice(e).match(/^\x1b\[([0-9;?]*)([A-Za-z~])/);if(!n)continue;e+=n[0].length-1;let r=n[1],o=n[2],s=Number(r.split(`;`)[0])||0;o===`m`?d(r):o===`K`?u(s):o===`G`?a=Math.max(0,s-1):o===`C`?a+=s||1:o===`D`?a=Math.max(0,a-(s||1)):o===`A`?(i=Math.max(0,i-(s||1)),a=Math.min(a,c().length)):o===`B`&&(i+=s||1,a=Math.min(a,c().length));continue}if(n===`\r`)a=0;else if(n===`
`)i+=1,a=0,c();else if(n===`\b`||n===``)a=Math.max(0,a-1);else if(n===`	`){let e=a+(8-a%8);for(;a<e;)l(` `)}else n>=` `&&l(n)}let f=``;return r.forEach((e,t)=>{t>0&&(f+=`
`),e.forEach(e=>{let t=f.length;f+=e.text,e.foreground&&n.push({name:`cod-ansi-${e.bold&&!e.foreground.startsWith(`bright-`)?`bright-${e.foreground}`:e.foreground}`,start:t,end:f.length})})}),{text:f,ranges:n}};var Qi=J(`<button class="tab-close m3-layer" type="button">×</button>`),$i=J(`<div><button type="button"><div class="terminal-tab-background m3-layer"><span> </span></div></button> <!></div>`),ea=J(`<p class="empty">No tasks have started yet</p>`),ta=J(`<img aria-label="running" class="task-loader" alt="running"/>`),na=J(`<article><button class="task-summary m3-layer" type="button"><span class="task-chevron" aria-hidden="true"> </span> <span class="task-label"><span class="task-title"> </span> <!></span></button> <!></article>`),ra=J(`<div class="task-list"><!> <!></div>`),ia=J(`<div class="empty terminal-empty"><button class="m3-layer" type="button">+ shell</button></div>`),aa=J(`<dialog aria-label="Terminal" class="terminal-app" data-terminal-app="" closedby="any" tabindex="-1"><header class="terminal-header"><nav aria-label="Terminal tabs" class="terminal-tabs"><button type="button"><div class="terminal-tab-background m3-layer"><span>Tasks</span></div></button> <!></nav> <button aria-label="New shell" class="new-terminal" type="button"><div class="new-terminal-background m3-layer"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 13v3q0 .425.288.713T12 17t.713-.288T13 16v-3h3q.425 0 .713-.288T17 12t-.288-.712T16 11h-3V8q0-.425-.288-.712T12 7t-.712.288T11 8v3H8q-.425 0-.712.288T7 12t.288.713T8 13zm-6 8q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm0-2h14V5H5zM5 5v14z"></path></svg></div></button></header> <!></dialog>`);function oa(e,t){tt(t,!0);let n=R(void 0),r=!1,i=()=>t.terminals.filter(e=>e.kind===`task`),a=()=>t.terminals.filter(e=>e.kind===`terminal`),o=()=>a().find(e=>e.id===t.activeTab),s=e=>Zi(e),c=e=>{let n=o();if(!n||n.kind!==`terminal`)return;let r=Xi(e);r&&(e.preventDefault(),t.onInput(n.id,r))},l=e=>{let n=o();if(!n||n.kind!==`terminal`)return;let r=e.clipboardData?.getData(`text`);r&&(e.preventDefault(),t.onInput(n.id,r))};Kn(()=>{K(n)&&(t.open&&!K(n).open?(K(n).showModal(),K(n).focus({preventScroll:!0})):!t.open&&K(n).open&&(r=!0,K(n).close()))});var u=aa(),d=B(u),f=B(d),p=B(f);let m;li(V(p,2),17,a,e=>e.id,(e,n)=>{var r=$i();let i;var a=B(r);let o;var s=B(a),c=B(s),l=B(c,!0);N(c),N(s),N(a);var u=V(a,2),d=e=>{var r=Qi();H(()=>Q(r,`aria-label`,`Close ${K(n).title}`)),q(`click`,r,()=>t.onTabClose(K(n).id)),Y(e,r)};Z(u,e=>{K(n).id!==t.stickyTab&&t.onTabClose&&e(d)}),N(r),H(()=>{i=Ti(r,1,`terminal-tab-cell`,null,i,{active:t.activeTab===K(n).id}),Q(a,`aria-current`,t.activeTab===K(n).id?`page`:void 0),o=Ti(a,1,`terminal-tab`,null,o,{active:t.activeTab===K(n).id}),X(l,K(n).title)}),q(`click`,a,()=>t.onSelectTab(K(n).id)),Y(e,r)}),N(f);var h=V(f,2);N(d);var g=V(d,2),_=e=>{var n=ra(),r=B(n),a=e=>{Y(e,ea())},o=Qt(()=>i().length===0);Z(r,e=>{K(o)&&e(a)}),li(V(r,2),17,i,e=>e.id,(e,n)=>{var r=na();let i;var a=B(r),o=B(a),c=B(o);N(o);var l=V(o,2),u=B(l),d=B(u,!0);N(u);var f=V(u,2),p=e=>{var t=ta();H(()=>Q(t,`src`,Gi)),Y(e,t)};Z(f,e=>{K(n).running&&e(p)}),N(l),N(a);var m=V(a,2),h=e=>{let t=Qt(()=>s(K(n)));Ji(e,{get id(){return K(n).id},get text(){return K(t).text},get ranges(){return K(t).ranges}})};Z(m,e=>{K(n).collapsed||e(h)}),N(r),H(()=>{i=Ti(r,1,`task-entry`,null,i,{error:K(n).failed,finished:!K(n).running}),Q(a,`aria-expanded`,!K(n).collapsed),X(c,`[${K(n).collapsed?`+`:`-`}]`),X(d,K(n).title)}),q(`click`,a,()=>t.onToggleTask(K(n).id)),Y(e,r)}),N(n),Y(e,n)},v=e=>{let n=Qt(()=>s(o()));Ji(e,{get id(){return t.activeTab},get text(){return K(n).text},get ranges(){return K(n).ranges}})},y=Qt(()=>o()),b=e=>{var n=ia(),r=B(n);N(n),q(`click`,r,function(...e){t.onNewTerminal?.apply(this,e)}),Y(e,n)};Z(g,e=>{t.activeTab===`tasks`?e(_):K(y)?e(v,1):e(b,-1)}),N(u),Hi(u,e=>z(n,e),()=>K(n)),H(()=>{Q(p,`aria-current`,t.activeTab===`tasks`?`page`:void 0),m=Ti(p,1,`terminal-tab`,null,m,{active:t.activeTab===`tasks`})}),Gr(`close`,u,()=>{if(r){r=!1;return}t.onClose()}),q(`keydown`,u,c),Gr(`paste`,u,l),q(`click`,p,()=>t.onSelectTab(`tasks`)),q(`click`,h,function(...e){t.onNewTerminal?.apply(this,e)}),Y(e,u),nt()}Kr([`keydown`,`click`]);const sa=[{id:`bun`,title:`Bun`,desc:`The Bun JavaScript runtime: bun repl, bun run file.ts — installed into ~/.local/bin on first use (~50 MB)`,glyph:`🥟`,colors:[`#4a3b2a`,`#14100c`],needsNet:!0,installed:``,tools:[`bun`,`bunx`],commands:[`echo 'The first run installs Bun into ~/.local/bin. Try: Bun.version, process.arch, await fetch("https://example.com").then(r => r.status)'`,`bun --version`,`bun repl`]}],ca=e=>`'${e.replace(/'/g,`'\\''`)}'`;function la(e){let t=e.split(`$SUDO `);return t.map(e=>e||t.length===1?ca(e):``).join('"${SUDO:+sudo }"')}function ua(e,t=e){return`printf '\\033[90m$ %s\\033[0m\\n' ${la(e)}\n${t}\n`}function da(e){let t=[`#!/bin/sh`,`# What the ${e.title} app needs on this machine, written by Cod's app`,`# system: the installer runs this, and so does run.sh (a no-op once the`,`# app is installed).`,`set -e`,`if [ "$(id -u)" != 0 ] && command -v sudo >/dev/null 2>&1; then SUDO=sudo; else SUDO=; fi`];return e.community&&t.push(ua(`$SUDO /etc/kw-apk-enable   # community`,`$SUDO /etc/kw-apk-enable`)),e.packages?.length&&t.push(ua(`$SUDO apk add ${e.packages.join(` `)}`,`$SUDO apk add ${e.packages.map(ca).join(` `)}`)),e.install&&t.push(e.install,``),`${t.join(`
`)}\n`}function fa(e){let t=[`#!/bin/sh`,`# The ${e.title} app, written by Cod's app system. Edit it, or delete`,`# ~/.apps/<id> and let Cod write it again at the next boot. WRAP_SH runs`,"# it from the app's dir; `apps run` does the same.",`set -e`,`./install.sh`];for(let n of e.commands)t.push(ua(n));return`${t.join(`
`)}\n`}function pa(e){return`${e.id}\t${e.title}\t${e.desc.replace(/[\t\n]/g,` `)}`}function ma(){return`#!/bin/sh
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
`}function ha(){return`#!/bin/sh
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
${sa.flatMap(e=>e.tools?.length?[`  ${e.tools.join(`, `).padEnd(14)}${e.title} — ${e.desc}`]:[]).join(`
`)}

Display
  paint-test             draw a picture to /dev/fb0 (the Display window shows it)

Machine
  poweroff               shut the machine down (Cod's tab offers Power on)

A command that is not installed installs itself from Alpine's repositories
when the machine has network (apk); "apk search WORD" finds packages.

(This is cod-help: busybox sh's help is a builtin, so "help" prints its own
list.)
EOF
`}function ga(){return`#!/bin/sh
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
`}async function _a(e,t,n,r=`644`){let i=``;for(let a=0;a<2;a++){let a=await e.exec(`/bin/sh`,[`-c`,`set -e
cd ~
case "$1" in */*) d=\${1%/*};; *) d=.;; esac
mkdir -p "$d"
cat > "$1.part"
chmod "$2" "$1.part"
mv -f "$1.part" "$1"`,`sh`,t,r],{input:n,timeout:2e4});if(a.exitCode===0)return;i=(a.stderr||a.stdout).trim()||`exit ${a.exitCode}`}throw Error(`writing ~/${t} failed: ${i}`)}function va(e){return{manifest:{content:`${pa(e)}\n`},".test":{content:e.installed?`${e.installed}\n`:``},"install.sh":{content:da(e),mode:493},"run.sh":{content:fa(e),mode:493},...e.files??{}}}async function ya(e,t){let n=await e.exec(`/bin/sh`,[`-c`,`mkdir -p ~/.local/bin "$HOME/.apps" && echo ok`],{timeout:15e3});if(n.exitCode!==0)throw Error(`making the app dirs failed: ${(n.stderr||n.stdout).trim()||`exit ${n.exitCode}`}`);for(let t of sa)for(let[n,r]of Object.entries(va(t)))await _a(e,`.apps/${t.id}/${n}`,r.content,(r.mode??420).toString(8));await _a(e,`.local/bin/cod-help`,ha(),`755`),await _a(e,`.local/bin/apps`,ga(),`755`),await _a(e,`.local/bin/paint-test`,ma(),`755`),t?.(`App catalog written: ${sa.map(e=>e.id).join(`, `)} (~/.apps), cod-help, apps and paint-test (~/.local/bin)`)}async function ba(e){let t=[`cd ~ || exit 1`];for(let e of sa){if(!e.installed){t.push(`echo '${e.id} ok'`);continue}t.push(`( cd "$HOME/.apps/${e.id}" && eval ${ca(e.installed)} ) >/dev/null 2>&1 && echo '${e.id} ok' || echo '${e.id} no'`)}let n=await e.exec(`/bin/sh`,[`-c`,t.join(`
`)],{timeout:3e4});if(n.exitCode!==0||!n.stdout.trim())return null;let r={};for(let e of n.stdout.split(`
`)){let[t,n]=e.trim().split(/\s+/);t&&(n===`ok`||n===`no`)&&(r[t]=n===`ok`)}return r}const xa=`0.3.0-261202-b033dc7`,Sa=`40dfbfcc17a27e59ad185783daf8ede9be897144`,Ca=`unkernel@${xa}/dist/web.mjs`,wa=[`https://cdn.jsdelivr.net/npm/${Ca}`,`https://fastly.jsdelivr.net/npm/${Ca}`,`https://gcore.jsdelivr.net/npm/${Ca}`,`https://unpkg.com/${Ca}`],Ta=[{name:`jsDelivr (npm mirror)`,url:`https://cdn.jsdelivr.net/npm/@ai-ecoverse/slicc-alpine@0.2.0-261127-3b71fa5-1/rootfs/alpine.erofs`},{name:`jsDelivr fastly (npm mirror)`,url:`https://fastly.jsdelivr.net/npm/@ai-ecoverse/slicc-alpine@0.2.0-261127-3b71fa5-1/rootfs/alpine.erofs`},{name:`GitHub (raw)`,url:`https://raw.githubusercontent.com/mightyhammerheadtree/cod-unkernel/${Sa}/distros/alpine.erofs`},{name:`jsDelivr (repo)`,url:`https://cdn.jsdelivr.net/gh/mightyhammerheadtree/cod-unkernel@${Sa}/distros/alpine.erofs`}],Ea=[`wss://wisp.unkernel.dev:6680/`,`wss://wisp.mercurywork.shop/`];function Da(e){try{let t=e.localStorage?.getItem(`cod-unkernel`);if(!t)return{};let n=JSON.parse(t);return n&&typeof n==`object`?n:{}}catch{return{}}}function Oa(e){return{size:e.size,flags:1,blockSize:512,async read(t,n){for(let r of n){let n=Math.min(t+r.length,e.size);if(t>=e.size||n<=t)r.fill(0);else{let i=await e.slice(t,n).arrayBuffer(),a=new Uint8Array(i);r.set(a.subarray(0,Math.min(a.length,r.length))),a.length<r.length&&r.fill(0,a.length)}t=n}},async write(){throw Error(`the distro image is read-only`)}}}var ka=class extends Error{step;problems;hint;constructor(e,t,n={}){super(t,n.cause===void 0?void 0:{cause:n.cause}),this.name=`CodBootError`,this.step=e,this.problems=n.problems??[],this.hint=n.hint}};const Aa=[{id:`sdk`,label:`Loaded the unkernel SDK`},{id:`support`,label:`Checked browser features`},{id:`kernel`,label:`Downloaded unkernel.wasm`},{id:`compile`,label:`Compiled the kernel`},{id:`initramfs`,label:`Found the base initramfs`},{id:`distro`,label:`Attached the Alpine image`},{id:`datadisk`,label:`Attached the data disk /dev/wdb`},{id:`memory`,label:`Allocated kernel memory`},{id:`net`,label:`Network through Wisp`},{id:`linux`,label:`Started Linux`},{id:`userspace`,label:`Started the shell`},{id:`apps`,label:`Wrote the app catalog`}],ja=e=>`${(e/1048576).toFixed(e>=10*1048576?1:2)} MiB`;async function Ma(e,t){let n=await fetch(e,{mode:`cors`,credentials:`omit`});if(!n.ok)throw Error(`HTTP ${n.status} ${n.statusText}`.trim());let r=Number(n.headers.get(`content-length`))||0;if(!n.body){let e=new Uint8Array(await n.arrayBuffer());return t(e.length,e.length),e}let i=n.body.getReader(),a=[],o=0;for(;;){let{done:e,value:n}=await i.read();if(e)break;n&&(a.push(n),o+=n.length,t(o,r))}let s=new Uint8Array(o),c=0;for(let e of a)s.set(e,c),c+=e.length;return s}async function Na(e){let t=globalThis.crypto?.subtle;if(!t)return null;let n=e.slice().buffer,r=await t.digest(`SHA-256`,n);return[...new Uint8Array(r)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}async function Pa(e){let t=[];for(let n of wa)try{let t=await import(n);if(typeof t?.createKernel!=`function`)throw Error(`the module has no createKernel`);return e(`unkernel SDK ${xa} loaded from ${Ia(n)}`),{sdk:t,source:n}}catch(r){t.push(`${Ia(n)}: ${$(r)}`),e(`Could not load the SDK from ${Ia(n)} (${$(r)})`)}throw new ka(`sdk`,`Could not load the unkernel SDK from any CDN`,{problems:t,hint:`The SDK comes from npm CDNs (jsDelivr, unpkg). Check the network, or any extension or policy blocking cdn.jsdelivr.net / unpkg.com, and try again.`})}async function Fa(e,t){let n=[];for(let{name:r,url:i}of Ta)try{t(`Fetching the Alpine image from ${r}...`);let n=await Ma(i,e),a=await Na(n);if(a&&a!==`2b4d5ce3a4eaec57d772bce26d15647b1fd9fd48d52eeb2563b3a1bd66735115`)throw Error(`sha256 mismatch (got ${a.slice(0,16)}..., want 2b4d5ce3a4eaec57...)`);return a||t(`Warning: no crypto.subtle here; the image was not checksum-verified`),t(`Alpine image verified (${ja(n.length)} from ${r})`),{blob:new Blob([n]),source:r}}catch(e){n.push(`${r}: ${$(e)}`),t(`${r} failed: ${$(e)}`)}return t(`No Alpine image source worked:\n${n.map(e=>`  ${e}`).join(`
`)}`),null}const Ia=e=>{try{return new URL(e).host}catch{return e}},$=e=>e instanceof Error?e.message:String(e);async function La(e){let{events:t}=e,n=e.config??Da(globalThis),r=Date.now(),i=new Map,a=(e,n,r,a)=>{let o=a===void 0?n===`ok`||n===`warn`?i.get(e):void 0:Date.now()-a;n===`active`&&i.set(e,Date.now()),t.onStep({id:e,state:n,detail:r,ms:o})};a(`sdk`,`active`);let o=Date.now(),{sdk:s,source:c}=await Pa(t.onLog).catch(e=>{throw a(`sdk`,`fail`,$(e)),e});a(`sdk`,`ok`,Ia(c),o),a(`support`,`active`),o=Date.now();let l=await s.checkSupport();if(!l.ok)throw a(`support`,`fail`,l.problems[0]),new ka(`support`,`This browser cannot run unkernel`,{problems:l.problems,hint:`unkernel needs WebAssembly with JSPI: Chrome or Edge 137+, Firefox 153+, or Safari 27+. Try an up-to-date browser on a desktop or phone.`});a(`support`,`ok`,l.memory64?`wasm, BigInt, JSPI, memory64`:`wasm, BigInt, JSPI`,o),a(`kernel`,`active`),o=Date.now();let u=s.bundledKernelUrl?.href??new URL(`unkernel.wasm`,c).href,d;try{d=await Ma(u,(e,t)=>{a(`kernel`,`active`,t?`${ja(e)} / ${ja(t)}`:ja(e),o)})}catch(e){throw a(`kernel`,`fail`,$(e)),new ka(`kernel`,`Could not download ${u}`,{cause:e,hint:`The kernel wasm (about 12 MiB) comes from the same CDN as the SDK. Check the network and try again.`})}a(`kernel`,`ok`,`${ja(d.length)} from ${Ia(u)}`,o),a(`compile`,`active`),o=Date.now();let f;try{f=await WebAssembly.compile(d.buffer)}catch(e){throw a(`compile`,`fail`,$(e)),new ka(`compile`,`Could not compile the kernel`,{cause:e})}a(`compile`,`ok`,void 0,o),a(`initramfs`,`active`),o=Date.now();let p=s.bundledBoot(f);if(!p.initrd)throw a(`initramfs`,`fail`,`the kernel bundle has no initramfs`),new ka(`initramfs`,`The kernel bundle carries no base initramfs`,{hint:`This should not happen with the released unkernel.wasm; try again.`});a(`initramfs`,`ok`,ja(p.initrd.length),o);let m=null,h=``;if(n.distro===`none`)a(`distro`,`warn`,`off (config): the base shell will boot`);else{a(`distro`,`active`,`searching for an image source...`),o=Date.now();let e=await Fa((e,t)=>a(`distro`,`active`,t?`${ja(e)} / ${ja(t)}`:ja(e),o),t.onLog);e?(m=e.blob,h=e.source,a(`distro`,`ok`,`${ja(m.size)} (${h})`,o)):a(`distro`,`warn`,`no image reachable: the base shell will boot`)}a(`datadisk`,`active`),o=Date.now();let g=null,_=`not attached`;if(p.datadisk)try{g=await s.openDataDisk({template:p.datadisk,onError:e=>t.onLog(`Data disk: ${$(e)}`)}),_=`changes are saved in this browser`}catch(e){_=`not attached (${$(e)}): changes are temporary`,t.onLog(`Data disk: ${$(e)}`)}else _=`not attached (the kernel bundle has no disk template): changes are temporary`;a(`datadisk`,g?`ok`:`warn`,_,o);let v=n.net===!1?[]:n.wisp??[...Ea],y;if(v.length===0)a(`net`,`warn`,`off (config): the guest has no network device`);else{a(`net`,`active`),o=Date.now();try{y=s.wispBackend(v,{log:e=>t.onLog(e)}),a(`net`,`ok`,v.map(Ia).join(`, `),o)}catch(e){a(`net`,`warn`,`off (${$(e)})`)}}a(`linux`,`active`);let b=Date.now(),x=new TextDecoder,S=0,C;try{let e;try{e=s.createAudioOut({log:e=>t.onLog(e)})}catch(e){t.onLog(`Sound: ${$(e)}`)}C=await s.createKernel({kernel:f,distro:m?Oa(m):void 0,disks:g?[g]:[],net:y,sound:e,vsock:!0,display:{width:1024,height:768},onDisplay:e=>t.onDisplay(e),consoleSize:{cols:132,rows:34},memoryMiB:n.mem,onOutput:e=>{let n=x.decode(e,{stream:!0});n&&t.onConsole(n)},onProgress:e=>{e.stage===`memory`?(S=e.mib??0,a(`memory`,e.failures?.length?`warn`:`ok`,e.failures?.length?`${e.mib} MiB (${e.requestedMiB} MiB failed: ${e.failures.join(`; `)})`:`${e.mib} MiB ${e.memory64?`64-bit`:`32-bit`}`,b)):e.stage===`instantiate`&&a(`memory`,`ok`,`${S} MiB`,b)},log:e=>t.onLog(e)})}catch(e){a(`linux`,`fail`,$(e));let t=e;throw new ka(`linux`,`Linux did not start${t?.stage?` (${t.stage})`:``}: ${$(e)}`,{cause:e,hint:t?.stage===`memory`?`The browser could not allocate the kernel memory. Close other tabs, or set a smaller "mem" in localStorage "cod-unkernel".`:void 0})}S||(S=C.memoryMiB??0,a(`memory`,S?`ok`:`warn`,S?`${S} MiB`:void 0,b)),a(`linux`,`ok`,void 0,b);let w=m?C.distro?.distro??C.distro?.name??`alpine`:null;return a(`userspace`,`active`),Ra(C,t,w),za(C,t,w!==null),{vm:C,sdk:s,distroName:w,dataDisk:!!g,memoryMiB:S,bootMs:Date.now()-r}}async function Ra(e,t,n){let r=Date.now()+45e3,i=``;for(;Date.now()<r;){try{let r=await e.exec(`/bin/sh`,[`-c`,`true`],{timeout:5e3});if(r.exitCode===0){t.onStep({id:`userspace`,state:`ok`,detail:n?`${n} is running`:`the shell is running`});return}i=`exit ${r.exitCode}`}catch(e){i=$(e)}await new Promise(e=>setTimeout(e,700))}t.onStep({id:`userspace`,state:`warn`,detail:`no answer from the shell yet (${i}); the console still works`})}async function za(e,t,n){if(!n){t.onStep({id:`apps`,state:`warn`,detail:`the base shell has no app catalog (boot with an Alpine image)`});return}let r=Date.now()+45e3,i=``;for(;Date.now()<r;){try{let n=await e.exec(`/bin/sh`,[`-c`,`true`],{timeout:5e3});if(n.exitCode===0){await ya(e,e=>t.onLog(e)),t.onStep({id:`apps`,state:`ok`,detail:sa.map(e=>e.id).join(`, `)});return}i=`exit ${n.exitCode}`}catch(e){i=$(e)}await new Promise(e=>setTimeout(e,700))}t.onStep({id:`apps`,state:`warn`,detail:`app catalog not written yet (${i}); the Apps window tries again`})}async function Ba(e){try{await e.sync({timeout:1e4})}catch{}try{await e.stop({code:0,reason:`cod: powering off`})}catch{}}var Va=J(`<div class="gex-term svelte-9wkk5w" role="log" aria-label="gex terminal"><pre class="svelte-9wkk5w"> </pre> <div class="gex-prompt svelte-9wkk5w"><input type="text" aria-label="command" autocomplete="off" spellcheck="false" class="svelte-9wkk5w"/> <button type="button" class="svelte-9wkk5w">close</button></div></div>`);const Ha={hash:`svelte-9wkk5w`,code:`.gex-term.svelte-9wkk5w {display:grid;grid-template-rows:1fr auto;height:100%;background:var(--sc-black, #0b0d10);color:var(--sc-white, #e8eaed);font-family:var(--sc-term-font, 'JetBrains Mono', 'Cascadia Code', monospace);font-size:13px;}pre.svelte-9wkk5w {margin:0;padding:10px 12px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;}.gex-prompt.svelte-9wkk5w {display:flex;gap:8px;padding:8px 12px;border-top:1px solid color-mix(in srgb, var(--sc-white, #e8eaed) 18%, transparent);}input.svelte-9wkk5w {flex:1;background:transparent;border:none;outline:none;color:inherit;font:inherit;}button.svelte-9wkk5w {background:transparent;border:1px solid color-mix(in srgb, var(--sc-white, #e8eaed) 24%, transparent);border-radius:8px;color:inherit;font:inherit;padding:2px 10px;cursor:pointer;}`};function Ua(e,t){tt(t,!0),gi(e,Ha);let n=Ui(t,`initial`,3,``),r=Ui(t,`running`,3,!1),i=4e3,a=e=>e.replace(/[\x00-\x08\x0b-\x1f\x7f]/g,``),o=new TextDecoder,s=R(yn(a(n()))),c=R(``),l,u,d=!1,f=e=>{let t=e.data;if(t===void 0)return;let n=typeof t==`string`?t:o.decode(t,{stream:!0}),r=K(s)+a(n),c=r.split(`
`);z(s,c.length>i?c.slice(c.length-i).join(`
`):r,!0),requestAnimationFrame(()=>{l&&(l.scrollTop=l.scrollHeight)})};Wi(()=>(t.pty.addEventListener(`data`,f),d=!0,u?.focus(),()=>{d&&t.pty.removeEventListener(`data`,f)}));let p=e=>{e&&t.pty.write(e)},m=e=>{let t=e.key;e.ctrlKey||e.metaKey||e.altKey||(t===`Enter`?(e.preventDefault(),p(K(c)+`
`),z(c,``)):t===`Backspace`?(e.preventDefault(),z(c,K(c).slice(0,-1),!0)):t===`ArrowUp`||t===`ArrowDown`?e.preventDefault():t.length===1&&(e.preventDefault(),z(c,K(c)+t)))};var h=Va(),g=B(h),_=B(g,!0);N(g),Hi(g,e=>l=e,()=>l);var v=V(g,2),y=B(v);Mi(y),Hi(y,e=>u=e,()=>u);var b=V(y,2);N(v),N(h),H(()=>{X(_,K(s)),Ni(y,K(c)),Q(y,`placeholder`,r()?`type a command`:`the program ended`),y.disabled=!r(),b.disabled=r()}),q(`input`,y,e=>z(c,e.currentTarget.value,!0)),q(`keydown`,y,m),q(`click`,b,()=>t.onClose?.()),Y(e,h),nt()}Kr([`input`,`keydown`,`click`]);const Wa=`1.0.0`,Ga=`1.0.0`,Ka=[{name:`jsDelivr`,base:`https://cdn.jsdelivr.net`},{name:`unpkg`,base:`https://unpkg.com`}],qa=`/gex-runtime/`,Ja=e=>`${e.base}/@gexemu/runtime@${Wa}/`,Ya=e=>`${e.base}/@gexemu/debian@${Ga}/`,Xa=`debian-slim-${Ga}`;var Za=class extends Error{problems;hint;constructor(e,t=[],n){super(e),this.name=`CodGexError`,this.problems=t,this.hint=n}};function Qa(){let e=globalThis.navigator;return{isolated:globalThis.crossOriginIsolated===!0||typeof SharedArrayBuffer==`function`,sharedMemory:typeof SharedArrayBuffer==`function`,opfs:!!e.storage?.getDirectory,webgpu:!!e.gpu}}async function $a(e){if(typeof navigator>`u`||!navigator.serviceWorker)return null;let t=globalThis.location?.href;if(!t||!/^https?:/.test(t))return null;try{let n=new URL(`./gex-proxy-sw.js`,t).href,r=await navigator.serviceWorker.register(n),i=r.installing??r.waiting??r.active;if(i&&i.state!==`activated`&&await new Promise(e=>{let t=()=>{i.removeEventListener(`statechange`,t),e()};i.addEventListener(`statechange`,t),setTimeout(t,5e3)}),await navigator.serviceWorker.ready,navigator.serviceWorker.controller||await new Promise(e=>{let t=()=>{navigator.serviceWorker.removeEventListener(`controllerchange`,t),e()};navigator.serviceWorker.addEventListener(`controllerchange`,t),setTimeout(t,3e3)}),!navigator.serviceWorker.controller)return null;let a=new URL(qa,t).href;return e?.(`gex runtime served same-origin through ${n}`),a}catch(t){return e?.(`No same-origin gex proxy here (${t instanceof Error?t.message:String(t)}); loading the runtime from the CDN directly — its kernel Worker needs same-origin scripts, so this may not boot`),null}}async function eo(e){let t=[],n=[],r=await $a(e);r&&n.push({name:`same-origin proxy`,base:r});let i=globalThis.location?.href;i&&/^https?:/.test(i)&&n.push({name:`this origin`,base:new URL(qa,i).href});for(let e of Ka)n.push({name:e.name,base:Ja(e)});for(let{name:r,base:i}of n)try{let[t,n,a]=await Promise.all([import(`${i}index.mjs`),import(`${i}fs.mjs`),import(`${i}net-wisp.mjs`)]);return e?.(`gex runtime ${Wa} loaded from ${r}`),{System:t.System,MemoryFilesystem:n.MemoryFilesystem,OPFSFilesystem:n.OPFSFilesystem,Wisp:a.Wisp,from:r}}catch(n){let i=n instanceof Error?n.message:String(n);t.push(`${r}: ${i}`),e?.(`Could not load the gex runtime from ${r} (${i})`)}throw new Za(`Could not load the gex runtime from any source`,t,"The runtime comes from npm CDNs (jsDelivr, unpkg), or from this repo's proxy server (`node serve.mjs`, then open test.html). Check the network, or any extension or policy blocking them, and try again.")}function to(e,t,n){return Promise.race([e,new Promise((e,r)=>setTimeout(()=>r(Error(`${n} timed out after ${t/1e3} s`)),t))])}async function no(e){let t=`https://registry.npmjs.org/@gexemu/debian/-/debian-${Ga}.tgz`;e.onLog?.(`Downloading the Debian tree from the npm registry (about 21 MiB)`);let n=await fetch(t,{mode:`cors`,credentials:`omit`});if(!n.ok)throw Error(`HTTP ${n.status} ${n.statusText}`.trim());let r=new Uint8Array(await n.arrayBuffer());if(e.onProgress?.(`tree`,r.length,r.length),typeof DecompressionStream!=`function`)throw Error(`this browser has no DecompressionStream (gzip)`);let i=new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`)),a=new Uint8Array(await new Response(i).arrayBuffer()),o=new TextDecoder;for(let e=0;e+512<=a.length;){let t=a.subarray(e,e+512);if(t[0]===0)break;let n=o.decode(t.subarray(0,100)).replace(/\0[\s\S]*$/,``),r=0;if(t[124]&128)for(let e=125;e<136;e+=1)r=r*256+t[e];else r=Number.parseInt(o.decode(t.subarray(124,136)).replace(/\0[\s\S]*$/,``).trim(),8)||0;let i=e+512;if(n.endsWith(`debian-slim.tar.zst`))return a.slice(i,i+r);e=i+Math.ceil(r/512)*512}throw Error(`the registry tarball holds no debian-slim.tar.zst`)}async function ro(e,t){let n=[],r=[...Ka.map(t=>({name:t.name,get:()=>to(Ma(`${Ya(t)}debian-slim.tar.zst`,(t,n)=>{e.onProgress?.(`tree`,t,n)}),3e4,t.name)})),{name:`npm registry`,get:()=>to(no(e),12e4,`registry`)}];for(let i of r)try{let n=await i.get();if(t?.aborted)throw Error(`aborted`);let r=await Na(n);if(r!==null&&r!==`202fb172e0ec9ecb3b3f1988ab7bf707de8abdf7e45bbf9ea44f24abc3fe4540`)throw Error(`SHA-256 mismatch (got ${r.slice(0,16)}…, ${n.length} bytes)`);return e.onLog?.(`Debian tree from ${i.name}: ${ja(n.length)}${r===null?` (not checksummed: no crypto.subtle)`:` (sha256 checked)`}`),n}catch(t){let r=t instanceof Error?t.message:String(t);n.push(`${i.name}: ${r}`),e.onLog?.(`Could not get the Debian tree from ${i.name} (${r})`)}throw new Za(`Could not download the Debian tree`,n,`The tree is @gexemu/debian's debian-slim.tar.zst, from unpkg or the npm registry (jsDelivr will not serve a file this size). Check the network and try again.`)}let io=null;const ao=()=>io,oo={PATH:`/usr/sbin:/usr/bin:/sbin:/bin`,HOME:`/root`,TERM:`xterm-256color`,LANG:`C.UTF-8`,DEBIAN_FRONTEND:`noninteractive`};async function so(e={}){if(io)return io;let t=e.events??{},n=e=>t.onLog?.(e),r=(e,n)=>{t.onPhase?.(e,n)},i=Qa();if(!i.sharedMemory){let e=new Za(`This page is not cross-origin isolated, so gex cannot run`,[`SharedArrayBuffer is unavailable: the page needs COOP: same-origin and COEP: require-corp`],"gex runs its kernel in Workers sharing memory, which browsers only allow on a cross-origin isolated page. Serve it with Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp — this repo's `node serve.mjs` does both, and its test.html mounts Cod with the gex window — or open the page from a host that can set them. (Inside an iframe, the embedder must also grant the cross-origin-isolated permission policy; opening the page in its own tab avoids that.)");throw r(`failed`,e),e}r(`loading`);let a=await eo(n);r(`downloading`);let o=await ro(t,e.signal),s=new a.System({}),c=e.persist??i.opfs,l;c&&a.OPFSFilesystem?(l=new a.OPFSFilesystem(s,{name:Xa}),n(`gex files persist in this browser (OPFS store "${Xa}")`)):(c&&n(`no OPFS here: gex files will not persist across loads`),l=new a.MemoryFilesystem(s)),await l.addTar(o);let u=e.wisp===void 0?Ea[0]:e.wisp;u?(s.network=new a.Wisp(u),n(`gex network: Wisp ${u}`)):n(`gex network: off (no Wisp server configured)`),r(`booting`),await s.boot();try{let e=s.spawn([`/etc/gex/boot`],{detached:!0}).exited.then(e=>{n(`/etc/gex/boot ended (code ${e.code}${e.signal?`, ${e.signal}`:``})`)});await Promise.race([e,new Promise(e=>setTimeout(e,15e3))])}catch(e){n(`/etc/gex/boot did not run: ${e instanceof Error?e.message:String(e)}`)}r(`running`);let d={phase:()=>s.describe().phase??`running`,sys:s,fs:l,arch:()=>s.describe().arch,shell:async(e={})=>{let t=s.spawn([`/bin/sh`,`-i`],{pty:{cols:e.cols??120,rows:e.rows??32},env:{...oo},cwd:e.cwd??`/root`});if(!t.pty)throw new Za(`the shell came up without a terminal`);let n=[],r=new TextDecoder,i=e=>{let t=e.data;t!==void 0&&n.push(typeof t==`string`?t:r.decode(t,{stream:!0}))};return t.pty.addEventListener(`data`,i),await new Promise(e=>setTimeout(e,0)),t.pty.removeEventListener(`data`,i),{id:`gex-shell-${Math.random().toString(36).slice(2,8)}`,process:t,pty:t.pty,initial:n.join(``),exited:t.exited}},run:(e,t={})=>s.run(e,{env:{...oo,...t.env??{}},cwd:t.cwd??`/root`,input:t.input}),addPrograms:async e=>{let t={};for(let[n,r]of Object.entries(e))t[`/usr/local/bin/${n.replace(/^\/+/,``)}`]=r;await l.addFiles(t,{mode:493}),n(`added ${Object.keys(e).length} program(s) to /usr/local/bin`)},describe:()=>s.describe(),sync:()=>s.sync(),shutdown:async()=>{r(`stopped`),await s.shutdown()}};return io=d,d}var co=J(`<img alt="" class="step-spinner svelte-1ywbbn9"/>`),lo=J(`<span class="step-detail svelte-1ywbbn9"> </span>`),uo=J(`<span class="step-ms svelte-1ywbbn9"> </span>`),fo=J(`<li class="boot-step svelte-1ywbbn9"><span class="step-glyph svelte-1ywbbn9" aria-hidden="true"><!></span> <span class="step-label svelte-1ywbbn9"> </span> <!> <!></li>`),po=J(`<div class="booted svelte-1ywbbn9"><pre class="tux svelte-1ywbbn9" aria-hidden="true"></pre> <div class="booted-text"><div class="booted-line svelte-1ywbbn9"> </div> <div class="booted-sub svelte-1ywbbn9"> </div> <div class="booted-sub svelte-1ywbbn9">The Terminal window is open — type away</div></div></div>`),mo=J(`<div class="boot-checklist svelte-1ywbbn9"><div class="boot-title svelte-1ywbbn9">unkernel</div> <div class="boot-subtitle svelte-1ywbbn9">Linux on WebAssembly · booting in this tab</div> <ol class="boot-steps svelte-1ywbbn9"></ol> <!></div>`),ho=J(`<p class="error-message svelte-1ywbbn9"> </p>`),go=J(`<div class="overlay svelte-1ywbbn9"><div class="boot-card svelte-1ywbbn9"><h1 class="svelte-1ywbbn9">Machine powered off</h1> <!> <p class="error-hint svelte-1ywbbn9">Your changes are on the data disk, saved in this browser. Power on to
        boot back into them.</p> <button class="m3-layer svelte-1ywbbn9" type="button">Power on</button></div></div>`),_o=J(`<li> </li>`),vo=J(`<ul class="error-problems svelte-1ywbbn9"></ul>`),yo=J(`<p class="error-hint svelte-1ywbbn9"> </p>`),bo=J(`<div class="overlay svelte-1ywbbn9"><div class="boot-card error-card svelte-1ywbbn9"><h1 class="svelte-1ywbbn9"> </h1> <p class="error-message svelte-1ywbbn9"> </p> <!> <!> <button class="m3-layer svelte-1ywbbn9" type="button">Try again</button></div></div>`),xo=J(`<div class="display-idle svelte-1ywbbn9">No program has the display open. <br/> In a terminal run <code class="svelte-1ywbbn9">paint-test</code> (its first run installs
          Bun, the same as the Bun app), or any program that draws to <code class="svelte-1ywbbn9">/dev/fb0</code>.</div>`),So=J(`<div class="display-win svelte-1ywbbn9"><div aria-label="Display window title bar — drag to move" class="display-header svelte-1ywbbn9" role="toolbar" tabindex="-1"><span class="svelte-1ywbbn9"> </span> <button aria-label="Hide the display window" class="display-close m3-layer svelte-1ywbbn9" type="button">×</button></div> <div class="display-body svelte-1ywbbn9"><canvas aria-label="The guest's framebuffer" tabindex="0" class="svelte-1ywbbn9"></canvas> <!></div></div>`),Co=J(`<p class="apps-error svelte-1ywbbn9"> </p>`),wo=J(`<p class="app-net svelte-1ywbbn9">this machine has no network device</p>`),To=J(`<li class="app-tile svelte-1ywbbn9"><button class="app-open svelte-1ywbbn9" type="button"><span class="app-glyph svelte-1ywbbn9" aria-hidden="true"> </span> <span class="app-names svelte-1ywbbn9"><span class="app-title svelte-1ywbbn9"> </span> <span class="app-state svelte-1ywbbn9"> </span></span></button> <p class="app-desc svelte-1ywbbn9"> </p> <!> <button class="app-remove svelte-1ywbbn9" type="button">remove</button></li>`),Eo=J(`<div class="apps-window svelte-1ywbbn9"><h2 class="svelte-1ywbbn9">Apps</h2> <p class="apps-note svelte-1ywbbn9">Apps are scripts and packages written into the machine (~/.apps/&lt;id&gt;),
      installed and run from a Terminal tab. The same catalog is in the
      machine's shell: <code class="svelte-1ywbbn9">apps</code>, <code class="svelte-1ywbbn9">help</code>.</p> <!> <ul class="app-list svelte-1ywbbn9"></ul></div>`),Do=J(`<button class="gex-start m3-layer svelte-1ywbbn9" type="button">Start gex</button>`),Oo=J(`<p class="gex-status svelte-1ywbbn9">Booting the gex machine… <!></p>`),ko=J(`<li> </li>`),Ao=J(`<ul class="gex-log svelte-1ywbbn9"></ul>`),jo=J(`<li> </li>`),Mo=J(`<ul class="error-problems svelte-1ywbbn9"></ul>`),No=J(`<p class="error-hint svelte-1ywbbn9"> </p>`),Po=J(`<p class="apps-error svelte-1ywbbn9"> </p> <!> <!>`,1),Fo=J(`<button class="gex-start m3-layer svelte-1ywbbn9" type="button">Open another shell</button>`),Io=J(`<div class="gex-shell svelte-1ywbbn9"><!></div> <!>`,1),Lo=J(`<button class="gex-start m3-layer svelte-1ywbbn9" type="button">Open a shell</button>`),Ro=J(`<dl class="gex-facts svelte-1ywbbn9"><dt class="svelte-1ywbbn9">Machine</dt> <dd class="svelte-1ywbbn9"> </dd> <dt class="svelte-1ywbbn9">Network</dt> <dd class="svelte-1ywbbn9"> </dd> <dt class="svelte-1ywbbn9">Files</dt> <dd class="svelte-1ywbbn9"> </dd></dl> <!>`,1),zo=J(`<div class="gex-window svelte-1ywbbn9"><h2 class="svelte-1ywbbn9">gex</h2> <p class="apps-note svelte-1ywbbn9">A second machine beside this tab's Linux: gex runs unmodified Linux
      programs (arm64, x86-64, i386) by translating them to WebAssembly as
      they load, on a slim Debian root. It boots on its own — no server, the
      runtime and image come from npm CDNs. One machine per page: starting
      again needs a reload.</p> <!> <!> <!> <!> <!></div>`),Bo=J(`<div class="system-card svelte-1ywbbn9"><h2 class="svelte-1ywbbn9">System</h2> <dl class="svelte-1ywbbn9"><dt class="svelte-1ywbbn9">Machine</dt> <dd class="svelte-1ywbbn9"> <!></dd> <dt class="svelte-1ywbbn9">Kernel</dt> <dd class="svelte-1ywbbn9"> </dd> <dt class="svelte-1ywbbn9">Memory</dt> <dd class="svelte-1ywbbn9"> </dd> <dt class="svelte-1ywbbn9">Root</dt> <dd class="svelte-1ywbbn9"> </dd> <dt class="svelte-1ywbbn9">Network</dt> <dd class="svelte-1ywbbn9"> </dd> <dt class="svelte-1ywbbn9">Devices</dt> <dd class="svelte-1ywbbn9">/dev/fb0 1024×768 · evdev keyboard and mouse · ALSA and /dev/dsp · vsock</dd> <dt class="svelte-1ywbbn9">Booted in</dt> <dd class="svelte-1ywbbn9"> </dd></dl> <p class="system-credits svelte-1ywbbn9">The machine is <a href="https://github.com/pithings/unkernel" target="_blank" rel="noreferrer" class="svelte-1ywbbn9">unkernel</a>,
      a real Linux kernel compiled to WebAssembly. Cod boots it in this tab from
      npm CDNs — no server, nothing installed.</p></div>`),Vo=J(`<button class="app-entry m3-layer svelte-1ywbbn9" type="button"><span class="svelte-1ywbbn9">Power on</span></button>`),Ho=J(`<div class="backdrop svelte-1ywbbn9" aria-hidden="true"><div class="backdrop-glow svelte-1ywbbn9"></div></div> <div><!></div> <!> <!> <!> <!> <!> <!> <!> <div><nav class="bar svelte-1ywbbn9" aria-label="Open windows"><button type="button" title="Terminal — the machine's console and shells"><span class="svelte-1ywbbn9">Terminal</span></button> <button type="button" title="Apps — the app catalog"><span class="svelte-1ywbbn9">Apps</span></button> <button type="button" title="gex — a second machine: unmodified Linux programs, translated in the page"><span class="svelte-1ywbbn9">gex</span></button> <button type="button" title="Display — the guest's /dev/fb0"><span class="svelte-1ywbbn9">Display</span></button> <button type="button" title="System info"><span class="svelte-1ywbbn9"> </span></button> <!></nav></div>`,1);const Uo={hash:`svelte-1ywbbn9`,code:`.backdrop.svelte-1ywbbn9 {position:fixed;z-index:0;inset:0;overflow:hidden;background:radial-gradient(
        120% 90% at 50% 110%,
        color-mix(in srgb, var(--m3c-primary) 18%, transparent),
        transparent 60%
      ),
      var(--m3c-surface-container-lowest);pointer-events:none;}.backdrop-glow.svelte-1ywbbn9 {position:absolute;top:-30vh;left:50%;width:90vmax;height:90vmax;translate:-50% 0;border-radius:50%;background:radial-gradient(
      closest-side,
      color-mix(in srgb, var(--m3c-primary) 10%, transparent),
      transparent
    );}

  /* ---- boot screen ---- */.boot-screen.svelte-1ywbbn9 {position:fixed;z-index:70;inset:0;display:grid;place-items:center;background:var(--m3c-surface-container-lowest);transition:opacity 500ms,
      visibility 500ms;&.gone {visibility:hidden;opacity:0;pointer-events:none;}}.boot-checklist.svelte-1ywbbn9 {width:min(46rem, calc(100vw - 2rem));max-height:calc(100dvh - 4rem);overflow-y:auto;padding:1.5rem;font-family:var(--cod-font);}.boot-title.svelte-1ywbbn9 {color:var(--m3c-primary);font-size:2rem;font-weight:800;letter-spacing:-0.02em;}.boot-subtitle.svelte-1ywbbn9 {margin-bottom:1.25rem;color:var(--m3c-on-surface-variant);font-size:0.8125rem;}.boot-steps.svelte-1ywbbn9 {display:grid;gap:0.3rem;margin:0;padding:0;list-style:none;font-size:0.8125rem;}.boot-step.svelte-1ywbbn9 {display:flex;align-items:baseline;gap:0.6ch;color:var(--m3c-on-surface-variant);.step-glyph:where(.svelte-1ywbbn9) {flex:0 0 auto;min-width:7ch;color:var(--m3c-outline);white-space:pre;}.step-label:where(.svelte-1ywbbn9) {color:var(--m3c-on-surface);}.step-detail:where(.svelte-1ywbbn9) {overflow:hidden;color:var(--m3c-on-surface-variant);text-overflow:ellipsis;white-space:nowrap;}.step-ms:where(.svelte-1ywbbn9) {margin-left:auto;padding-left:1ch;color:var(--m3c-outline);white-space:nowrap;}.step-spinner:where(.svelte-1ywbbn9) {width:4.5ch;height:1.4ch;object-fit:cover;object-position:left center;vertical-align:baseline;}&[data-state='ok'] .step-glyph:where(.svelte-1ywbbn9) {color:var(--m3c-primary);}&[data-state='warn'] .step-glyph:where(.svelte-1ywbbn9) {color:#b26a00;}&[data-state='fail'] .step-glyph:where(.svelte-1ywbbn9) {color:#ba1a1a;}&[data-state='active'] .step-label:where(.svelte-1ywbbn9) {font-weight:700;}}.booted.svelte-1ywbbn9 {display:flex;align-items:center;gap:1.25rem;margin-top:1.5rem;
    animation: svelte-1ywbbn9-booted-in 400ms ease-out;}.tux.svelte-1ywbbn9 {margin:0;color:var(--m3c-primary);font-size:0.8125rem;line-height:1.15;}.booted-line.svelte-1ywbbn9 {font-size:1.25rem;font-weight:800;}.booted-sub.svelte-1ywbbn9 {color:var(--m3c-on-surface-variant);font-size:0.8125rem;}

  @keyframes svelte-1ywbbn9-booted-in {
    from {
      opacity: 0;
      transform: translateY(0.5rem);
    }
  }

  /* ---- off and error cards ---- */.overlay.svelte-1ywbbn9 {position:fixed;z-index:75;inset:0;display:grid;place-items:center;background:rgb(0 0 0 / 35%);}.boot-card.svelte-1ywbbn9 {display:grid;gap:0.75rem;width:min(34rem, calc(100vw - 2rem));padding:1.75rem;border-radius:1.5rem;background:var(--m3c-surface-container-low);color:var(--m3c-on-surface);box-shadow:0 1rem 3rem rgb(0 0 0 / 35%);h1:where(.svelte-1ywbbn9) {margin:0;font-size:1.375rem;}button:where(.svelte-1ywbbn9) {justify-self:start;margin-top:0.5rem;border:0;border-radius:999px;padding:0.625rem 1.5rem;background:var(--m3c-primary-container);color:var(--m3c-on-primary-container);font-weight:750;cursor:pointer;}}.error-message.svelte-1ywbbn9 {margin:0;font-family:var(--cod-font);font-size:0.8125rem;overflow-wrap:anywhere;}.error-problems.svelte-1ywbbn9 {margin:0;padding-inline-start:1.25rem;color:var(--m3c-on-surface-variant);font-size:0.8125rem;}.error-hint.svelte-1ywbbn9 {margin:0;color:var(--m3c-on-surface-variant);font-size:0.8125rem;}

  /* ---- display window ---- */.display-win.svelte-1ywbbn9 {position:fixed;z-index:90;display:grid;grid-template-rows:auto 1fr;width:min(34rem, calc(100vw - 1rem));overflow:hidden;border-radius:1rem;background:var(--m3c-surface-container-lowest);box-shadow:0 0.5rem 2rem rgb(0 0 0 / 30%),
      0 0 0 1px color-mix(in srgb, var(--m3c-outline) 40%, transparent);}.display-header.svelte-1ywbbn9 {display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.375rem 0.5rem 0.375rem 0.875rem;background:var(--m3c-surface-container-low);color:var(--m3c-on-surface-variant);font-size:0.8125rem;font-weight:650;cursor:grab;touch-action:none;user-select:none;span:where(.svelte-1ywbbn9) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}}.display-close.svelte-1ywbbn9 {flex:0 0 auto;width:1.75rem;height:1.75rem;border:0;border-radius:0.5rem;background:transparent;color:inherit;font-size:1rem;line-height:1;cursor:pointer;}.display-body.svelte-1ywbbn9 {position:relative;display:grid;place-items:center;min-height:12rem;background:#000;canvas:where(.svelte-1ywbbn9) {display:block;width:100%;height:auto;image-rendering:pixelated;outline:none;&:focus-visible {outline:2px solid var(--m3c-primary);outline-offset:-2px;}}}.display-idle.svelte-1ywbbn9 {position:absolute;inset:0;display:grid;place-items:center;padding:1rem;background:var(--m3c-surface-container-low);color:var(--m3c-on-surface-variant);font-size:0.8125rem;text-align:center;code:where(.svelte-1ywbbn9) {font-family:var(--cod-font);color:var(--m3c-on-surface);}}

  /* ---- system card ---- */.apps-window.svelte-1ywbbn9 {position:fixed;z-index:95;bottom:3rem;left:50%;width:min(34rem, calc(100vw - 1rem));max-height:min(70dvh, 34rem);overflow-y:auto;translate:-50% 0;padding:1rem 1.25rem;border-radius:1rem;background:var(--m3c-surface-container-low);color:var(--m3c-on-surface);box-shadow:0 1rem 3rem rgb(0 0 0 / 35%);font-size:0.8125rem;h2:where(.svelte-1ywbbn9) {margin:0 0 0.5rem;font-size:1rem;}}.gex-window.svelte-1ywbbn9 {position:fixed;z-index:95;bottom:3rem;left:50%;width:min(40rem, calc(100vw - 1rem));max-height:min(78dvh, 40rem);overflow-y:auto;translate:-50% 0;padding:1rem 1.25rem;border-radius:1rem;background:var(--m3c-surface-container-low);color:var(--m3c-on-surface);box-shadow:0 1rem 3rem rgb(0 0 0 / 35%);font-size:0.8125rem;h2:where(.svelte-1ywbbn9) {margin:0 0 0.5rem;font-size:1rem;}}.gex-start.svelte-1ywbbn9 {margin:0.5rem 0;padding:0.4rem 1rem;border-radius:0.75rem;border:1px solid color-mix(in srgb, var(--m3c-on-surface) 24%, transparent);background:transparent;color:var(--m3c-on-surface);font:inherit;cursor:pointer;}.gex-status.svelte-1ywbbn9 {margin:0.5rem 0;}.gex-log.svelte-1ywbbn9 {margin:0.5rem 0;padding-left:1.1rem;color:color-mix(in srgb, var(--m3c-on-surface) 72%, transparent);font-family:var(--sc-term-font, monospace);font-size:0.75rem;}.gex-facts.svelte-1ywbbn9 {display:grid;grid-template-columns:auto 1fr;gap:0.15rem 0.75rem;margin:0.5rem 0;dt:where(.svelte-1ywbbn9) {font-weight:600;}dd:where(.svelte-1ywbbn9) {margin:0;color:color-mix(in srgb, var(--m3c-on-surface) 80%, transparent);}}.gex-shell.svelte-1ywbbn9 {margin:0.5rem 0;height:min(40dvh, 22rem);border-radius:0.75rem;overflow:hidden;}.apps-note.svelte-1ywbbn9 {margin:0 0 0.75rem;color:var(--m3c-on-surface-variant);font-size:0.75rem;line-height:1.4;code:where(.svelte-1ywbbn9) {padding:0 0.25rem;border-radius:0.25rem;background:var(--m3c-surface-container-high);}}.apps-error.svelte-1ywbbn9 {margin:0 0 0.75rem;padding:0.5rem 0.75rem;border-radius:0.5rem;background:var(--m3c-error-container);color:var(--m3c-on-error-container);font-size:0.75rem;line-height:1.4;}.app-list.svelte-1ywbbn9 {display:flex;flex-direction:column;gap:0.5rem;margin:0;padding:0;list-style:none;}.app-tile.svelte-1ywbbn9 {padding:0.625rem 0.75rem;border-radius:0.75rem;background:var(--m3c-surface-container);}.app-open.svelte-1ywbbn9 {display:flex;align-items:center;gap:0.625rem;width:100%;border:0;padding:0;background:none;color:inherit;text-align:left;cursor:pointer;font:inherit;&:hover .app-title:where(.svelte-1ywbbn9) {text-decoration:underline;}}.app-glyph.svelte-1ywbbn9 {display:grid;place-items:center;width:2.25rem;height:2.25rem;flex:none;border-radius:0.625rem;background:var(--m3c-primary-container);color:var(--m3c-on-primary-container);font-size:1.125rem;}.app-names.svelte-1ywbbn9 {display:flex;flex-direction:column;min-width:0;}.app-title.svelte-1ywbbn9 {font-weight:650;}.app-state.svelte-1ywbbn9 {color:var(--m3c-on-surface-variant);font-size:0.6875rem;&[data-state='not installed'] {color:var(--m3c-error);}&[data-state='installing'] {color:var(--m3c-primary);}}.app-desc.svelte-1ywbbn9 {margin:0.375rem 0 0;color:var(--m3c-on-surface-variant);font-size:0.75rem;line-height:1.4;}.app-net.svelte-1ywbbn9 {margin:0.25rem 0 0;color:var(--m3c-error);font-size:0.6875rem;}.app-remove.svelte-1ywbbn9 {margin-top:0.375rem;border:0;padding:0;background:none;color:var(--m3c-on-surface-variant);cursor:pointer;font-size:0.6875rem;text-decoration:underline;&:hover {color:var(--m3c-error);}}.system-card.svelte-1ywbbn9 {position:fixed;z-index:95;bottom:3rem;left:50%;width:min(30rem, calc(100vw - 1rem));max-height:min(70dvh, 34rem);overflow-y:auto;translate:-50% 0;padding:1rem 1.25rem;border-radius:1rem;background:var(--m3c-surface-container-low);color:var(--m3c-on-surface);box-shadow:0 1rem 3rem rgb(0 0 0 / 35%);font-size:0.8125rem;h2:where(.svelte-1ywbbn9) {margin:0 0 0.5rem;font-size:1rem;}dl:where(.svelte-1ywbbn9) {display:grid;grid-template-columns:auto 1fr;gap:0.25rem 1rem;margin:0;}dt:where(.svelte-1ywbbn9) {color:var(--m3c-on-surface-variant);font-weight:650;white-space:nowrap;}dd:where(.svelte-1ywbbn9) {margin:0;overflow-wrap:anywhere;}}.system-credits.svelte-1ywbbn9 {margin:0.75rem 0 0;color:var(--m3c-on-surface-variant);a:where(.svelte-1ywbbn9) {color:var(--m3c-primary);}}

  /* ---- dock ---- */.bar-anchor.svelte-1ywbbn9 {display:contents;--transition: 220ms cubic-bezier(0.2, 0, 0, 1);}.bar.svelte-1ywbbn9 {position:fixed;z-index:100;bottom:0;left:50%;display:flex;align-items:center;gap:0.25rem;width:max-content;max-width:calc(100vw - 1rem);height:2.25rem;overflow:visible;padding:0.25rem;background:transparent;translate:-50% 0;transition:height var(--transition),
      width var(--transition),
      padding var(--transition),
      border-radius var(--transition);&::after {position:absolute;bottom:0.1875rem;left:50%;width:2.75rem;height:0.25rem;border-radius:999px;background:var(--m3c-primary-container);content:'';translate:-50% 0;transition:opacity var(--transition),
        visibility var(--transition);}}.bar-anchor.svelte-1ywbbn9:not(:hover, :focus-within, .force-expand) > .bar:where(.svelte-1ywbbn9) {width:3.5rem;height:0.75rem;padding:0;}.bar-anchor.svelte-1ywbbn9:is(:where(.svelte-1ywbbn9):hover, :where(.svelte-1ywbbn9):focus-within, .force-expand:where(.svelte-1ywbbn9)) > .bar:where(.svelte-1ywbbn9)::after {visibility:hidden;opacity:0;}.bar-anchor.svelte-1ywbbn9:not(:hover, :focus-within, .force-expand) > .bar:where(.svelte-1ywbbn9) > button:where(.svelte-1ywbbn9) {width:0;min-width:0;padding-inline:0;visibility:hidden;}.bar.svelte-1ywbbn9 button:where(.svelte-1ywbbn9) {position:relative;display:flex;align-items:center;justify-content:center;min-width:5.25rem;max-width:12rem;height:1.75rem;border:0;border-radius:0.5rem;padding:0 0.625rem;background:var(--m3c-surface-container-low);color:var(--m3c-on-surface);text-align:center;cursor:pointer;transition:width var(--transition),
      min-width var(--transition),
      padding var(--transition),
      background 120ms;&:hover {background:var(--m3c-surface-container-high);}&.alive::after {position:absolute;bottom:0.2rem;left:50%;width:0.25rem;height:0.25rem;border-radius:999px;background:currentColor;content:'';opacity:0.75;translate:-50% 0;}span:where(.svelte-1ywbbn9) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:650;line-height:1.1;}}`};function Wo(e,t){tt(t,!0),gi(e,Uo);let n=`console`,r=`task-boot`,i=Da(t.appWindow);function a(){let e={};for(let t of Aa)e[t.id]={state:`pending`};return e}let o=e=>e===`alpine`?`Alpine`:e??`Shell`,s=e=>{try{return new URL(e).host}catch{return e}},c=R(`booting`),l=R(yn(a())),u=R(null),d=R(null),f=R(null),p=R(!1),m=R(!1),h=R(yn([])),g=R(!1),_=R(`tasks`),v=R(null),y=R(!1),b=R(yn({x:-1,y:-1})),x=R(!1),S=R(void 0),C,w=R(!1),ee=R(yn({})),te=R(null),ne=R(null),re=R(!1),T=R(`idle`),ie=R(null),ae=R(yn([])),oe=R(null),se=R(yn(ao())),ce=R(null),le=R(null),ue=R(!1),E=null,de=null,fe=R(null),pe=new Map,me=null,he=!1,D=e=>e instanceof Error?e.message:String(e),ge=Qt(()=>Aa.map(e=>({...e,...K(l)[e.id]}))),_e=Qt(()=>K(c)===`running`?o(K(fe)):K(c)===`booting`?`Booting…`:K(c)===`off`?`Powered off`:`Failed`),ve=Qt(()=>()=>i.net===!1||i.wisp&&i.wisp.length===0?`off (no network device)`:i.wisp?.length?`Wisp: ${i.wisp.map(s).join(`, `)}`:`Wisp: the project defaults`),ye=e=>e===void 0?``:e>=1e3?`${(e/1e3).toFixed(2)} s`:`${e} ms`,be=()=>K(h).filter(e=>e.kind===`terminal`&&e.id!==n).length,xe=e=>K(te)===e.id?`installing`:e.installed&&K(ee)[e.id]===!1?`not installed`:`ready`,Se=async()=>{if(!E||K(c)!==`running`)return null;let e=await ba(E);return e&&z(ee,e,!0),e},Ce=async e=>{if(!E||K(c)!==`running`||K(te))return;if(K(fe))try{await ya(E,e=>k(r,`stdout`,e.endsWith(`
`)?e:`${e}\n`))}catch(e){z(ne,`Writing the app catalog failed: ${D(e)}`);return}if(i.net===!1||i.wisp&&i.wisp.length===0){z(ne,`${e.title} needs the network (it fetches what it installs), and this machine booted without one. Set "wisp" in localStorage "cod-unkernel", or boot with the defaults.`);return}z(ne,null),z(te,e.id,!0);let n=`app-${e.id}`,a=K(h).find(e=>e.id===n);if(a){if(a.running){z(te,null),z(g,!0),z(_,n);return}Fe(n)}z(h,[...K(h),{id:n,title:e.title,kind:`terminal`,running:!0,started:!0,failed:!1,collapsed:!1,lines:[{stream:`system`,text:`Starting the ${e.title} app… (the tab runs ~/.apps/${e.id}/run.sh)\n`}]}],!0),z(_,n),z(g,!0);try{let r=await E.spawn(`/bin/sh`,[`-lc`,`trap : INT
printf '\\033[90m$ cd ~/%s && ./run.sh\\033[0m\\n' "$1"
cd && cd "$1" && ./run.sh
s=$?
printf '\\033[90m[run.sh ended (status %s); ./run.sh runs it again]\\033[0m\\n' "$s"
exec \${SHELL:-/bin/sh} -l`,`sh`,`.apps/${e.id}`,e.id],{cols:132,rows:34});pe.set(n,r),Pe(n,r),t.appWindow.setTimeout(A,50)}catch(t){je(n,!0,`\nCould not start ${e.title}: ${D(t)}\n`),z(ne,D(t),!0)}finally{z(te,null),Se()}},we=async e=>{if(!(!E||K(c)!==`running`)){z(ne,null);try{let t=await E.exec(`/bin/sh`,[`-c`,`rm -rf "$HOME/.apps/${e.id}"`],{timeout:15e3});if(t.exitCode!==0)throw Error((t.stderr||t.stdout).trim()||`exit ${t.exitCode}`);Fe(`app-${e.id}`),await Se()}catch(t){z(ne,`Removing ${e.id} failed: ${D(t)}`)}}},Te=e=>{z(ae,[...K(ae).slice(-199),e],!0)},Ee=async()=>{if(!(K(T)===`booting`||K(T)===`running`)){if(!Qa().sharedMemory){z(ie,{message:`This page is not cross-origin isolated, so gex cannot run`,problems:[`SharedArrayBuffer is unavailable: the page needs COOP: same-origin and COEP: require-corp`],hint:`Serve this page with Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp (pnpm run dev does both), then open it again.`},!0),z(T,`failed`);return}z(T,`booting`),z(ie,null),z(ae,[],!0),z(oe,null),Te(`gex: Debian tree store "${Xa}" (installs persist)`);try{let e=await so({wisp:i.net===!1?null:i.wisp?i.wisp[0]??null:void 0,events:{onLog:Te,onProgress:(e,t,n)=>{z(oe,{loaded:t,total:n},!0)}}});z(se,e,!0),z(ce,e.arch(),!0),z(T,`running`),Te(`gex machine running (${e.describe().phase}, arch ${K(ce)??`?`})`),await De()}catch(e){let t=e instanceof Za?e:null;z(ie,{message:D(e),problems:t?.problems??[],hint:t?.hint},!0),z(T,`failed`),Te(`gex failed: ${D(e)}`)}}},De=async()=>{let e=K(se);if(!(!e||K(T)!==`running`))try{let t=await e.shell({cols:120,rows:32,cwd:`/root`});z(le,t,!0),z(ue,!0),t.exited.then(({code:e,signal:t})=>{z(ue,!1),Te(`gex shell ended (code ${e}${t?`, ${t}`:``})`)}).catch(()=>{})}catch(e){Te(`gex shell: ${D(e)}`)}},Oe=async()=>{z(c,`booting`),z(d,null),z(f,null),z(u,null),z(p,!1),z(m,!1),z(l,a(),!0),z(h,[{id:r,title:`Booting unkernel`,kind:`task`,running:!0,started:!0,failed:!1,collapsed:!0,lines:[]},{id:n,title:`unkernel`,kind:`terminal`,running:!0,started:!0,failed:!1,collapsed:!1,lines:[]}],!0),z(_,n),z(g,!1),z(y,!1),z(v,null),z(w,!1),z(ee,{},!0),z(te,null),z(ne,null);for(let e of pe.values())try{e.kill()}catch{}pe.clear(),E=null,de=null,z(fe,null);try{O(await La({config:i,events:{onStep:e=>{z(l,{...K(l),[e.id]:{state:e.state,detail:e.detail,ms:e.ms??K(l)[e.id]?.ms}},!0)},onLog:e=>k(r,`stdout`,e.endsWith(`
`)?e:`${e}\n`),onConsole:e=>k(n,`stdout`,e),onDisplay:e=>{z(v,e,!0),e?Re():K(c)===`running`&&z(y,!1)}}}))}catch(e){let t=e instanceof ka;z(c,`error`),z(d,{title:t?`unkernel did not boot`:`Something went wrong booting unkernel`,message:D(e),problems:t?e.problems:[],hint:t?e.hint:void 0},!0),je(r,!0,`\nBoot failed: ${D(e)}\n`),z(h,K(h).map(e=>e.id===n?{...e,running:!1,lines:[...e.lines,{stream:`system`,text:`
The machine did not start. Open the Tasks tab for the log, or press Try again.
`}].slice(-1200)}:e),!0)}},O=e=>{E=e.vm,de=e.sdk,z(fe,e.distroName,!0),z(u,{ms:e.bootMs,distro:e.distroName,memoryMiB:e.memoryMiB,dataDisk:e.dataDisk},!0),z(c,`running`),z(h,K(h).map(t=>t.id===n?{...t,title:o(e.distroName)}:t),!0),je(r,!1,`
Boot complete.
`),z(_,n),e.distroName&&(async()=>{try{if(await Se())return;await ya(e.vm,e=>k(r,`stdout`,e.endsWith(`
`)?e:`${e}\n`)),z(ee,await ba(e.vm)??{},!0)}catch(e){z(ne,`Writing the app catalog failed: ${D(e)}`)}})(),t.appWindow.setTimeout(()=>{z(p,!0),z(g,!0),t.appWindow.setTimeout(A,80)},1500),t.appWindow.setTimeout(A,300),e.vm.exited.then(e=>ke(e)),t.appWindow.setTimeout(()=>{t.appWindow.document.querySelector(`[data-terminal-id="${n}"]`)?.focus({preventScroll:!0})},1600)},ke=e=>{if(K(c)===`running`){z(c,`off`),z(f,e,!0),z(y,!1),z(v,null);for(let e of pe.values())try{e.kill()}catch{}pe.clear(),z(w,!1),z(ee,{},!0),z(h,K(h).map(t=>t.id===n?{...t,running:!1,lines:[...t.lines,{stream:`system`,text:`\nMachine powered off (${e.kind}${e.code?`, code ${e.code}`:``}${e.reason?`: ${e.reason}`:``}). Press Power on to boot back into it — your changes are on the data disk.\n`}].slice(-1200)}:t.kind===`terminal`&&t.running?{...t,running:!1,lines:[...t.lines,{stream:`system`,text:`
The machine powered off.
`}].slice(-1200)}:t),!0)}},Ae=async()=>{E&&=(await Ba(E),null),await Oe()},k=(e,t,n)=>{z(h,K(h).map(r=>r.id===e?{...r,lines:[...r.lines,{stream:t,text:n}].slice(-1200)}:r),!0)},je=(e,t,n)=>{z(h,K(h).map(r=>r.id===e?{...r,running:!1,failed:t,collapsed:!0,lines:[...r.lines,{stream:`system`,text:n}].slice(-1200)}:r),!0)},Me=(e,t)=>{if(e===n){E?.write(t);return}let r=pe.get(e);r&&r.write(t).catch(t=>k(e,`stderr`,D(t)))},Ne=async()=>{if(!E||K(c)!==`running`||be()>=9)return;let e=`shell-${Date.now()}`,n=be()+1;z(h,[...K(h),{id:e,title:`Shell ${n}`,kind:`terminal`,running:!0,started:!0,failed:!1,collapsed:!1,lines:[]}],!0),z(_,e),z(g,!0);try{let n=await E.spawn();pe.set(e,n),Pe(e,n),t.appWindow.setTimeout(A,50)}catch(t){je(e,!0,`\nCould not start the shell: ${D(t)}\n`)}},Pe=async(e,t)=>{let n=new TextDecoder;try{let r=t.output.getReader();for(;;){let{done:t,value:i}=await r.read();if(t)break;if(i&&i.length){let t=n.decode(i,{stream:!0});t&&k(e,`stdout`,t)}}let i=n.decode();i&&k(e,`stdout`,i)}catch(t){k(e,`stderr`,`\n${D(t)}\n`)}let r=`
Shell exited.
`,i=!1;try{await t.ended}catch(e){r=`\nShell failed: ${D(e)}\n`,i=!0}pe.delete(e),z(h,K(h).map(t=>t.id===e?{...t,running:!1,failed:i,lines:[...t.lines,{stream:`system`,text:r}].slice(-1200)}:t),!0)},Fe=e=>{if(e===n)return;let t=pe.get(e);if(pe.delete(e),t)try{t.kill()}catch{}z(h,K(h).filter(t=>t.id!==e),!0),K(_)===e&&z(_,n)},Ie=e=>{z(_,e,!0),z(g,!0),t.appWindow.setTimeout(A,60)},Le=e=>{z(h,K(h).map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t),!0)},A=()=>{let e=t.appWindow.document.querySelector(`[data-terminal-id="${K(_)}"]`),r=132,i=34;if(e&&e.clientWidth>0&&e.clientHeight>0){let n=t.appWindow.getComputedStyle(e),a=parseFloat(n.fontSize)||14,o=a*.6,s=parseFloat(n.lineHeight)||a*1.3;r=Math.max(20,Math.min(400,Math.floor((e.clientWidth-24)/o))),i=Math.max(5,Math.min(200,Math.floor((e.clientHeight-16)/s)))}K(_)===n?E?.resize(r,i):pe.get(K(_))?.resize(r,i)};Kn(()=>{let e=()=>{K(g)&&A()};return t.appWindow.addEventListener(`resize`,e),()=>t.appWindow.removeEventListener(`resize`,e)}),Kn(()=>{let e=()=>{E?.sync({timeout:3e3}).catch(()=>{})};return t.appWindow.addEventListener(`pagehide`,e),()=>t.appWindow.removeEventListener(`pagehide`,e)}),Kn(()=>{he||(he=!0,Oe())});let Re=()=>{K(b).x<0&&z(b,{x:Math.max(16,t.appWindow.innerWidth-560),y:24},!0),z(m,!1),z(y,!0)},j=()=>{K(y)?z(y,!1):Re()},M=e=>{e.target.closest(`button`)||(C={dx:e.clientX-K(b).x,dy:e.clientY-K(b).y},e.currentTarget.setPointerCapture(e.pointerId))},ze=e=>{C&&z(b,{x:Math.min(Math.max(0,e.clientX-C.dx),Math.max(0,t.appWindow.innerWidth-120)),y:Math.min(Math.max(0,e.clientY-C.dy),Math.max(0,t.appWindow.innerHeight-60))},!0)},Ve=e=>{if(!C)return;C=void 0;let t=e.currentTarget;t.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture(e.pointerId)},He=e=>{let t=de?.domButtonToLinux?.(e);if(t!==void 0)return t;let n=de?.BTN_LEFT??272,r=de?.BTN_MIDDLE??274,i=de?.BTN_RIGHT??273;return e===0?n:e===1?r:e===2?i:e===3?275:276},Ue=e=>{let t=E?.evdev;if(!t||!K(v))return;let n=de?.DOM_CODE_TO_LINUX?.[e.code];if(n===void 0)return;let r=e.type===`keydown`;t.key(n,r)&&e.preventDefault()},We=e=>{let t=E?.evdev;if(!t?.mouseOpen||!K(v))return;let n=e.currentTarget.getBoundingClientRect();if(!n.width||!n.height)return;let r=(e.clientX-n.left)/n.width*K(v).width,i=(e.clientY-n.top)/n.height*K(v).height;t.moveTo(Math.round(r),Math.round(i))},Ge=e=>{let t=E?.evdev;!t||!K(v)||(e.currentTarget.focus({preventScroll:!0}),t.button(He(e.button),!0)&&e.preventDefault())},Ke=e=>{let t=E?.evdev;!t?.mouseOpen||!K(v)||t.button(He(e.button),!1)},qe=e=>{let t=E?.evdev;!t?.mouseOpen||!K(v)||t.wheel(e.deltaY<0?1:-1)&&e.preventDefault()},Je=()=>{E?.evdev?.releaseAll()};Kn(()=>{if(!K(y)||K(c)!==`running`)return;let e=!1,n=0,r=()=>{e||(Ye(),n=t.appWindow.requestAnimationFrame(r))};return n=t.appWindow.requestAnimationFrame(r),()=>{e=!0,t.appWindow.cancelAnimationFrame(n)}});let Ye=()=>{let e=K(S);if(!e||!E||K(x))return;let r=E.frame();if(!r)return;let i=e.getContext(`2d`);if(!i)return;if(e.width!==r.width||e.height!==r.height||!me||me.width!==r.width||me.height!==r.height){e.width=r.width,e.height=r.height;let n=t.appWindow.ImageData;me=new n(r.width,r.height)}let a=me;if(a)try{a.data.set(r.data),i.putImageData(a,0,0)}catch(e){z(x,!0),k(n,`system`,`\nDisplay: could not draw the framebuffer (${D(e)}).\n`)}};var P=Ho(),Xe=V(Nn(P),2);let Ze;var Qe=B(Xe),$e=e=>{var t=mo(),n=V(B(t),4);li(n,21,()=>K(ge),e=>e.id,(e,t)=>{var n=fo(),r=B(n),i=B(r),a=e=>{Y(e,$r(`[\xA0\xA0]`))},o=e=>{var t=co();H(()=>Q(t,`src`,Gi)),Y(e,t)},s=e=>{Y(e,$r(`[\xA0OK\xA0]`))},c=e=>{Y(e,$r(`[warn]`))},l=e=>{Y(e,$r(`[FAIL]`))};Z(i,e=>{K(t).state===`pending`?e(a):K(t).state===`active`?e(o,1):K(t).state===`ok`?e(s,2):K(t).state===`warn`?e(c,3):e(l,-1)}),N(r);var u=V(r,2),d=B(u,!0);N(u);var f=V(u,2),p=e=>{var n=lo(),r=B(n,!0);N(n),H(()=>X(r,K(t).detail)),Y(e,n)};Z(f,e=>{K(t).detail&&e(p)});var m=V(f,2),h=e=>{var n=uo(),r=B(n,!0);N(n),H(e=>X(r,e),[()=>ye(K(t).ms)]),Y(e,n)};Z(m,e=>{K(t).ms!==void 0&&K(t).state!==`pending`&&K(t).state!==`active`&&e(h)}),N(n),H(()=>{Q(n,`data-state`,K(t).state),X(d,K(t).label)}),Y(e,n)}),N(n);var r=V(n,2),i=e=>{var t=po(),n=B(t);n.textContent=` ▀▄▀▀
▄▀▀▀▀▀▄
█▀▀██▀▀█
▀▀▀▀▀▀▀▀`;var r=V(n,2),i=B(r),a=B(i);N(i);var s=V(i,2),c=B(s);N(s),Be(2),N(r),N(t),H((e,t)=>{X(a,`Booted in ${e??``} s`),X(c,`${t??``} · ${K(u).memoryMiB??``} MiB ·
              ${K(u).dataDisk?`disk saved`:`no data disk`}`)},[()=>(K(u).ms/1e3).toFixed(2),()=>o(K(u).distro)]),Y(e,t)};Z(r,e=>{K(c)===`running`&&K(u)&&e(i)}),N(t),Y(e,t)};Z(Qe,e=>{(K(c)===`booting`||K(c)===`running`&&!K(p))&&e($e)}),N(Xe);var et=V(Xe,2),rt=e=>{var t=go(),n=B(t),r=V(B(n),2),i=e=>{var t=ho(),n=B(t,!0);N(t),H(()=>X(n,K(f).kind===`halt`?`The guest shut down cleanly.`:`The kernel ended (${K(f).kind}${K(f).code?`, code ${K(f).code}`:``})${K(f).reason?`: ${K(f).reason}`:``}.`)),Y(e,t)};Z(r,e=>{K(f)&&e(i)});var a=V(r,4);N(n),N(t),q(`click`,a,()=>void Ae()),Y(e,t)};Z(et,e=>{K(c)===`off`&&e(rt)});var it=V(et,2),at=e=>{var t=bo(),n=B(t),r=B(n),i=B(r,!0);N(r);var a=V(r,2),o=B(a,!0);N(a);var s=V(a,2),c=e=>{var t=vo();li(t,21,()=>K(d).problems,ai,(e,t)=>{var n=_o(),r=B(n,!0);N(n),H(()=>X(r,K(t))),Y(e,n)}),N(t),Y(e,t)};Z(s,e=>{K(d).problems.length&&e(c)});var l=V(s,2),u=e=>{var t=yo(),n=B(t,!0);N(t),H(()=>X(n,K(d).hint)),Y(e,t)};Z(l,e=>{K(d).hint&&e(u)});var f=V(l,2);N(n),N(t),H(()=>{X(i,K(d).title),X(o,K(d).message)}),q(`click`,f,()=>void Oe()),Y(e,t)};Z(it,e=>{K(c)===`error`&&K(d)&&e(at)});var ot=V(it,2);oa(ot,{get terminals(){return K(h)},get open(){return K(g)},get activeTab(){return K(_)},onClose:()=>{z(g,!1)},onSelectTab:Ie,onToggleTask:Le,onNewTerminal:()=>void Ne(),onTabClose:Fe,onInput:Me});var st=V(ot,2),ct=e=>{var t=So();let n;var r=B(t),i=B(r),a=B(i);N(i);var o=V(i,2);N(r);var s=V(r,2),c=B(s);Hi(c,e=>z(S,e),()=>K(S));var l=V(c,2),u=e=>{Y(e,xo())};Z(l,e=>{K(v)||e(u)}),N(s),N(t),H(()=>{n=Di(t,``,n,{left:`${K(b).x??``}px`,top:`${K(b).y??``}px`}),X(a,`Display${K(v)?` · ${K(v).width}×${K(v).height}`:` · idle`}`)}),q(`pointerdown`,r,M),q(`pointermove`,r,ze),q(`pointerup`,r,Ve),Gr(`pointercancel`,r,Ve),q(`click`,o,()=>{z(y,!1)}),q(`keydown`,c,Ue),q(`keyup`,c,Ue),q(`pointermove`,c,We),q(`pointerdown`,c,Ge),q(`pointerup`,c,Ke),Gr(`wheel`,c,qe),Gr(`pointerleave`,c,Je),Y(e,t)};Z(st,e=>{K(y)&&e(ct)});var lt=V(st,2),ut=e=>{var t=Eo(),n=V(B(t),4),r=e=>{var t=Co(),n=B(t,!0);N(t),H(()=>X(n,K(ne))),Y(e,t)};Z(n,e=>{K(ne)&&e(r)});var a=V(n,2);li(a,21,()=>sa,e=>e.id,(e,t)=>{let n=Qt(()=>xe(K(t)));var r=To(),a=B(r),o=B(a),s=B(o,!0);N(o);var c=V(o,2),l=B(c),u=B(l,!0);N(l);var d=V(l,2),f=B(d,!0);N(d),N(c),N(a);var p=V(a,2),m=B(p,!0);N(p);var h=V(p,2),g=e=>{Y(e,wo())};Z(h,e=>{K(t).needsNet&&(i.net===!1||i.wisp&&i.wisp.length===0)&&e(g)});var _=V(h,2);N(r),H(e=>{Q(a,`title`,K(n)===`not installed`?`Install and run ${K(t).title}`:`Open ${K(t).title}`),X(s,e),X(u,K(t).title),Q(d,`data-state`,K(n)),X(f,K(n)===`installing`?`installing…`:K(n)===`not installed`?`not installed`:K(t).needsNet?`installs itself on first use`:`ready`),X(m,K(t).desc),Q(_,`title`,`Remove ${K(t).title}'s files from the machine (~/.apps/${K(t).id})`)},[()=>K(t).glyph??K(t).title.charAt(0)]),q(`click`,a,()=>void Ce(K(t))),q(`click`,_,()=>void we(K(t))),Y(e,r)}),N(a),N(t),Y(e,t)};Z(lt,e=>{K(w)&&e(ut)});var dt=V(lt,2),ft=e=>{var t=zo(),n=V(B(t),4),r=e=>{var t=Do();q(`click`,t,()=>void Ee()),Y(e,t)};Z(n,e=>{K(T)===`idle`&&e(r)});var a=V(n,2),o=e=>{var t=Oo(),n=V(B(t)),r=e=>{var t=$r();H((e,n)=>X(t,`${e??``} / ${n??``}`),[()=>ja(K(oe).loaded),()=>ja(K(oe).total)]),Y(e,t)};Z(n,e=>{K(oe)&&K(oe).total>0&&e(r)}),N(t),Y(e,t)};Z(a,e=>{K(T)===`booting`&&e(o)});var s=V(a,2),c=e=>{var t=Ao();li(t,21,()=>K(ae),e=>K(ae).indexOf(e),(e,t)=>{var n=ko(),r=B(n,!0);N(n),H(()=>X(r,K(t))),Y(e,n)}),N(t),Y(e,t)};Z(s,e=>{K(ae).length&&e(c)});var l=V(s,2),u=e=>{var t=Po(),n=Nn(t),r=B(n,!0);N(n);var i=V(n,2),a=e=>{var t=Mo();li(t,21,()=>K(ie).problems,ai,(e,t)=>{var n=jo(),r=B(n,!0);N(n),H(()=>X(r,K(t))),Y(e,n)}),N(t),Y(e,t)};Z(i,e=>{K(ie).problems.length&&e(a)});var o=V(i,2),s=e=>{var t=No(),n=B(t,!0);N(t),H(()=>X(n,K(ie).hint)),Y(e,t)};Z(o,e=>{K(ie).hint&&e(s)}),H(()=>X(r,K(ie).message)),Y(e,t)};Z(l,e=>{K(T)===`failed`&&K(ie)&&e(u)});var d=V(l,2),f=e=>{var t=Ro(),n=Nn(t),r=V(B(n),2),a=B(r);N(r);var o=V(r,4),s=B(o,!0);N(o);var c=V(o,4),l=B(c);N(c),N(n);var u=V(n,2),d=e=>{var t=Io(),n=Nn(t);Ua(B(n),{get pty(){return K(le).pty},get initial(){return K(le).initial},get running(){return K(ue)},onClose:()=>{z(le,null)}}),N(n);var r=V(n,2),i=e=>{var t=Fo();q(`click`,t,()=>void De()),Y(e,t)};Z(r,e=>{K(ue)||e(i)}),Y(e,t)},f=e=>{var t=Lo();q(`click`,t,()=>void De()),Y(e,t)};Z(u,e=>{K(le)?e(d):K(ue)===!1&&K(T)===`running`&&e(f,1)}),H(e=>{X(a,`gex ${e??``} · arch ${K(ce)??`?`??``} · Debian slim (trixie)`),X(s,i.net===!1||i.wisp&&i.wisp.length===0?`off (this machine booted without one)`:`Wisp ${i.wisp?.[0]??Ea[0]}`),X(l,`installs persist in this browser (OPFS store "${Xa??``}")`)},[()=>K(se).describe().phase]),Y(e,t)};Z(d,e=>{K(T)===`running`&&K(se)&&e(f)}),N(t),Y(e,t)};Z(dt,e=>{K(re)&&e(ft)});var F=V(dt,2),pt=e=>{var t=Bo(),n=V(B(t),2),r=V(B(n),2),i=B(r),a=V(i),s=e=>{Y(e,$r(`(Alpine Linux 3.24, aarch64)`))},c=e=>{Y(e,$r(`(the kernel's base shell, busybox)`))};Z(a,e=>{K(fe)?e(s):e(c,-1)}),N(r);var l=V(r,4),d=B(l);N(l);var f=V(l,4),p=B(f);N(f);var m=V(f,4),h=B(m);N(m);var g=V(m,4),_=B(g,!0);N(g);var v=V(g,8),y=B(v,!0);N(v),N(n),Be(2),N(t),H((e,t,n)=>{X(i,`${e??``} `),X(d,`unkernel 0.3.0-261202-b033dc7 · wasm with JSPI`),X(p,`${K(u)?.memoryMiB??`?`??``} MiB`),X(h,`read-only image + overlay${K(u)?.dataDisk?`; changes on /data, saved in this browser`:`; no data disk: changes are temporary`}`),X(_,t),X(y,n)},[()=>o(K(fe)),()=>K(ve)(),()=>K(u)?`${(K(u).ms/1e3).toFixed(2)} s`:`—`]),Y(e,t)};Z(F,e=>{K(m)&&e(pt)});var mt=V(F,2);let ht;var gt=B(mt),_t=B(gt);let vt;var I=V(_t,2);let yt;var L=V(I,2);let bt;var xt=V(L,2);let St;var Ct=V(xt,2);let wt;var Tt=B(Ct),Et=B(Tt,!0);N(Tt),N(Ct);var Dt=V(Ct,2),Ot=e=>{var t=Vo();H(()=>Q(t,`title`,K(c)===`off`?`Boot the machine again`:`Try booting again`)),q(`click`,t,()=>void(K(c)===`off`?Ae():Oe())),Y(e,t)};Z(Dt,e=>{(K(c)===`off`||K(c)===`error`)&&e(Ot)}),N(gt),N(mt),H(e=>{Ze=Ti(Xe,1,`boot-screen svelte-1ywbbn9`,null,Ze,{gone:K(p)||K(c)===`off`||K(c)===`error`}),ht=Ti(mt,1,`bar-anchor svelte-1ywbbn9`,null,ht,{"force-expand":K(c)===`booting`}),vt=Ti(_t,1,`app-entry m3-layer svelte-1ywbbn9`,null,vt,{alive:K(g)||K(h).length>0}),yt=Ti(I,1,`app-entry m3-layer svelte-1ywbbn9`,null,yt,e),Q(I,`aria-expanded`,K(w)),bt=Ti(L,1,`app-entry m3-layer svelte-1ywbbn9`,null,bt,{alive:K(T)===`running`||K(re)}),Q(L,`aria-expanded`,K(re)),St=Ti(xt,1,`app-entry m3-layer svelte-1ywbbn9`,null,St,{alive:K(v)!==null}),wt=Ti(Ct,1,`app-entry m3-layer svelte-1ywbbn9`,null,wt,{alive:K(c)===`running`}),Q(Ct,`aria-expanded`,K(m)),X(Et,K(_e))},[()=>({alive:K(w)||sa.some(e=>K(h).some(t=>t.id===`app-${e.id}`&&t.running))})]),q(`click`,_t,()=>{z(g,!K(g)),K(g)&&t.appWindow.setTimeout(A,60)}),q(`click`,I,()=>{z(w,!K(w)),K(w)&&(z(m,!1),Se())}),q(`click`,L,()=>{z(re,!K(re)),K(re)&&(z(w,!1),z(m,!1),z(y,!1))}),q(`click`,xt,j),q(`click`,Ct,()=>{z(m,!K(m)),K(m)&&(z(y,!1),z(w,!1))}),Y(e,P),nt()}Kr([`click`,`pointerdown`,`pointermove`,`pointerup`,`keydown`,`keyup`]);const Go=e=>{let{document:t,HTMLButtonElement:n,HTMLInputElement:r,HTMLLabelElement:i}=e,a=[],o=[],s=e=>{if(e instanceof n&&e.disabled||e instanceof r&&e.disabled)return!1;if(e instanceof i){let t=e.control;if(t instanceof r&&t.disabled)return!1}return!0},c=(n,r,i,a,o)=>{if(e.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let s=Math.hypot(Math.max(r,a-r),Math.max(i,o-i))*2.5,c=Math.max(Math.min(Math.log(s)*50,600),200),l=t.createElementNS(`http://www.w3.org/2000/svg`,`radialGradient`);l.id=`ripple-${Date.now()}-${Math.random().toString(36).slice(2)}`;for(let{offset:e,opacity:n}of[{offset:`0%`,opacity:`0.12`},{offset:`70%`,opacity:`0.12`},{offset:`100%`,opacity:`0`}]){let r=t.createElementNS(`http://www.w3.org/2000/svg`,`stop`);r.setAttribute(`offset`,e),r.setAttribute(`stop-color`,`currentColor`),r.setAttribute(`stop-opacity`,n),l.appendChild(r)}let u=t.createElementNS(`http://www.w3.org/2000/svg`,`circle`);u.setAttribute(`cx`,`${r}`),u.setAttribute(`cy`,`${i}`),u.setAttribute(`r`,`0`),u.setAttribute(`fill`,`url(#${l.id})`);let d=t.createElementNS(`http://www.w3.org/2000/svg`,`animate`);d.setAttribute(`attributeName`,`r`),d.setAttribute(`from`,`0`),d.setAttribute(`to`,`${s/2}`),d.setAttribute(`dur`,`${c}ms`),d.setAttribute(`fill`,`freeze`),d.setAttribute(`calcMode`,`spline`),d.setAttribute(`keySplines`,`0.4 0, 0.2 1`),u.appendChild(d);let f=t.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return f.classList.add(`active-ripple`),f.style.cssText=[`position: absolute`,`inset: 0`,`width: 100%`,`height: 100%`,`overflow: hidden`,`border-radius: inherit`,`pointer-events: none`].join(`;`),f.appendChild(l),f.appendChild(u),n.appendChild(f),()=>{let n=t.createElementNS(`http://www.w3.org/2000/svg`,`animate`);n.setAttribute(`attributeName`,`opacity`),n.setAttribute(`from`,`1`),n.setAttribute(`to`,`0`),n.setAttribute(`dur`,`800ms`),n.setAttribute(`fill`,`freeze`),n.setAttribute(`calcMode`,`spline`),n.setAttribute(`keySplines`,`0.4 0, 0.2 1`),u.appendChild(n),n.beginElement(),e.setTimeout(()=>f.remove(),800)}};t.documentElement.classList.add(`js`),t.addEventListener(`pointerdown`,e=>{if(e.button!==0)return;let t=e.target?.closest(`.m3-layer`);if(!t||!s(t))return;let n=t.getBoundingClientRect(),r=c(t,e.clientX-n.left,e.clientY-n.top,n.width,n.height);r&&a.push(r)});let l=()=>{for(let e of a)e();a.length=0};t.addEventListener(`pointerup`,l),t.addEventListener(`dragend`,l),t.addEventListener(`keydown`,e=>{if(e.repeat)return;let t=e.target?.closest(`.m3-layer`);if(!t||!s(t)||!(e.key===`Enter`||e.key===` `&&t.tagName===`BUTTON`))return;let n=t.getBoundingClientRect(),r=c(t,n.width/2,n.height/2,n.width,n.height);r&&o.push(r)}),t.addEventListener(`keyup`,()=>{for(let e of o)e();o.length=0})},Ko=(n,r,i)=>{let{document:a}=r;a.title=`New Tab`;let o=a.createElement(`style`);o.textContent=e+t,a.head.appendChild(o),Go(r),ei(Wo,{target:a.body,props:{uid:n,appWindow:r,session:i}})};export{e as n,Ko as t};