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
`,t=`body {
  grid-template-rows: 1fr auto;
  place-items: center;
  height: 100dvh;
  display: grid;
}

body > button {
  border-radius: 6rem;
  height: 6rem;
  padding-inline: 1rem;
  transition: background-color .2s, color .2s;
  display: flex;

  &:enabled {
    background-color: var(--m3c-secondary-container);
    color: var(--m3c-on-secondary-container);
    cursor: pointer;
  }
}

body > a {
  border: solid 1px var(--m3c-outline-variant);
  height: 2rem;
  color: var(--m3c-on-surface-variant);
  border-radius: 2rem;
  align-items: center;
  margin: .5rem;
  padding-inline: 1rem;
  font-size: .75rem;
  display: flex;

  & > span {
    color: var(--m3c-primary);
    align-items: center;
    gap: .1em;
    margin-left: .4em;
    display: flex;
  }

  & > u {
    margin-left: .4em;
  }
}
`,n=`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 32 16"
  style="color-scheme: light dark; overflow: visible"
>
  <style>
    .codehs-logo {
      animation: codehs-logo 3.6s ease-in-out forwards;
      transform-origin: 8px 8px;
    }

    .cod-logo {
      animation: cod-logo 3.6s cubic-bezier(.2, .8, .2, 1) forwards;
      opacity: 0;
      transform: scale(.38);
      transform-box: fill-box;
      transform-origin: center;
    }

    .loader-text {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 7px;
      font-weight: 700;
      letter-spacing: 0;
      animation: text 3.6s ease-in-out forwards;
    }

    .removed-text {
      animation: removed-text 3.6s ease-in-out forwards;
    }

    @keyframes codehs-logo {
      0%, 30% { opacity: 1; transform: scale(1); }
      55%, 100% { opacity: 0; transform: scale(.7); }
    }

    @keyframes cod-logo {
      0%, 25% { opacity: 0; transform: scale(.3); }
      58%, 100% { opacity: 1; transform: scale(1); }
    }

    @keyframes text {
      0%, 32% { fill: light-dark(#015189, #8ed8ff); }
      58%, 100% { fill: currentColor; }
    }

    @keyframes removed-text {
      0%, 32% { opacity: 1 }
      58%, 100% { opacity: 0 }
    }
  </style>

  <g class="codehs-logo">
    <path fill="none" stroke="light-dark(#24a9e0, #8ed8ff)" stroke-linejoin="round" stroke-width=".64" d="M1.8 1.15h12.55v9.45H1.8z" />
    <path fill="light-dark(#24a9e0, #8ed8ff)" d="M2.4 14.8c-.17-.09-.18-.12-.19-.66v-.48l.12-.68c.06-.38.13-.7.14-.74s.05-.08.08-.1l.07-.07h1.43l1.43-.01.01-.15c.03-.23.11-.53.2-.76l.1-.23h4.57l.08.2c.1.22.19.55.21.78l.02.16h1.4c1.37 0 1.4 0 1.48.05q.09.05.11.12a9 9 0 0 1 .25 1.85c0 .57 0 .62-.13.7-.07.05-.21.05-5.68.05-5.32 0-5.62 0-5.7-.03m10.87-.73v-.13H2.87l-.02.1v.12c.02.03.8.04 5.22.04h5.2Zm-.1-1.07-.06-.29H3.02l-.04.24-.05.3-.02.05h10.3Zm-3.15-.99c0-.1-.08-.4-.14-.56l-.18-.33-.1-.2H6.55l-.07.13a2 2 0 0 0-.35.89l-.02.12h1.95c1.95 0 1.95 0 1.95-.05" />
    <path fill="none" stroke="light-dark(#24a9e0, #8ed8ff)" stroke-linejoin="round" stroke-width=".64" d="M2.93 2.34h10.28v7.1H2.93z" />
    <rect x="3.964" y="3.276" width="6.006" height=".95" rx=".054" fill="light-dark(#015189, #8ed8ff)" />
    <rect x="10.588" y="3.276" width="1.591" height=".95" rx=".054" fill="light-dark(#005ba7, #7ccfff)" />
    <rect x="3.964" y="4.7" width="1.591" height=".95" rx=".054" fill="light-dark(#005ba7, #7ccfff)" />
    <rect x="6.172" y="4.7" width="1.591" height=".95" rx=".054" fill="light-dark(#2273b9, #9edfff)" />
    <rect x="8.38" y="4.7" width="3.798" height=".95" rx=".054" fill="light-dark(#1899d5, #aee7ff)" />
    <rect x="3.964" y="6.125" width="3.798" height=".95" rx=".054" fill="light-dark(#24a9e0, #b7ecff)" />
    <rect x="8.38" y="6.125" width="1.591" height=".95" rx=".054" fill="light-dark(#5facde, #c8f1ff)" />
    <rect x="10.588" y="6.125" width="1.591" height=".95" rx=".054" fill="light-dark(#5facde, #c8f1ff)" />
    <rect x="3.964" y="7.549" width="1.591" height=".95" rx=".054" fill="light-dark(#61b6e5, #d7f5ff)" />
    <rect x="6.172" y="7.549" width="3.798" height=".95" rx=".054" fill="light-dark(#8ec6e8, #e4f9ff)" />
    <rect x="10.588" y="7.549" width="1.591" height=".95" rx=".054" fill="light-dark(#8ec6e8, #e4f9ff)" />
  </g>

  <g class="cod-logo" shape-rendering="crispEdges">
    <path fill="#c6a271" d="M11 1h1v1H11zM12 3h1v1H12zM10 4h1v1H10zM8 5h1v1H8zM10 5h1v1H10zM6 6h2v1H6zM9 6h1v1H9zM6 7h1v1H6zM8 7h1v1H8zM4 8h2v1H4zM9 8h1v1H9zM5 9h1v1H5zM8 9h1v1H8zM3 10h2v1H3zM6 10h1v1H6zM4 11h1v1H4zM6 11h1v1H6zM3 12h3v1H3z" />
    <path fill="#b18953" d="M12 1h1v1H12zM13 3h1v1H13zM5 4h2v1H5zM11 4h2v1H11zM4 5h1v1H4zM9 5h1v1H9zM4 6h1v1H4zM8 6h1v1H8zM10 6h1v1H10zM5 7h1v1H5zM7 7h1v1H7zM9 7h1v1H9zM6 8h1v1H6zM7 10h1v1H7zM5 11h1v1H5zM3 13h2v1H3z" />
    <path fill="#d6c5ad" d="M11 2h2v1H11zM10 3h2v1H10zM5 5h2v1H5zM5 6h1v1H5zM7 8h2v1H7zM6 9h2v1H6z" />
    <path fill="#986d4e" d="M13 2h1v1H13zM14 3h1v1H14zM8 4h2v1H8zM13 4h2v1H13zM7 5h1v1H7zM11 5h2v1H11zM4 7h1v1H4zM10 7h1v1H10zM3 8h1v1H3zM10 8h1v1H10zM3 9h2v1H3zM9 9h1v1H9zM2 10h1v1H2zM5 10h1v1H5zM8 10h2v1H8zM2 11h1v1H2zM7 11h2v1H7zM2 12h1v1H2zM6 12h2v1H6zM5 13h1v1H5z" />
    <path fill="#6b442b" d="M13 5h2v1H13zM11 6h1v1H11zM11 7h1v1H11zM11 8h1v1H11zM10 9h1v1H10zM10 10h1v1H10zM9 11h1v1H9zM8 12h1v1H8zM2 13h1v1H2zM6 13h2v1H6zM3 14h3v1H3z" />
    <path fill="#000" d="M3 11h1v1H3z" />
  </g>

  <text class="loader-text" x="16" y="10.7"><tspan>Cod</tspan><tspan class="removed-text">eHS</tspan></text>
</svg>
`,r=`<svg viewBox="0 0 24 24" width="1em" height="1em" xmlns="http://www.w3.org/2000/svg">
  <path stroke="currentColor" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"
    d="M12 9 12 2 8.5 5.5M12 2l3.5 3.5M15 12 22 12 18.5 8.5M22 12l-3.5 3.5M9 12 2 12 5.5 8.5M2 12l3.5 3.5M12 15 12 22 15.5 18.5M12 22l-3.5-3.5" />
</svg>
`,i=`:root {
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
`;const a=globalThis.process?.env?.NODE_ENV;var o=a&&!a.toLowerCase().startsWith(`prod`),s=Array.isArray,c=Array.prototype.indexOf,l=Array.prototype.includes,u=Array.from,d=Object.defineProperty,f=Object.getOwnPropertyDescriptor,p=Object.getOwnPropertyDescriptors,m=Object.prototype,h=Array.prototype,g=Object.getPrototypeOf,_=Object.isExtensible;const v=()=>{};function y(e){for(var t=0;t<e.length;t++)e[t]()}function b(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}const x=1024,S=2048,C=4096,w=8192,ee=32768,te=1<<25,ne=65536,T=1<<25,re=65536,ie=1<<21,E=1<<23,ae=Symbol(`$state`),oe=Symbol(``),D=Symbol(`proxy path`),se=Symbol(`attributes`),ce=Symbol(`class`),le=Symbol(`style`),ue=Symbol(`text`),de=Symbol(`hmr anchor`),fe=new class extends Error{name=`StaleReactionError`;message="The reaction that called `getAbortSignal()` was re-run or destroyed"},pe=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`);function me(){if(o){let e=Error("async_derived_orphan\nCannot create a `$derived(...)` with an `await` expression outside of an effect tree\nhttps://svelte.dev/e/async_derived_orphan");throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/async_derived_orphan`)}function he(){if(o){let e=Error(`derived_references_self
A derived value cannot reference itself recursively
https://svelte.dev/e/derived_references_self`);throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/derived_references_self`)}function ge(e,t,n){if(o){let r=Error(`each_key_duplicate\n${n?`Keyed each block has duplicate key \`${n}\` at indexes ${e} and ${t}`:`Keyed each block has duplicate key at indexes ${e} and ${t}`}\nhttps://svelte.dev/e/each_key_duplicate`);throw r.name=`Svelte error`,r}else throw Error(`https://svelte.dev/e/each_key_duplicate`)}function _e(e,t,n){if(o){let r=Error(`each_key_volatile\nKeyed each block has key that is not idempotent — the key for item at index ${e} was \`${t}\` but is now \`${n}\`. Keys must be the same each time for a given item\nhttps://svelte.dev/e/each_key_volatile`);throw r.name=`Svelte error`,r}else throw Error(`https://svelte.dev/e/each_key_volatile`)}function ve(e){if(o){let t=Error(`effect_in_teardown\n\`${e}\` cannot be used inside an effect cleanup function\nhttps://svelte.dev/e/effect_in_teardown`);throw t.name=`Svelte error`,t}else throw Error(`https://svelte.dev/e/effect_in_teardown`)}function ye(){if(o){let e=Error(`effect_in_unowned_derived
Effect cannot be created inside a \`$derived\` value that was not itself created inside an effect
https://svelte.dev/e/effect_in_unowned_derived`);throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}function be(e){if(o){let t=Error(`effect_orphan\n\`${e}\` can only be used inside an effect (e.g. during component initialisation)\nhttps://svelte.dev/e/effect_orphan`);throw t.name=`Svelte error`,t}else throw Error(`https://svelte.dev/e/effect_orphan`)}function xe(){if(o){let e=Error(`effect_update_depth_exceeded
Maximum update depth exceeded. This typically indicates that an effect reads and writes the same piece of state
https://svelte.dev/e/effect_update_depth_exceeded`);throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function Se(e){if(o){let t=Error(`rune_outside_svelte\nThe \`${e}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files\nhttps://svelte.dev/e/rune_outside_svelte`);throw t.name=`Svelte error`,t}else throw Error(`https://svelte.dev/e/rune_outside_svelte`)}function Ce(){if(o){let e=Error("state_descriptors_fixed\nProperty descriptors defined on `$state` objects must contain `value` and always be `enumerable`, `configurable` and `writable`.\nhttps://svelte.dev/e/state_descriptors_fixed");throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}function we(){if(o){let e=Error(`state_prototype_fixed
Cannot set prototype of \`$state\` object
https://svelte.dev/e/state_prototype_fixed`);throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/state_prototype_fixed`)}function Te(){if(o){let e=Error("state_unsafe_mutation\nUpdating state inside `$derived(...)`, `$inspect(...)` or a template expression is forbidden. If the value should not be reactive, declare it without `$state`\nhttps://svelte.dev/e/state_unsafe_mutation");throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}function Ee(){if(o){let e=Error("svelte_boundary_reset_onerror\nA `<svelte:boundary>` `reset` function cannot be called while an error is still being handled\nhttps://svelte.dev/e/svelte_boundary_reset_onerror");throw e.name=`Svelte error`,e}else throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}const De={},O=Symbol(`uninitialized`),Oe=Symbol(`filename`);var ke=`font-weight: bold`,Ae=`font-weight: normal`;function je(e){o?console.warn(`%c[svelte] await_reactivity_loss\n%cDetected reactivity loss when reading \`${e}\`. This happens when state is read in an async function after an earlier \`await\`\nhttps://svelte.dev/e/await_reactivity_loss`,ke,Ae):console.warn(`https://svelte.dev/e/await_reactivity_loss`)}function Me(e,t){o?console.warn(`%c[svelte] await_waterfall\n%cAn async derived, \`${e}\` (${t}) was not read immediately after it resolved. This often indicates an unnecessary waterfall, which can slow down your app\nhttps://svelte.dev/e/await_waterfall`,ke,Ae):console.warn(`https://svelte.dev/e/await_waterfall`)}function Ne(){o?console.warn(`%c[svelte] derived_inert
%cReading a derived belonging to a now-destroyed effect may result in stale values
https://svelte.dev/e/derived_inert`,ke,Ae):console.warn(`https://svelte.dev/e/derived_inert`)}function Pe(e,t,n){o?console.warn(`%c[svelte] hydration_attribute_changed\n%cThe \`${e}\` attribute on \`${t}\` changed its value between server and client renders. The client value, \`${n}\`, will be ignored in favour of the server value\nhttps://svelte.dev/e/hydration_attribute_changed`,ke,Ae):console.warn(`https://svelte.dev/e/hydration_attribute_changed`)}function Fe(e){o?console.warn(`%c[svelte] hydration_mismatch\n%c${e?`Hydration failed because the initial UI does not match what was rendered on the server. The error occurred near ${e}`:`Hydration failed because the initial UI does not match what was rendered on the server`}\nhttps://svelte.dev/e/hydration_mismatch`,ke,Ae):console.warn(`https://svelte.dev/e/hydration_mismatch`)}function Ie(e){o?console.warn(`%c[svelte] state_proxy_equality_mismatch\n%cReactive \`$state(...)\` proxies and the values they proxy have different identities. Because of this, comparisons with \`${e}\` will produce unexpected results\nhttps://svelte.dev/e/state_proxy_equality_mismatch`,ke,Ae):console.warn(`https://svelte.dev/e/state_proxy_equality_mismatch`)}function Le(){o?console.warn("%c[svelte] svelte_boundary_reset_noop\n%cA `<svelte:boundary>` `reset` function only resets the boundary the first time it is called\nhttps://svelte.dev/e/svelte_boundary_reset_noop",ke,Ae):console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`)}let k=!1;function Re(e){k=e}let A;function j(e){if(e===null)throw Fe(),De;return A=e}function ze(){return j(jn(A))}function M(e){if(k){if(jn(A)!==null)throw Fe(),De;A=e}}function Be(e=1){if(k){for(var t=e,n=A;t--;)n=jn(n);A=n}}function Ve(e=!0){for(var t=0,n=A;;){if(n.nodeType===8){var r=n.data;if(r===`]`){if(t===0)return n;--t}else (r===`[`||r===`[!`||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=jn(n);e&&n.remove(),n=i}}function He(e){if(!e||e.nodeType!==8)throw Fe(),De;return e.data}function Ue(e){return e===this.v}function We(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}function Ge(e){return!We(e,this.v)}function Ke(e,t){return e.label=t,qe(e.v,t),e}function qe(e,t){return e?.[D]?.(t),e}function Je(e){let t=Error(),n=Ye();return n.length===0?null:(n.unshift(`
`),d(t,`stack`,{value:n.join(`
`)}),d(t,`name`,{value:e}),t)}function Ye(){let e=Error.stackTraceLimit;Error.stackTraceLimit=1/0;let t=Error().stack;if(Error.stackTraceLimit=e,!t)return[];let n=t.split(`
`),r=[];for(let e=0;e<n.length;e++){let t=n[e],i=t.replaceAll(`\\`,`/`);if(t.trim()!==`Error`){if(t.includes(`validate_each_keys`))return[];i.includes(`svelte/src/internal`)||i.includes(`node_modules/.vite`)||r.push(t)}}return r}let N=null;function Xe(e){N=e}let Ze=null;function Qe(e){Ze=e}let $e=null;function et(e){$e=e}function tt(e,t=!1,n){N={p:N,i:!1,c:null,e:null,s:e,x:null,r:U,l:null},o&&(N.function=n,$e=n)}function nt(e){var t=N,n=t.e;if(n!==null){t.e=null;for(var r of n)Wn(r)}return e!==void 0&&(t.x=e),t.i=!0,N=t.p,o&&($e=N?.function??null),e??{}}function rt(){return!0}let it=[];function at(){var e=it;it=[],y(e)}function ot(e){if(it.length===0&&!bt){var t=it;queueMicrotask(()=>{t===it&&at()})}it.push(e)}function st(){for(;it.length>0;)at()}const ct=new WeakMap;function lt(e){var t=U;if(t===null)return H.f|=E,e;if(o&&e instanceof Error&&!ct.has(e)&&ct.set(e,dt(e,t)),!(t.f&32768)&&!(t.f&4))throw o&&!t.parent&&e instanceof Error&&ft(e),e;ut(e,t)}function ut(e,t){for(;t!==null;){if(t.f&128){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw o&&e instanceof Error&&ft(e),e}function dt(e,t){let n=f(e,`message`);if(!(n&&!n.configurable)){for(var r=Tn?`  `:`	`,i=`\n${r}in ${t.fn?.name||`<unknown>`}`,a=t.ctx;a!==null;)i+=`\n${r}in ${a.function?.[Oe].split(`/`).pop()}`,a=a.p;return{message:e.message+`\n${i}\n`,stack:e.stack?.split(`
`).filter(e=>!e.includes(`svelte/src/internal`)).join(`
`)}}}function ft(e){let t=ct.get(e);t&&(d(e,`message`,{value:t.message}),d(e,`stack`,{value:t.stack}))}function P(e,t){e.f=e.f&-7169|t}function pt(e){e.f&512||e.deps===null?P(e,x):P(e,C)}function mt(e){if(e!==null)for(let t of e)!(t.f&2)||!(t.f&65536)||(t.f^=re,mt(t.deps))}function ht(e,t,n){e.f&2048?t.add(e):e.f&4096&&n.add(e),mt(e.deps),P(e,x)}let gt=null,F=null,_t=null,vt=null,yt=null,bt=!1,xt=!1,St=null,Ct=null;var wt=0,Tt=new Set;let Et=1;var Dt=class e{id=Et++;#e=!1;linked=!0;#t=null;#n=null;async_deriveds=new Map;current=new Map;previous=new Map;unblocked=new Set;#r=new Set;#i=new Set;#a=new Set;#o=0;#s=new Map;#c=null;#l=[];#u=[];#d=new Set;#f=new Set;#p=new Map;#m=new Set;is_fork=!1;#h=!1;#g(){if(this.is_fork)return!0;for(let n of this.#s.keys()){for(var e=n,t=!1;e.parent!==null;){if(this.#p.has(e)){t=!0;break}e=e.parent}if(!t)return!0}return!1}skip_effect(e){this.#p.has(e)||this.#p.set(e,{d:[],m:[]}),this.#m.delete(e)}unskip_effect(e,t=e=>this.schedule(e)){var n=this.#p.get(e);if(n){this.#p.delete(e);for(var r of n.d)P(r,S),t(r);for(r of n.m)P(r,C),t(r)}this.#m.add(e)}#_(){if(this.#e=!0,wt++>1e3&&(this.#C(),kt()),o)for(let e of this.current.keys())Tt.add(e);if(!this.#g()){for(let e of this.#d)this.#f.delete(e),P(e,S),this.schedule(e);for(let e of this.#f)P(e,C),this.schedule(e)}let t=this.#l;this.#l=[],this.apply();var n=St=[],r=[],i=Ct=[];for(let e of t)try{this.#v(e,n,r)}catch(t){throw It(e),t}if(F=null,i.length>0){var a=e.ensure();for(let e of i)a.schedule(e)}if(St=null,Ct=null,this.#g()){this.#x(r),this.#x(n);for(let[e,t]of this.#p)Ft(e,t);i.length>0&&F.#_();return}let s=this.#y();if(s){s.#b(this);return}this.#d.clear(),this.#f.clear();for(let e of this.#r)e(this);this.#r.clear(),_t=this,jt(r),jt(n),_t=null,this.#c?.resolve();var c=F;if(this.linked&&this.#o===0&&this.#C(),this.#l.length>0){c===null&&(c=this,this.#S());let e=c;e.#l.push(...this.#l.filter(t=>!e.#l.includes(t)))}c!==null&&c.#_()}#v(e,t,n){e.f^=x;for(var r=e.first;r!==null;){var i=r.f,a=(i&96)!=0;if(!(a&&i&1024||i&8192||this.#p.has(r))&&r.fn!==null){a?r.f^=x:i&4?t.push(r):Sr(r)&&(i&16&&this.#f.add(r),Dr(r));var o=r.first;if(o!==null){r=o;continue}}for(;r!==null;){var s=r.next;if(s!==null){r=s;break}r=r.parent}}}#y(){for(var e=this.#t;e!==null;){if(!e.is_fork){for(let[t,[,n]]of this.current)if(e.current.has(t)&&!n)return e}e=e.#t}return null}#b(e){for(let[t,n]of e.current)!this.previous.has(t)&&e.previous.has(t)&&this.previous.set(t,e.previous.get(t)),this.current.set(t,n);for(let[t,n]of e.async_deriveds){let e=this.async_deriveds.get(t);e&&n.promise.then(e.resolve)}let t=e=>{var n=e.reactions;if(n!==null)for(let e of n){var r=e.f;if(r&2)t(e);else{var i=e;r&4194320&&!this.async_deriveds.has(i)&&(this.#f.delete(i),P(i,S),this.schedule(i))}}};for(let e of this.current.keys())t(e);this.oncommit(()=>e.discard()),e.#C(),F=this,this.#_()}#x(e){for(var t=0;t<e.length;t+=1)ht(e[t],this.#d,this.#f)}capture(e,t,n=!1){e.v!==O&&!this.previous.has(e)&&this.previous.set(e,e.v),e.f&8388608||(this.current.set(e,[t,n]),vt?.set(e,t)),this.is_fork||(e.v=t)}activate(){F=this}deactivate(){F=null,vt=null}flush(){try{o&&Tt.clear(),xt=!0,F=this,this.#_()}finally{if(wt=0,yt=null,St=null,Ct=null,xt=!1,F=null,vt=null,sn.clear(),o)for(let e of Tt)e.updated=null}}discard(){for(let e of this.#i)e(this);this.#i.clear(),this.#a.clear(),this.#C()}register_created_effect(e){this.#u.push(e)}increment(e,t){if(this.#o+=1,e){let e=this.#s.get(t)??0;this.#s.set(t,e+1)}}decrement(e,t){if(--this.#o,e){let e=this.#s.get(t)??0;e===1?this.#s.delete(t):this.#s.set(t,e-1)}this.#h||(this.#h=!0,ot(()=>{this.#h=!1,this.linked&&this.flush()}))}transfer_effects(e,t){for(let t of e)this.#d.add(t);for(let e of t)this.#f.add(e);e.clear(),t.clear()}oncommit(e){this.#r.add(e)}ondiscard(e){this.#i.add(e)}on_fork_commit(e){this.#a.add(e)}run_fork_commit_callbacks(){for(let e of this.#a)e(this);this.#a.clear()}settled(){return(this.#c??=b()).promise}static ensure(){if(F===null){let t=F=new e;t.#S(),!xt&&!bt&&ot(()=>{t.#e||t.flush()})}return F}apply(){vt=null}schedule(e){if(yt=e,e.b?.is_pending&&e.f&16777228&&!(e.f&32768)){e.b.defer_effect(e);return}for(var t=e;t.parent!==null;){t=t.parent;var n=t.f;if(St!==null&&t===U&&(H===null||!(H.f&2)))return;if(n&96){if(!(n&1024))return;t.f^=x}}this.#l.push(t)}#S(){gt===null?gt=this:(gt.#n=this,this.#t=gt),gt=this}#C(){var e=this.#t,t=this.#n;e===null||(e.#n=t),t===null?gt=e:t.#t=e,this.linked=!1}};function Ot(e){var t=bt;bt=!0;try{var n;for(e&&(F!==null&&!F.is_fork&&F.flush(),n=e());;){if(st(),F===null)return n;F.flush()}}finally{bt=t}}function kt(){if(o){var e=new Map;for(let n of F.current.keys())for(let[r,i]of n.updated??[]){var t=e.get(r);t||(t={error:i.error,count:0},e.set(r,t)),t.count+=i.count}for(let t of e.values())t.error&&console.error(t.error)}try{xe()}catch(e){o&&d(e,`stack`,{value:``}),ut(e,yt)}}let At=null;function jt(e){var t=e.length;if(t!==0){for(var n=0;n<t;){var r=e[n++];if(!(r.f&24576)&&Sr(r)&&(At=new Set,Dr(r),r.deps===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&tr(r),At?.size>0)){sn.clear();for(let e of At){if(e.f&24576)continue;let t=[e],n=e.parent;for(;n!==null;)At.has(n)&&(At.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||Dr(n)}}At.clear()}}At=null}}function Mt(e,t,n,r){if(!n.has(e)&&(n.add(e),e.reactions!==null))for(let i of e.reactions){let e=i.f;e&2?Mt(i,t,n,r):e&4194320&&!(e&2048)&&Nt(i,t,r)&&(P(i,S),Pt(i))}}function Nt(e,t,n){let r=n.get(e);if(r!==void 0)return r;if(e.deps!==null)for(let r of e.deps){if(l.call(t,r))return!0;if(r.f&2&&Nt(r,t,n))return n.set(r,!0),!0}return n.set(e,!1),!1}function Pt(e){F.schedule(e)}function Ft(e,t){if(!(e.f&32&&e.f&1024)){e.f&2048?t.d.push(e):e.f&4096&&t.m.push(e),P(e,x);for(var n=e.first;n!==null;)Ft(n,t),n=n.next}}function It(e){P(e,x);for(var t=e.first;t!==null;)It(t),t=t.next}function Lt(e){let t=0,n=dn(0),r;return o&&Ke(n,`createSubscriber version`),()=>{Vn()&&(K(n),Jn(()=>(t===0&&(r=jr(()=>e(()=>hn(n)))),t+=1,()=>{ot(()=>{--t,t===0&&(r?.(),r=void 0,hn(n))})})))}}var Rt=589824;function zt(e,t,n,r){new Bt(e,t,n,r)}var Bt=class{parent;is_pending=!1;transform_error;#e;#t=k?A:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;#l=0;#u=0;#d=!1;#f=new Set;#p=new Set;#m=null;#h=Lt(()=>(this.#m=dn(this.#l),o&&Ke(this.#m,`$effect.pending()`),()=>{this.#m=null}));constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=U;t.b=this,t.f|=128,n(e)},this.parent=U.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=Yn(()=>{if(k){let e=this.#t;ze();let t=e.data===`[!`;if(e.data.startsWith(`[?`)){let t=JSON.parse(e.data.slice(2));this.#_(t)}else t?this.#v():this.#g()}else this.#y()},Rt),k&&(this.#e=A)}#g(){try{this.#a=Xn(()=>this.#r(this.#e))}catch(e){this.error(e)}}#_(e){let t=this.#n.failed;t&&(this.#s=Xn(()=>{t(this.#e,()=>e,()=>()=>{})}))}#v(){let e=this.#n.pending;e&&(this.is_pending=!0,this.#o=Xn(()=>e(this.#e)),ot(()=>{var e=this.#c=document.createDocumentFragment(),t=kn();e.append(t),this.#a=this.#x(()=>Xn(()=>this.#r(t))),this.#u===0&&(this.#e.before(e),this.#c=null,nr(this.#o,()=>{this.#o=null}),this.#b(F))}))}#y(){try{if(this.is_pending=this.has_pending_snippet(),this.#u=0,this.#l=0,this.#a=Xn(()=>{this.#r(this.#e)}),this.#u>0){var e=this.#c=document.createDocumentFragment();or(this.#a,e);let t=this.#n.pending;this.#o=Xn(()=>t(this.#e))}else this.#b(F)}catch(e){this.error(e)}}#b(e){this.is_pending=!1,e.transfer_effects(this.#f,this.#p)}defer_effect(e){ht(e,this.#f,this.#p)}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!this.#n.pending}#x(e){var t=U,n=H,r=N;fr(this.#i),dr(this.#i),Xe(this.#i.ctx);try{return Dt.ensure(),e()}catch(e){return lt(e),null}finally{fr(t),dr(n),Xe(r)}}#S(e,t){if(!this.has_pending_snippet()){this.parent&&this.parent.#S(e,t);return}this.#u+=e,this.#u===0&&(this.#b(t),this.#o&&nr(this.#o,()=>{this.#o=null}),this.#c&&=(this.#e.before(this.#c),null))}update_pending_count(e,t){this.#S(e,t),this.#l+=e,!(!this.#m||this.#d)&&(this.#d=!0,ot(()=>{this.#d=!1,this.#m&&pn(this.#m,this.#l)}))}get_effect_pending(){return this.#h(),K(this.#m)}error(e){if(!this.#n.onerror&&!this.#n.failed)throw e;F?.is_fork?(this.#a&&F.skip_effect(this.#a),this.#o&&F.skip_effect(this.#o),this.#s&&F.skip_effect(this.#s),F.on_fork_commit(()=>{this.#C(e)})):this.#C(e)}#C(e){this.#a&&=(V(this.#a),null),this.#o&&=(V(this.#o),null),this.#s&&=(V(this.#s),null),k&&(j(this.#t),Be(),j(Ve()));var t=this.#n.onerror;let n=this.#n.failed;var r=!1,i=!1;let a=()=>{if(r){Le();return}r=!0,i&&Ee(),this.#s!==null&&nr(this.#s,()=>{this.#s=null}),this.#x(()=>{this.#y()})},o=e=>{try{i=!0,t?.(e,a),i=!1}catch(e){ut(e,this.#i&&this.#i.parent)}n&&(this.#s=this.#x(()=>{try{return Xn(()=>{var t=U;t.b=this,t.f|=128,n(this.#e,()=>e,()=>a)})}catch(e){return ut(e,this.#i.parent),null}}))};ot(()=>{var t;try{t=this.transform_error(e)}catch(e){ut(e,this.#i&&this.#i.parent);return}typeof t==`object`&&t&&typeof t.then==`function`?t.then(o,e=>ut(e,this.#i&&this.#i.parent)):o(t)})}};function Vt(e,t,n,r){let i=rt()?Jt:Qt;var a=e.filter(e=>!e.settled);if(n.length===0&&a.length===0){r(t.map(i));return}var o=U,s=Ht(),c=a.length===1?a[0].promise:a.length>1?Promise.all(a.map(e=>e.promise)):null;function l(e){if(!(o.f&16384)){s();try{r(e)}catch(e){ut(e,o)}Ut()}}var u=Wt();if(n.length===0){c.then(()=>l(t.map(i))).finally(u);return}function d(){Promise.all(n.map(e=>Xt(e))).then(e=>l([...t.map(i),...e])).catch(e=>ut(e,o)).finally(u)}c?c.then(()=>{s(),d(),Ut()}):d()}function Ht(){var e=U,t=H,n=N,r=F;if(o)var i=Ze;return function(a=!0){fr(e),dr(t),Xe(n),a&&!(e.f&16384)&&(r?.activate(),r?.apply()),o&&(Kt(null),Qe(i))}}function Ut(e=!0){fr(null),dr(null),Xe(null),e&&F?.deactivate(),o&&(Kt(null),Qe(null))}function Wt(){var e=U,t=e.b,n=F,r=t.is_rendered();return t.update_pending_count(1,n),n.increment(r,e),()=>{t.update_pending_count(-1,n),n.decrement(r,e)}}let Gt=null;function Kt(e){Gt=e}const qt=new Set;function Jt(e){return U!==null&&(U.f|=524288),{ctx:N,deps:null,effects:null,equals:Ue,f:2050,fn:e,reactions:null,rv:0,v:O,wv:0,parent:U,ac:null}}const Yt=Symbol(`obsolete`);function Xt(e,t,n){let r=U;r===null&&me();var i=void 0,a=dn(O);o&&(a.label=t??e.toString());var s=!H,c=new Set;return qn(()=>{var t=U;o&&(Gt={effect:t,effect_deps:new Set,warned:!1});var l=b();i=l.promise;try{Promise.resolve(e()).then(l.resolve,e=>{e!==fe&&l.reject(e)}).finally(Ut)}catch(e){l.reject(e),Ut()}if(o){if(Gt){if(t.deps!==null)for(let e=0;e<G;e+=1)Gt.effect_deps.add(t.deps[e]);if(W!==null)for(let e=0;e<W.length;e+=1)Gt.effect_deps.add(W[e])}Gt=null}var u=F;if(s){if(t.f&32768)var d=Wt();if(r.b.is_rendered())u.async_deriveds.get(t)?.reject(Yt);else for(let e of c.values())e.reject(Yt);c.add(l),u.async_deriveds.set(t,l)}let f=(e,r=void 0)=>{o&&(Gt=null),d?.(),c.delete(l),r!==Yt&&(u.activate(),r?(a.f|=E,pn(a,r)):(a.f&8388608&&(a.f^=E),pn(a,e),o&&n!==void 0&&(qt.add(a),setTimeout(()=>{qt.has(a)&&!(t.f&16384)&&(Me(a.label,n),qt.delete(a))}))),u.deactivate())};l.promise.then(f,e=>f(null,e||`unknown`))}),Hn(()=>{for(let e of c)e.reject(Yt)}),o&&(a.f|=4194304),new Promise(e=>{function t(n){function r(){n===i?e(a):t(i)}n.then(r,r)}t(i)})}function Zt(e){let t=Jt(e);return mr(t),t}function Qt(e){let t=Jt(e);return t.equals=Ge,t}function $t(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)V(t[n])}}let en=[];function tn(e){var t,n=U,r=e.parent;if(!cr&&r!==null&&e.v!==O&&r.f&24576)return Ne(),e.v;if(fr(r),o){let r=on;cn(new Set);try{l.call(en,e)&&he(),en.push(e),e.f&=-65537,$t(e),t=wr(e)}finally{fr(n),cn(r),en.pop()}}else try{e.f&=-65537,$t(e),t=wr(e)}finally{fr(n)}return t}function nn(e){var t=tn(e);if(!e.equals(t)&&(e.wv=xr(),(!F?.is_fork||e.deps===null)&&(F===null?e.v=t:(F.capture(e,t,!0),_t?.capture(e,t,!0)),e.deps===null))){P(e,x);return}cr||(vt===null?pt(e):(Vn()||F?.is_fork)&&vt.set(e,t))}function rn(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.ac)&&(t.teardown?.(),t.ac?.abort(fe),t.fn!==null&&(t.teardown=v),t.ac=null,Er(t,0),Qn(t))}function an(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&Dr(t)}let on=new Set;const sn=new Map;function cn(e){on=e}let ln=!1;function un(){ln=!0}function dn(e,t){return{f:0,v:e,reactions:null,equals:Ue,rv:0,wv:0}}function I(e,t){let n=dn(e,t);return mr(n),n}function fn(e,t=!1,n=!0){let r=dn(e);return t||(r.equals=Ge),r}function L(e,t,n=!1){H!==null&&(!ur||H.f&131072)&&rt()&&H.f&4325394&&(pr===null||!l.call(pr,e))&&Te();let r=n?vn(t):t;return o&&qe(r,e.label),pn(e,r,Ct)}function pn(e,t,n=null){if(!e.equals(t)){sn.set(e,cr?t:e.v);var r=Dt.ensure();if(r.capture(e,t),o){if(U!==null){e.updated??=new Map;let t=(e.updated.get(``)?.count??0)+1;if(e.updated.set(``,{error:null,count:t}),t>5){let t=Je(`updated at`);if(t!==null){let n=e.updated.get(t.stack);n||(n={error:t,count:0},e.updated.set(t.stack,n)),n.count++}}}U!==null&&(e.set_during_effect=!0)}if(e.f&2){let t=e;e.f&2048&&tn(t),vt===null&&pt(t)}e.wv=xr(),gn(e,S,n),rt()&&U!==null&&U.f&1024&&!(U.f&96)&&(hr===null?gr([e]):hr.push(e)),!r.is_fork&&on.size>0&&!ln&&mn()}return t}function mn(){ln=!1;for(let e of on){e.f&1024&&P(e,C);let t;try{t=Sr(e)}catch{t=!0}t&&Dr(e)}on.clear()}function hn(e){L(e,e.v+1)}function gn(e,t,n){var r=e.reactions;if(r!==null)for(var i=rt(),a=r.length,o=0;o<a;o++){var s=r[o],c=s.f;if(!(!i&&s===U)){var l=(c&S)==0;if(l&&P(s,t),c&131072)on.add(s);else if(c&2){var u=s;vt?.delete(u),c&65536||(c&512&&(U===null||!(U.f&2097152))&&(s.f|=re),gn(u,C,n))}else if(l){var d=s;c&16&&At!==null&&At.add(d),n===null?Pt(d):n.push(d)}}}}const _n=/^[a-zA-Z_$][a-zA-Z_$0-9]*$/;function vn(e){if(typeof e!=`object`||!e||ae in e)return e;let t=g(e);if(t!==m&&t!==h)return e;var n=new Map,r=s(e),i=I(0),a=null,c=yr,l=e=>{if(yr===c)return e();var t=H,n=yr;dr(null),br(c);var r=e();return dr(t),br(n),r};r&&(n.set(`length`,I(e.length,a)),o&&(e=Sn(e)));var u=``;let d=!1;function p(e){if(!d){d=!0,u=e,Ke(i,`${u} version`);for(let[e,t]of n)Ke(t,yn(u,e));d=!1}}return new Proxy(e,{defineProperty(e,t,r){(!(`value`in r)||r.configurable===!1||r.enumerable===!1||r.writable===!1)&&Ce();var i=n.get(t);return i===void 0?l(()=>{var e=I(r.value,a);return n.set(t,e),o&&typeof t==`string`&&Ke(e,yn(u,t)),e}):L(i,r.value,!0),!0},deleteProperty(e,t){var r=n.get(t);if(r===void 0){if(t in e){let e=l(()=>I(O,a));n.set(t,e),hn(i),o&&Ke(e,yn(u,t))}}else L(r,O),hn(i);return!0},get(t,r,i){if(r===ae)return e;if(o&&r===D)return p;var s=n.get(r),c=r in t;if(s===void 0&&(!c||f(t,r)?.writable)&&(s=l(()=>{var e=I(vn(c?t[r]:O),a);return o&&Ke(e,yn(u,r)),e}),n.set(r,s)),s!==void 0){var d=K(s);return d===O?void 0:d}return Reflect.get(t,r,i)},getOwnPropertyDescriptor(e,t){var r=Reflect.getOwnPropertyDescriptor(e,t);if(r&&`value`in r){var i=n.get(t);i&&(r.value=K(i))}else if(r===void 0){var a=n.get(t),o=a?.v;if(a!==void 0&&o!==O)return{enumerable:!0,configurable:!0,value:o,writable:!0}}return r},has(e,t){if(t===ae)return!0;var r=n.get(t),i=r!==void 0&&r.v!==O||Reflect.has(e,t);return(r!==void 0||U!==null&&(!i||f(e,t)?.writable))&&(r===void 0&&(r=l(()=>{var n=I(i?vn(e[t]):O,a);return o&&Ke(n,yn(u,t)),n}),n.set(t,r)),K(r)===O)?!1:i},set(e,t,s,c){var d=n.get(t),p=t in e;if(r&&t===`length`)for(var m=s;m<d.v;m+=1){var h=n.get(m+``);h===void 0?m in e&&(h=l(()=>I(O,a)),n.set(m+``,h),o&&Ke(h,yn(u,m))):L(h,O)}if(d===void 0)(!p||f(e,t)?.writable)&&(d=l(()=>I(void 0,a)),o&&Ke(d,yn(u,t)),L(d,vn(s)),n.set(t,d));else{p=d.v!==O;var g=l(()=>vn(s));L(d,g)}var _=Reflect.getOwnPropertyDescriptor(e,t);if(_?.set&&_.set.call(c,s),!p){if(r&&typeof t==`string`){var v=n.get(`length`),y=Number(t);Number.isInteger(y)&&y>=v.v&&L(v,y+1)}hn(i)}return!0},ownKeys(e){K(i);var t=Reflect.ownKeys(e).filter(e=>{var t=n.get(e);return t===void 0||t.v!==O});for(var[r,a]of n)a.v!==O&&!(r in e)&&t.push(r);return t},setPrototypeOf(){we()}})}function yn(e,t){return typeof t==`symbol`?`${e}[Symbol(${t.description??``})]`:_n.test(t)?`${e}.${t}`:/^\d+$/.test(t)?`${e}[${t}]`:`${e}['${t}']`}function bn(e){try{if(typeof e==`object`&&e&&ae in e)return e[ae]}catch{}return e}const xn=new Set([`copyWithin`,`fill`,`pop`,`push`,`reverse`,`shift`,`sort`,`splice`,`unshift`]);function Sn(e){return new Proxy(e,{get(e,t,n){var r=Reflect.get(e,t,n);return xn.has(t)?function(...e){un();var t=r.apply(this,e);return mn(),t}:r}})}function Cn(){let e=Array.prototype,t=Array.__svelte_cleanup;t&&t();let{indexOf:n,lastIndexOf:r,includes:i}=e;e.indexOf=function(e,t){let r=n.call(this,e,t);if(r===-1){for(let n=t??0;n<this.length;n+=1)if(bn(this[n])===e){Ie(`array.indexOf(...)`);break}}return r},e.lastIndexOf=function(e,t){let n=r.call(this,e,t??this.length-1);if(n===-1){for(let n=0;n<=(t??this.length-1);n+=1)if(bn(this[n])===e){Ie(`array.lastIndexOf(...)`);break}}return n},e.includes=function(e,t){let n=i.call(this,e,t);if(!n){for(let t=0;t<this.length;t+=1)if(bn(this[t])===e){Ie(`array.includes(...)`);break}}return n},Array.__svelte_cleanup=()=>{e.indexOf=n,e.lastIndexOf=r,e.includes=i}}var wn,Tn,En,Dn;function On(){if(wn===void 0){wn=window,Tn=/Firefox/.test(navigator.userAgent);var e=Element.prototype,t=Node.prototype,n=Text.prototype;En=f(t,`firstChild`).get,Dn=f(t,`nextSibling`).get,_(e)&&(e[ce]=void 0,e[se]=null,e[le]=void 0,e.__e=void 0),_(n)&&(n[ue]=void 0),o&&(e.__svelte_meta=null,Cn())}}function kn(e=``){return document.createTextNode(e)}function An(e){return En.call(e)}function jn(e){return Dn.call(e)}function R(e,t){if(!k)return An(e);var n=An(A);if(n===null)n=A.appendChild(kn());else if(t&&n.nodeType!==3){var r=kn();return n?.before(r),j(r),r}return t&&In(n),j(n),n}function Mn(e,t=!1){if(!k){var n=An(e);return n instanceof Comment&&n.data===``?jn(n):n}if(t){if(A?.nodeType!==3){var r=kn();return A?.before(r),j(r),r}In(A)}return A}function z(e,t=1,n=!1){let r=k?A:e;for(var i;t--;)i=r,r=jn(r);if(!k)return r;if(n){if(r?.nodeType!==3){var a=kn();return r===null?i?.after(a):r.before(a),j(a),a}In(r)}return j(r),r}function Nn(e){e.textContent=``}function Pn(){return!1}function Fn(e,t,n){let r=n?{is:n}:void 0;return document.createElementNS(t??`http://www.w3.org/1999/xhtml`,e,r)}function In(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&t.nodeType===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function Ln(e){var t=H,n=U;dr(null),fr(null);try{return e()}finally{dr(t),fr(n)}}function Rn(e){U===null&&(H===null&&be(e),ye()),cr&&ve(e)}function zn(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}function Bn(e,t){var n=U;if(o)for(;n!==null&&n.f&131072;)n=n.parent;n!==null&&n.f&8192&&(e|=w);var r={ctx:N,deps:null,nodes:null,f:e|2560,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null};o&&(r.component_function=$e),F?.register_created_effect(r);var i=r;if(e&4)St===null?Dt.ensure().schedule(r):St.push(r);else if(t!==null){try{Dr(r)}catch(e){throw V(r),e}i.deps===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=ne))}if(i!==null&&(i.parent=n,n!==null&&zn(i,n),H!==null&&H.f&2&&!(e&64))){var a=H;(a.effects??=[]).push(i)}return r}function Vn(){return H!==null&&!ur}function Hn(e){let t=Bn(8,null);return P(t,x),t.teardown=e,t}function Un(e){Rn(`$effect`),o&&d(e,`name`,{value:`$effect`});var t=U.f;if(!H&&t&32&&!(t&32768)){var n=N;(n.e??=[]).push(e)}else return Wn(e)}function Wn(e){return Bn(1048580,e)}function Gn(e){Dt.ensure();let t=Bn(524352,e);return(e={})=>new Promise(n=>{e.outro?nr(t,()=>{V(t),n(void 0)}):(V(t),n(void 0))})}function Kn(e){return Bn(4,e)}function qn(e){return Bn(4718592,e)}function Jn(e,t=0){return Bn(8|t,e)}function B(e,t=[],n=[],r=[]){Vt(r,t,n,t=>{Bn(8,()=>e(...t.map(K)))})}function Yn(e,t=0){var n=Bn(16|t,e);return o&&(n.dev_stack=Ze),n}function Xn(e){return Bn(524320,e)}function Zn(e){var t=e.teardown;if(t!==null){let e=cr,n=H;lr(!0),dr(null);try{t.call(null)}finally{lr(e),dr(n)}}}function Qn(e,t=!1){var n=e.first;for(e.first=e.last=null;n!==null;){let e=n.ac;e!==null&&Ln(()=>{e.abort(fe)});var r=n.next;n.f&64?n.parent=null:V(n,t),n=r}}function $n(e){for(var t=e.first;t!==null;){var n=t.next;t.f&32||V(t),t=n}}function V(e,t=!0){var n=!1;(t||e.f&262144)&&e.nodes!==null&&e.nodes.end!==null&&(er(e.nodes.start,e.nodes.end),n=!0),P(e,te),Qn(e,t&&!n),Er(e,0);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();Zn(e),e.f^=te,e.f|=16384;var i=e.parent;i!==null&&i.first!==null&&tr(e),o&&(e.component_function=null),e.next=e.prev=e.teardown=e.ctx=e.deps=e.fn=e.nodes=e.ac=e.b=null}function er(e,t){for(;e!==null;){var n=e===t?null:jn(e);e.remove(),e=n}}function tr(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function nr(e,t,n=!0){var r=[];rr(e,r,!0);var i=()=>{n&&V(e),t&&t()},a=r.length;if(a>0){var o=()=>--a||i();for(var s of r)s.out(o)}else i()}function rr(e,t,n){if(!(e.f&8192)){e.f^=w;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&64)){var o=(i.f&65536)!=0||(i.f&32)!=0&&(e.f&16)!=0;rr(i,t,o?n:!1)}i=a}}}function ir(e){ar(e,!0)}function ar(e,t){if(e.f&8192){e.f^=w,e.f&1024||(P(e,S),Dt.ensure().schedule(e));for(var n=e.first;n!==null;){var r=n.next,i=(n.f&65536)!=0||(n.f&32)!=0;ar(n,i?t:!1),n=r}var a=e.nodes&&e.nodes.t;if(a!==null)for(let e of a)(e.is_global||t)&&e.in()}}function or(e,t){if(e.nodes)for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:jn(n);t.append(n),n=i}}let sr=!1,cr=!1;function lr(e){cr=e}let H=null,ur=!1;function dr(e){H=e}let U=null;function fr(e){U=e}let pr=null;function mr(e){H!==null&&(pr===null?pr=[e]:pr.push(e))}let W=null,G=0,hr=null;function gr(e){hr=e}let _r=1,vr=0,yr=vr;function br(e){yr=e}function xr(){return++_r}function Sr(e){var t=e.f;if(t&2048)return!0;if(t&2&&(e.f&=-65537),t&4096){for(var n=e.deps,r=n.length,i=0;i<r;i++){var a=n[i];if(Sr(a)&&nn(a),a.wv>e.wv)return!0}t&512&&vt===null&&P(e,x)}return!1}function Cr(e,t,n=!0){var r=e.reactions;if(r!==null&&!(pr!==null&&l.call(pr,e)))for(var i=0;i<r.length;i++){var a=r[i];a.f&2?Cr(a,t,!1):t===a&&(n?P(a,S):a.f&1024&&P(a,C),Pt(a))}}function wr(e){var t=W,n=G,r=hr,i=H,a=pr,o=N,s=ur,c=yr,l=e.f;W=null,G=0,hr=null,H=l&96?null:e,pr=null,Xe(e.ctx),ur=!1,yr=++vr,e.ac!==null&&(Ln(()=>{e.ac.abort(fe)}),e.ac=null);try{e.f|=ie;var u=e.fn,d=u();e.f|=ee;var f=e.deps,p=F?.is_fork;if(W!==null){var m;if(p||Er(e,G),f!==null&&G>0)for(f.length=G+W.length,m=0;m<W.length;m++)f[G+m]=W[m];else e.deps=f=W;if(Vn()&&e.f&512)for(m=G;m<f.length;m++)(f[m].reactions??=[]).push(e)}else !p&&f!==null&&G<f.length&&(Er(e,G),f.length=G);if(rt()&&hr!==null&&!ur&&f!==null&&!(e.f&6146))for(m=0;m<hr.length;m++)Cr(hr[m],e);if(i!==null&&i!==e){if(vr++,i.deps!==null)for(let e=0;e<n;e+=1)i.deps[e].rv=vr;if(t!==null)for(let e of t)e.rv=vr;hr!==null&&(r===null?r=hr:r.push(...hr))}return e.f&8388608&&(e.f^=E),d}catch(e){return lt(e)}finally{e.f^=ie,W=t,G=n,hr=r,H=i,pr=a,Xe(o),ur=s,yr=c}}function Tr(e,t){let n=t.reactions;if(n!==null){var r=c.call(n,e);if(r!==-1){var i=n.length-1;i===0?n=t.reactions=null:(n[r]=n[i],n.pop())}}if(n===null&&t.f&2&&(W===null||!l.call(W,t))){var a=t;a.f&512&&(a.f^=512,a.f&=-65537),a.v!==O&&pt(a),rn(a),Er(a,0)}}function Er(e,t){var n=e.deps;if(n!==null)for(var r=t;r<n.length;r++)Tr(e,n[r])}function Dr(e){var t=e.f;if(!(t&16384)){P(e,x);var n=U,r=sr;if(U=e,sr=!0,o){var i=$e;et(e.component_function);var a=Ze;Qe(e.dev_stack??Ze)}try{t&16777232?$n(e):Qn(e),Zn(e);var s=wr(e);e.teardown=typeof s==`function`?s:null,e.wv=_r}finally{sr=r,U=n,o&&(et(i),Qe(a))}}}async function Or(){await Promise.resolve(),Ot()}function K(e){var t=(e.f&2)!=0;if(H!==null&&!ur&&!(U!==null&&U.f&16384)&&(pr===null||!l.call(pr,e))){var n=H.deps;if(H.f&2097152)e.rv<vr&&(e.rv=vr,W===null&&n!==null&&n[G]===e?G++:W===null?W=[e]:W.push(e));else{H.deps??=[],l.call(H.deps,e)||H.deps.push(e);var r=e.reactions;r===null?e.reactions=[H]:l.call(r,H)||r.push(H)}}if(o){if(!ur&&Gt&&!Gt.warned&&!(Gt.effect.f&2097152)&&!Gt.effect_deps.has(e)){Gt.warned=!0,je(e.label);var i=Je(`traced at`);i&&console.warn(i)}qt.delete(e)}if(cr&&sn.has(e))return sn.get(e);if(t){var a=e;if(cr){var s=a.v;return(!(a.f&1024)&&a.reactions!==null||Ar(a))&&(s=tn(a)),sn.set(a,s),s}var c=(a.f&512)==0&&!ur&&H!==null&&(sr||(H.f&512)!=0),u=(a.f&ee)==0;Sr(a)&&(c&&(a.f|=512),nn(a)),c&&!u&&(an(a),kr(a))}if(vt?.has(e))return vt.get(e);if(e.f&8388608)throw e.v;return e.v}function kr(e){if(e.f|=512,e.deps!==null)for(let t of e.deps)(t.reactions??=[]).push(e),t.f&2&&!(t.f&512)&&(an(t),kr(t))}function Ar(e){if(e.v===O)return!0;if(e.deps===null)return!1;for(let t of e.deps)if(sn.has(t)||t.f&2&&Ar(t))return!0;return!1}function jr(e){var t=ur;try{return ur=!0,e()}finally{ur=t}}[...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`)];const Mr=[`touchstart`,`touchmove`];function Nr(e){return Mr.includes(e)}var Pr=new Map;function Fr(e,t){var n=Pr.get(e);n||(n=new Set,Pr.set(e,n)),n.add(t)}const Ir=Symbol(`events`),Lr=new Set,Rr=new Set;function zr(e,t,n,r={}){function i(e){if(r.capture||Ur.call(t,e),!e.cancelBubble)return Ln(()=>n?.call(this,e))}return e.startsWith(`pointer`)||e.startsWith(`touch`)||e===`wheel`?ot(()=>{t.addEventListener(e,i,r)}):t.addEventListener(e,i,r),i}function Br(e,t,n,r,i){var a={capture:r,passive:i},o=zr(e,t,n,a);(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&Hn(()=>{t.removeEventListener(e,o,a)})}function q(e,t,n){(t[Ir]??={})[e]=n}function Vr(e){for(var t=0;t<e.length;t++)Lr.add(e[t]);for(var n of Rr)n(e)}let Hr=null;function Ur(e){var t=this,n=t.ownerDocument,r=e.type,i=e.composedPath?.()||[],a=i[0]||e.target;Hr=e;var o=0,s=Hr===e&&e[Ir];if(s){var c=i.indexOf(s);if(c!==-1&&(t===document||t===window)){e[Ir]=t;return}var l=i.indexOf(t);if(l===-1)return;c<=l&&(o=c)}if(a=i[o]||e.target,a!==t){d(e,`currentTarget`,{configurable:!0,get(){return a||n}});var u=H,f=U;dr(null),fr(null);try{for(var p,m=[];a!==null;){var h=a.assignedSlot||a.parentNode||a.host||null;try{var g=a[Ir]?.[r];g!=null&&(!a.disabled||e.target===a)&&g.call(a,e)}catch(e){p?m.push(e):p=e}if(e.cancelBubble||h===t||h===null)break;a=h}if(p){for(let e of m)queueMicrotask(()=>{throw e});throw p}}finally{e[Ir]=t,delete e.currentTarget,dr(u),fr(f)}}}const Wr=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function Gr(e){return Wr?.createHTML(e)??e}function Kr(e){var t=Fn(`template`);return t.innerHTML=Gr(e.replaceAll(`<!>`,`<!---->`)),t.content}function qr(e,t){var n=U;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function J(e,t){var n=(t&1)!=0,r=(t&2)!=0,i,a=!e.startsWith(`<!>`);return()=>{if(k)return qr(A,null),A;i===void 0&&(i=Kr(a?e:`<!>`+e),n||(i=An(i)));var t=r||Tn?document.importNode(i,!0):i.cloneNode(!0);if(n){var o=An(t),s=t.lastChild;qr(o,s)}else qr(t,t);return t}}function Jr(e=``){if(!k){var t=kn(e+``);return qr(t,t),t}var n=A;return n.nodeType===3?In(n):(n.before(n=kn()),j(n)),qr(n,n),n}function Y(e,t){if(k){var n=U;(!(n.f&32768)||n.nodes.end===null)&&(n.nodes.end=A),ze();return}e!==null&&e.before(t)}function X(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[ue]??=e.nodeValue)&&(e[ue]=n,e.nodeValue=`${n}`)}function Yr(e,t){return Zr(e,t)}const Xr=new Map;function Zr(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s}){On();var c=void 0,l=Gn(()=>{var o=n??t.appendChild(kn());zt(o,{pending:()=>{}},t=>{tt({});var n=N;if(a&&(n.c=a),i&&(r.$$events=i),k&&qr(t,null),c=e(t,r)||{},k&&(U.nodes.end=A,A===null||A.nodeType!==8||A.data!==`]`))throw Fe(),De;nt()},s);var l=new Set,d=e=>{for(var n=0;n<e.length;n++){var r=e[n];if(!l.has(r)){l.add(r);var i=Nr(r);for(let e of[t,document]){var a=Xr.get(e);a===void 0&&(a=new Map,Xr.set(e,a));var o=a.get(r);o===void 0?(e.addEventListener(r,Ur,{passive:i}),a.set(r,1)):a.set(r,o+1)}}}};return d(u(Lr)),Rr.add(d),()=>{for(var e of l)for(let n of[t,document]){var r=Xr.get(n),i=r.get(e);--i==0?(n.removeEventListener(e,Ur),r.delete(e),r.size===0&&Xr.delete(n)):r.set(e,i)}Rr.delete(d),o!==n&&o.parentNode?.removeChild(o)}});return Qr.set(c,l),c}let Qr=new WeakMap;var $r=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;constructor(e,t=!0){this.anchor=e,this.#i=t}#a=e=>{if(this.#e.has(e)){var t=this.#e.get(e),n=this.#t.get(t);if(n)ir(n),this.#r.delete(t);else{var r=this.#n.get(t);r&&(this.#t.set(t,r.effect),this.#n.delete(t),o&&(r.fragment.lastChild[de]=this.anchor),r.fragment.lastChild.remove(),this.anchor.before(r.fragment),n=r.effect)}for(let[t,n]of this.#e){if(this.#e.delete(t),t===e)break;let r=this.#n.get(n);r&&(V(r.effect),this.#n.delete(n))}for(let[e,r]of this.#t){if(e===t||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var t=document.createDocumentFragment();or(r,t),t.append(kn()),this.#n.set(e,{effect:r,fragment:t})}else V(r);this.#r.delete(e),this.#t.delete(e)};this.#i||!n?(this.#r.add(e),nr(r,i,!1)):i()}}};#o=e=>{this.#e.delete(e);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(V(n.effect),this.#n.delete(e))};ensure(e,t){var n=F,r=Pn();if(t&&!this.#t.has(e)&&!this.#n.has(e))if(r){var i=document.createDocumentFragment(),a=kn();i.append(a),this.#n.set(e,{effect:Xn(()=>t(a)),fragment:i})}else this.#t.set(e,Xn(()=>t(this.anchor)));if(this.#e.set(n,e),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);n.oncommit(this.#a),n.ondiscard(this.#o)}else k&&(this.anchor=A),this.#a(n)}};function Z(e,t,n=!1){var r;k&&(r=A,ze());var i=new $r(e),a=n?ne:0;function o(e,t){if(k){var n=He(r);if(e!==parseInt(n.substring(1))){var a=Ve();j(a),i.anchor=a,Re(!1),i.ensure(e,t),Re(!0);return}}i.ensure(e,t)}Yn(()=>{var e=!1;t((t,n=0)=>{e=!0,o(n,t)}),e||o(-1,null)},a)}function ei(e,t){return t}function ti(e,t,n){for(var r=[],i=t.length,a,o=t.length,s=0;s<i;s++){let n=t[s];nr(n,()=>{if(a){if(a.pending.delete(n),a.done.add(n),a.pending.size===0){var t=e.outrogroups;ni(e,u(a.done)),t.delete(a),t.size===0&&(e.outrogroups=null)}}else --o},!1)}if(o===0){var c=r.length===0&&n!==null;if(c){var l=n,d=l.parentNode;Nn(d),d.append(l),e.items.clear()}ni(e,t,!c)}else a={pending:new Set(t),done:new Set},(e.outrogroups??=new Set).add(a)}function ni(e,t,n=!0){var r;if(e.pending.size>0){r=new Set;for(let t of e.pending.values())for(let n of t)r.add(e.items.get(n).e)}for(var i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=T,or(a,document.createDocumentFragment())):V(t[i],n)}}var ri;function ii(e,t,n,r,i,a=null){var c=e,l=new Map;if(t&4){var d=e;c=k?j(An(d)):d.appendChild(kn())}k&&ze();var f=null,p=Qt(()=>{var e=n();return s(e)?e:e==null?[]:u(e)});o&&Ke(p,`{#each ...}`);var m,h=new Map,g=!0;function _(e){y.effect.f&16384||(y.pending.delete(e),y.fallback=f,oi(y,m,c,t,r),f!==null&&(m.length===0?f.f&33554432?(f.f^=T,ci(f,null,c)):ir(f):nr(f,()=>{f=null})))}function v(e){y.pending.delete(e)}var y={effect:Yn(()=>{m=K(p);var e=m.length;let s=!1;k&&He(c)===`[!`!=(e===0)&&(c=Ve(),j(c),Re(!1),s=!0);for(var u=new Set,d=F,y=Pn(),b=0;b<e;b+=1){k&&A.nodeType===8&&A.data===`]`&&(c=A,s=!0,Re(!1));var x=m[b],S=r(x,b);if(o){var C=r(x,b);S!==C&&_e(String(b),String(S),String(C))}var w=g?null:l.get(S);w?(w.v&&pn(w.v,x),w.i&&pn(w.i,b),y&&d.unskip_effect(w.e)):(w=si(l,g?c:ri??=kn(),x,S,b,i,t,n),g||(w.e.f|=T),l.set(S,w)),u.add(S)}if(e===0&&a&&!f&&(g?f=Xn(()=>a(c)):(f=Xn(()=>a(ri??=kn())),f.f|=T)),e>u.size&&(o?ui(m,r):ge(``,``,``)),k&&e>0&&j(Ve()),!g)if(h.set(d,u),y){for(let[e,t]of l)u.has(e)||d.skip_effect(t.e);d.oncommit(_),d.ondiscard(v)}else _(d);s&&Re(!0),K(p)}),flags:t,items:l,pending:h,outrogroups:null,fallback:f};g=!1,k&&(c=A)}function ai(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function oi(e,t,n,r,i){var a=(r&8)!=0,o=t.length,s=e.items,c=ai(e.effect.first),l,d=null,f,p=[],m=[],h,g,_,v;if(a)for(v=0;v<o;v+=1)h=t[v],g=i(h,v),_=s.get(g).e,_.f&33554432||(_.nodes?.a?.measure(),(f??=new Set).add(_));for(v=0;v<o;v+=1){if(h=t[v],g=i(h,v),_=s.get(g).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(_),t.done.delete(_);if(_.f&8192&&(ir(_),a&&(_.nodes?.a?.unfix(),(f??=new Set).delete(_))),_.f&33554432)if(_.f^=T,_===c)ci(_,null,n);else{var y=d?d.next:c;_===e.effect.last&&(e.effect.last=_.prev),_.prev&&(_.prev.next=_.next),_.next&&(_.next.prev=_.prev),li(e,d,_),li(e,_,y),ci(_,y,n),d=_,p=[],m=[],c=ai(d.next);continue}if(_!==c){if(l!==void 0&&l.has(_)){if(p.length<m.length){var b=m[0],x;d=b.prev;var S=p[0],C=p[p.length-1];for(x=0;x<p.length;x+=1)ci(p[x],b,n);for(x=0;x<m.length;x+=1)l.delete(m[x]);li(e,S.prev,C.next),li(e,d,S),li(e,C,b),c=b,d=C,--v,p=[],m=[]}else l.delete(_),ci(_,c,n),li(e,_.prev,_.next),li(e,_,d===null?e.effect.first:d.next),li(e,d,_),d=_;continue}for(p=[],m=[];c!==null&&c!==_;)(l??=new Set).add(c),m.push(c),c=ai(c.next);if(c===null)continue}_.f&33554432||p.push(_),d=_,c=ai(_.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(ni(e,u(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(c!==null||l!==void 0){var w=[];if(l!==void 0)for(_ of l)_.f&8192||w.push(_);for(;c!==null;)!(c.f&8192)&&c!==e.fallback&&w.push(c),c=ai(c.next);var ee=w.length;if(ee>0){var te=r&4&&o===0?n:null;if(a){for(v=0;v<ee;v+=1)w[v].nodes?.a?.measure();for(v=0;v<ee;v+=1)w[v].nodes?.a?.fix()}ti(e,w,te)}}a&&ot(()=>{if(f!==void 0)for(_ of f)_.nodes?.a?.apply()})}function si(e,t,n,r,i,a,s,c){var l=s&1?s&16?dn(n):fn(n,!1,!1):null,u=s&2?dn(i):null;return o&&l&&(l.trace=()=>{c()[u?.v??i]}),{v:l,i:u,e:Xn(()=>(a(t,l??n,u??i,c),()=>{e.delete(r)}))}}function ci(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&33554432)?t.nodes.start:n;r!==null;){var o=jn(r);if(a.before(r),r===i)return;r=o}}function li(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function ui(e,t){let n=new Map,r=e.length;for(let i=0;i<r;i++){let r=t(e[i],i);if(n.has(r)){let e=String(n.get(r)),t=String(i),a=String(r);a.startsWith(`[object `)&&(a=null),ge(e,t,a)}n.set(r,i)}}function di(e,t){Kn(()=>{var n=e.getRootNode(),r=n.host?n:n.head??n.ownerDocument.head;if(!r.querySelector(`#`+t.hash)){let e=Fn(`style`);e.id=t.hash,e.textContent=t.code,r.appendChild(e),o&&Fr(t.hash,e)}})}function fi(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`)if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=fi(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n);return r}function pi(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=fi(e))&&(r&&(r+=` `),r+=t);return r}function mi(e){return typeof e==`object`?pi(e):e??``}const hi=[...` 	
\r\f\xA0\v﻿`];function gi(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n){for(var i of Object.keys(n))if(n[i])r=r?r+` `+i:i;else if(r.length)for(var a=i.length,o=0;(o=r.indexOf(i,o))>=0;){var s=o+a;(o===0||hi.includes(r[o-1]))&&(s===r.length||hi.includes(r[s]))?r=(o===0?``:r.substring(0,o))+r.substring(s+1):o=s}}return r===``?null:r}function _i(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function vi(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function yi(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).replaceAll(/\s*\/\*.*?\*\/\s*/g,``).trim();var a=!1,o=0,s=!1,c=[];r&&c.push(...Object.keys(r).map(vi)),i&&c.push(...Object.keys(i).map(vi));var l=0,u=-1;let t=e.length;for(var d=0;d<t;d++){var f=e[d];if(s?f===`/`&&e[d-1]===`*`&&(s=!1):a?a===f&&(a=!1):f===`/`&&e[d+1]===`*`?s=!0:f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`&&o--,!s&&a===!1&&o===0){if(f===`:`&&u===-1)u=d;else if(f===`;`||d===t-1){if(u!==-1){var p=vi(e.substring(l,u).trim());if(!c.includes(p)){f!==`;`&&d++;var m=e.substring(l,d).trim();n+=` `+m+`;`}}l=d+1,u=-1}}}}return r&&(n+=_i(r)),i&&(n+=_i(i,!0)),n=n.trim(),n===``?null:n}return e==null?null:String(e)}function bi(e,t,n,r,i,a){var o=e[ce];if(k||o!==n||o===void 0){var s=gi(n,r,a);(!k||s!==e.getAttribute(`class`))&&(s==null?e.removeAttribute(`class`):t?e.className=s:e.setAttribute(`class`,s)),e[ce]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&e.classList.toggle(c,l)}return a}function xi(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?e.style.removeProperty(i):e.style.setProperty(i,a,r))}}function Si(e,t,n,r){var i=e[le];if(k||i!==t){var a=yi(t,r);(!k||a!==e.getAttribute(`style`))&&(a==null?e.removeAttribute(`style`):e.style.cssText=a),e[le]=t}else r&&(Array.isArray(r)?(xi(e,n?.[0],r[0]),xi(e,n?.[1],r[1],`important`)):xi(e,n,r));return r}const Ci=Symbol(`is custom element`),wi=Symbol(`is html`),Ti=pe?`link`:`LINK`;function Q(e,t,n,r){var i=Ei(e);if(k&&(i[t]=e.getAttribute(t),t===`src`||t===`srcset`||t===`href`&&e.nodeName===Ti)){r||ki(e,t,n??``);return}i[t]!==(i[t]=n)&&(t===`loading`&&(e[oe]=n),n==null?e.removeAttribute(t):typeof n!=`string`&&Oi(e).includes(t)?e[t]=n:e.setAttribute(t,n))}function Ei(e){return e[se]??={[Ci]:e.nodeName.includes(`-`),[wi]:e.namespaceURI===`http://www.w3.org/1999/xhtml`}}var Di=new Map;function Oi(e){var t=e.getAttribute(`is`)||e.nodeName,n=Di.get(t);if(n)return n;Di.set(t,n=[]);for(var r,i=e,a=Element.prototype;a!==i;){for(var o in r=p(i),r)r[o].set&&o!==`innerHTML`&&o!==`textContent`&&o!==`innerText`&&n.push(o);i=g(i)}return n}function ki(e,t,n){o&&(t===`srcset`&&Mi(e,n)||Ai(e.getAttribute(t)??``,n)||Pe(t,e.outerHTML.replace(e.innerHTML,e.innerHTML&&`...`),String(n)))}function Ai(e,t){return e===t?!0:new URL(e,document.baseURI).href===new URL(t,document.baseURI).href}function ji(e){return e.split(`,`).map(e=>e.trim().split(` `).filter(Boolean))}function Mi(e,t){var n=ji(e.srcset),r=ji(t);return r.length===n.length&&r.every(([e,t],r)=>t===n[r][1]&&(Ai(n[r][0],e)||Ai(e,n[r][0])))}function Ni(e,t){return e===t||e?.[ae]===t}function Pi(e={},t,n,r){var i=N.r,a=U;return Kn(()=>{var o,s;return Jn(()=>{o=s,s=r?.()||[],jr(()=>{Ni(n(...s),e)||(t(e,...s),o&&Ni(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&Ni(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}if(o){function e(e){if(!(e in globalThis)){let t;Object.defineProperty(globalThis,e,{configurable:!0,get:()=>{if(t!==void 0)return t;Se(e)},set:e=>{t=e}})}}e(`$state`),e(`$effect`),e(`$derived`),e(`$inspect`),e(`$props`),e(`$bindable`)}typeof window<`u`&&((window.__svelte??={}).v??=new Set).add(`5`);var Fi=`data:image/webp;base64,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`,Ii=J(`<span> </span>`),Li=J(`<pre></pre>`);function Ri(e,t){tt(t,!0);let n=(e,t)=>{let n=[],r=e=>{let t=n.at(-1);t&&t.className===e.className?t.text+=e.text:e.text&&n.push(e)},i=0;for(let n of t)n.start>i&&r({text:e.slice(i,n.start)}),r({className:n.name,text:e.slice(n.start,n.end)}),i=n.end;return i<e.length&&r({text:e.slice(i)}),n},r=I(void 0),i=Zt(()=>n(t.text,t.ranges));Un(()=>{t.text,K(r),Or().then(()=>{K(r)&&(K(r).scrollTop=K(r).scrollHeight)})});var a=Li();ii(a,21,()=>K(i),ei,(e,t)=>{var n=Ii(),r=R(n,!0);M(n),B(()=>{bi(n,1,mi(K(t).className)),X(r,K(t).text)}),Y(e,n)}),M(a),Pi(a,e=>L(r,e),()=>K(r)),B(()=>Q(a,`data-terminal-id`,t.id)),Y(e,a),nt()}const zi={30:`black`,31:`red`,32:`green`,33:`yellow`,34:`blue`,35:`magenta`,36:`cyan`,37:`white`,90:`bright-black`,91:`bright-red`,92:`bright-green`,93:`bright-yellow`,94:`bright-blue`,95:`bright-magenta`,96:`bright-cyan`,97:`bright-white`},Bi=e=>{let t=e.key.toLowerCase(),n=e.view?.getSelection(),r=n?!n.isCollapsed:!1;if(!(e.ctrlKey&&t===`v`)&&!(e.ctrlKey&&t===`c`&&r)){if(e.ctrlKey&&e.key.length===1){let t=e.key.toUpperCase().charCodeAt(0)-64;if(t>=1&&t<=26)return String.fromCharCode(t)}if(e.key===`Enter`)return`\r`;if(e.key===`Backspace`)return``;if(e.key===`Tab`)return`	`;if(e.key===`Escape`)return`\x1B`;if(e.key===`ArrowUp`)return`\x1B[A`;if(e.key===`ArrowDown`)return`\x1B[B`;if(e.key===`ArrowRight`)return`\x1B[C`;if(e.key===`ArrowLeft`)return`\x1B[D`;if(e.key===`Home`)return`\x1B[H`;if(e.key===`End`)return`\x1B[F`;if(e.key===`Delete`)return`\x1B[3~`;if(e.key===`PageUp`)return`\x1B[5~`;if(e.key===`PageDown`)return`\x1B[6~`;if(e.key.length===1&&!e.metaKey&&!e.altKey)return e.key}},Vi=e=>{let t=e.lines.map(e=>e.text).join(``).replace(/\x1b(?!\[)/g,``),n=[],r=[[]],i=0,a=0,o=``,s=!1,c=()=>(r[i]??=[],r[i]),l=e=>{let t=c();for(;t.length<a;)t.push({text:` `,foreground:``,bold:!1});t[a]={text:e,foreground:o,bold:s},a+=1},u=e=>{let t=c();if(e===2)r[i]=[],a=0;else if(e===1)for(let e=0;e<=a;e+=1)t[e]={text:` `,foreground:``,bold:!1};else t.length=a},d=e=>{let t=e?e.split(`;`).map(Number):[0];for(let e of t)e===0?(o=``,s=!1):e===1?s=!0:e===22?s=!1:e===39?o=``:zi[e]&&(o=zi[e])};for(let e=0;e<t.length;e+=1){let n=t[e];if(n===`\x1B`&&t[e+1]===`[`){let n=t.slice(e).match(/^\x1b\[([0-9;?]*)([A-Za-z~])/);if(!n)continue;e+=n[0].length-1;let r=n[1],o=n[2],s=Number(r.split(`;`)[0])||0;o===`m`?d(r):o===`K`?u(s):o===`G`?a=Math.max(0,s-1):o===`C`?a+=s||1:o===`D`?a=Math.max(0,a-(s||1)):o===`A`?(i=Math.max(0,i-(s||1)),a=Math.min(a,c().length)):o===`B`&&(i+=s||1,a=Math.min(a,c().length));continue}if(n===`\r`)a=0;else if(n===`
`)i+=1,a=0,c();else if(n===`\b`||n===``)a=Math.max(0,a-1);else if(n===`	`){let e=a+(8-a%8);for(;a<e;)l(` `)}else n>=` `&&l(n)}let f=``;return r.forEach((e,t)=>{t>0&&(f+=`
`),e.forEach(e=>{let t=f.length;f+=e.text,e.foreground&&n.push({name:`cod-ansi-${e.bold&&!e.foreground.startsWith(`bright-`)?`bright-${e.foreground}`:e.foreground}`,start:t,end:f.length})})}),{text:f,ranges:n}};var Hi=J(`<button class="tab-close m3-layer" type="button">×</button>`),Ui=J(`<div><button type="button"><div class="terminal-tab-background m3-layer"><span> </span></div></button> <!></div>`),Wi=J(`<p class="empty">No tasks have started yet</p>`),Gi=J(`<img aria-label="running" class="task-loader" alt="running"/>`),Ki=J(`<article><button class="task-summary m3-layer" type="button"><span class="task-chevron" aria-hidden="true"> </span> <span class="task-label"><span class="task-title"> </span> <!></span></button> <!></article>`),qi=J(`<div class="task-list"><!> <!></div>`),Ji=J(`<div class="empty terminal-empty"><button class="m3-layer" type="button">+ shell</button></div>`),Yi=J(`<dialog aria-label="Terminal" class="terminal-app" data-terminal-app="" closedby="any" tabindex="-1"><header class="terminal-header"><nav aria-label="Terminal tabs" class="terminal-tabs"><button type="button"><div class="terminal-tab-background m3-layer"><span>Tasks</span></div></button> <!></nav> <button aria-label="New shell" class="new-terminal" type="button"><div class="new-terminal-background m3-layer"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 13v3q0 .425.288.713T12 17t.713-.288T13 16v-3h3q.425 0 .713-.288T17 12t-.288-.712T16 11h-3V8q0-.425-.288-.712T12 7t-.712.288T11 8v3H8q-.425 0-.712.288T7 12t.288.713T8 13zm-6 8q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm0-2h14V5H5zM5 5v14z"></path></svg></div></button></header> <!></dialog>`);function Xi(e,t){tt(t,!0);let n=I(void 0),r=!1,i=()=>t.terminals.filter(e=>e.kind===`task`),a=()=>t.terminals.filter(e=>e.kind===`terminal`),o=()=>a().find(e=>e.id===t.activeTab),s=e=>Vi(e),c=e=>{let n=o();if(!n||n.kind!==`terminal`)return;let r=Bi(e);r&&(e.preventDefault(),t.onInput(n.id,r))},l=e=>{let n=o();if(!n||n.kind!==`terminal`)return;let r=e.clipboardData?.getData(`text`);r&&(e.preventDefault(),t.onInput(n.id,r))};Un(()=>{K(n)&&(t.open&&!K(n).open?(K(n).showModal(),K(n).focus({preventScroll:!0})):!t.open&&K(n).open&&(r=!0,K(n).close()))});var u=Yi(),d=R(u),f=R(d),p=R(f);let m;ii(z(p,2),17,a,e=>e.id,(e,n)=>{var r=Ui();let i;var a=R(r);let o;var s=R(a),c=R(s),l=R(c,!0);M(c),M(s),M(a);var u=z(a,2),d=e=>{var r=Hi();B(()=>Q(r,`aria-label`,`Close ${K(n).title}`)),q(`click`,r,()=>t.onTabClose(K(n).id)),Y(e,r)};Z(u,e=>{K(n).id!==t.stickyTab&&t.onTabClose&&e(d)}),M(r),B(()=>{i=bi(r,1,`terminal-tab-cell`,null,i,{active:t.activeTab===K(n).id}),Q(a,`aria-current`,t.activeTab===K(n).id?`page`:void 0),o=bi(a,1,`terminal-tab`,null,o,{active:t.activeTab===K(n).id}),X(l,K(n).title)}),q(`click`,a,()=>t.onSelectTab(K(n).id)),Y(e,r)}),M(f);var h=z(f,2);M(d);var g=z(d,2),_=e=>{var n=qi(),r=R(n),a=e=>{Y(e,Wi())},o=Zt(()=>i().length===0);Z(r,e=>{K(o)&&e(a)}),ii(z(r,2),17,i,e=>e.id,(e,n)=>{var r=Ki();let i;var a=R(r),o=R(a),c=R(o);M(o);var l=z(o,2),u=R(l),d=R(u,!0);M(u);var f=z(u,2),p=e=>{var t=Gi();B(()=>Q(t,`src`,Fi)),Y(e,t)};Z(f,e=>{K(n).running&&e(p)}),M(l),M(a);var m=z(a,2),h=e=>{let t=Zt(()=>s(K(n)));Ri(e,{get id(){return K(n).id},get text(){return K(t).text},get ranges(){return K(t).ranges}})};Z(m,e=>{K(n).collapsed||e(h)}),M(r),B(()=>{i=bi(r,1,`task-entry`,null,i,{error:K(n).failed,finished:!K(n).running}),Q(a,`aria-expanded`,!K(n).collapsed),X(c,`[${K(n).collapsed?`+`:`-`}]`),X(d,K(n).title)}),q(`click`,a,()=>t.onToggleTask(K(n).id)),Y(e,r)}),M(n),Y(e,n)},v=e=>{let n=Zt(()=>s(o()));Ri(e,{get id(){return t.activeTab},get text(){return K(n).text},get ranges(){return K(n).ranges}})},y=Zt(()=>o()),b=e=>{var n=Ji(),r=R(n);M(n),q(`click`,r,function(...e){t.onNewTerminal?.apply(this,e)}),Y(e,n)};Z(g,e=>{t.activeTab===`tasks`?e(_):K(y)?e(v,1):e(b,-1)}),M(u),Pi(u,e=>L(n,e),()=>K(n)),B(()=>{Q(p,`aria-current`,t.activeTab===`tasks`?`page`:void 0),m=bi(p,1,`terminal-tab`,null,m,{active:t.activeTab===`tasks`})}),Br(`close`,u,()=>{if(r){r=!1;return}t.onClose()}),q(`keydown`,u,c),Br(`paste`,u,l),q(`click`,p,()=>t.onSelectTab(`tasks`)),q(`click`,h,function(...e){t.onNewTerminal?.apply(this,e)}),Y(e,u),nt()}Vr([`keydown`,`click`]);const Zi=[{id:`bun`,title:`Bun`,desc:`The Bun JavaScript runtime: bun repl, bun run file.ts — installed into ~/.local/bin on first use (~50 MB)`,glyph:`🥟`,colors:[`#4a3b2a`,`#14100c`],needsNet:!0,installed:``,tools:[`bun`,`bunx`],commands:[`echo 'The first run installs Bun into ~/.local/bin. Try: Bun.version, process.arch, await fetch("https://example.com").then(r => r.status)'`,`bun --version`,`bun repl`]}],Qi=e=>`'${e.replace(/'/g,`'\\''`)}'`;function $i(e){let t=e.split(`$SUDO `);return t.map(e=>e||t.length===1?Qi(e):``).join('"${SUDO:+sudo }"')}function ea(e,t=e){return`printf '\\033[90m$ %s\\033[0m\\n' ${$i(e)}\n${t}\n`}function ta(e){let t=[`#!/bin/sh`,`# What the ${e.title} app needs on this machine, written by Cod's app`,`# system: the installer runs this, and so does run.sh (a no-op once the`,`# app is installed).`,`set -e`,`if [ "$(id -u)" != 0 ] && command -v sudo >/dev/null 2>&1; then SUDO=sudo; else SUDO=; fi`];return e.community&&t.push(ea(`$SUDO /etc/kw-apk-enable   # community`,`$SUDO /etc/kw-apk-enable`)),e.packages?.length&&t.push(ea(`$SUDO apk add ${e.packages.join(` `)}`,`$SUDO apk add ${e.packages.map(Qi).join(` `)}`)),e.install&&t.push(e.install,``),`${t.join(`
`)}\n`}function na(e){let t=[`#!/bin/sh`,`# The ${e.title} app, written by Cod's app system. Edit it, or delete`,`# ~/.apps/<id> and let Cod write it again at the next boot. WRAP_SH runs`,"# it from the app's dir; `apps run` does the same.",`set -e`,`./install.sh`];for(let n of e.commands)t.push(ea(n));return`${t.join(`
`)}\n`}function ra(e){return`${e.id}\t${e.title}\t${e.desc.replace(/[\t\n]/g,` `)}`}function ia(){return`#!/bin/sh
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
`}function aa(){return`#!/bin/sh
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
${Zi.flatMap(e=>e.tools?.length?[`  ${e.tools.join(`, `).padEnd(14)}${e.title} — ${e.desc}`]:[]).join(`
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
`}function oa(){return`#!/bin/sh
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
`}async function sa(e,t,n,r=`644`){let i=``;for(let a=0;a<2;a++){let a=await e.exec(`/bin/sh`,[`-c`,`set -e
cd ~
case "$1" in */*) d=\${1%/*};; *) d=.;; esac
mkdir -p "$d"
cat > "$1.part"
chmod "$2" "$1.part"
mv -f "$1.part" "$1"`,`sh`,t,r],{input:n,timeout:2e4});if(a.exitCode===0)return;i=(a.stderr||a.stdout).trim()||`exit ${a.exitCode}`}throw Error(`writing ~/${t} failed: ${i}`)}function ca(e){return{manifest:{content:`${ra(e)}\n`},".test":{content:e.installed?`${e.installed}\n`:``},"install.sh":{content:ta(e),mode:493},"run.sh":{content:na(e),mode:493},...e.files??{}}}async function la(e,t){let n=await e.exec(`/bin/sh`,[`-c`,`mkdir -p ~/.local/bin "$HOME/.apps" && echo ok`],{timeout:15e3});if(n.exitCode!==0)throw Error(`making the app dirs failed: ${(n.stderr||n.stdout).trim()||`exit ${n.exitCode}`}`);for(let t of Zi)for(let[n,r]of Object.entries(ca(t)))await sa(e,`.apps/${t.id}/${n}`,r.content,(r.mode??420).toString(8));await sa(e,`.local/bin/cod-help`,aa(),`755`),await sa(e,`.local/bin/apps`,oa(),`755`),await sa(e,`.local/bin/paint-test`,ia(),`755`),t?.(`App catalog written: ${Zi.map(e=>e.id).join(`, `)} (~/.apps), cod-help, apps and paint-test (~/.local/bin)`)}async function ua(e){let t=[`cd ~ || exit 1`];for(let e of Zi){if(!e.installed){t.push(`echo '${e.id} ok'`);continue}t.push(`( cd "$HOME/.apps/${e.id}" && eval ${Qi(e.installed)} ) >/dev/null 2>&1 && echo '${e.id} ok' || echo '${e.id} no'`)}let n=await e.exec(`/bin/sh`,[`-c`,t.join(`
`)],{timeout:3e4});if(n.exitCode!==0||!n.stdout.trim())return null;let r={};for(let e of n.stdout.split(`
`)){let[t,n]=e.trim().split(/\s+/);t&&(n===`ok`||n===`no`)&&(r[t]=n===`ok`)}return r}const da=`0.3.0-261202-b033dc7`,fa=`40dfbfcc17a27e59ad185783daf8ede9be897144`,pa=`unkernel@${da}/dist/web.mjs`,ma=[`https://cdn.jsdelivr.net/npm/${pa}`,`https://fastly.jsdelivr.net/npm/${pa}`,`https://gcore.jsdelivr.net/npm/${pa}`,`https://unpkg.com/${pa}`],ha=[{name:`jsDelivr (npm mirror)`,url:`https://cdn.jsdelivr.net/npm/@ai-ecoverse/slicc-alpine@0.2.0-261127-3b71fa5-1/rootfs/alpine.erofs`},{name:`jsDelivr fastly (npm mirror)`,url:`https://fastly.jsdelivr.net/npm/@ai-ecoverse/slicc-alpine@0.2.0-261127-3b71fa5-1/rootfs/alpine.erofs`},{name:`GitHub (raw)`,url:`https://raw.githubusercontent.com/mightyhammerheadtree/cod-unkernel/${fa}/distros/alpine.erofs`},{name:`jsDelivr (repo)`,url:`https://cdn.jsdelivr.net/gh/mightyhammerheadtree/cod-unkernel@${fa}/distros/alpine.erofs`}],ga=[`wss://wisp.unkernel.dev:6680/`,`wss://wisp.mercurywork.shop/`];function _a(e){try{let t=e.localStorage?.getItem(`cod-unkernel`);if(!t)return{};let n=JSON.parse(t);return n&&typeof n==`object`?n:{}}catch{return{}}}function va(e){return{size:e.size,flags:1,blockSize:512,async read(t,n){for(let r of n){let n=Math.min(t+r.length,e.size);if(t>=e.size||n<=t)r.fill(0);else{let i=await e.slice(t,n).arrayBuffer(),a=new Uint8Array(i);r.set(a.subarray(0,Math.min(a.length,r.length))),a.length<r.length&&r.fill(0,a.length)}t=n}},async write(){throw Error(`the distro image is read-only`)}}}var ya=class extends Error{step;problems;hint;constructor(e,t,n={}){super(t,n.cause===void 0?void 0:{cause:n.cause}),this.name=`CodBootError`,this.step=e,this.problems=n.problems??[],this.hint=n.hint}};const ba=[{id:`sdk`,label:`Loaded the unkernel SDK`},{id:`support`,label:`Checked browser features`},{id:`kernel`,label:`Downloaded unkernel.wasm`},{id:`compile`,label:`Compiled the kernel`},{id:`initramfs`,label:`Found the base initramfs`},{id:`distro`,label:`Attached the Alpine image`},{id:`datadisk`,label:`Attached the data disk /dev/wdb`},{id:`memory`,label:`Allocated kernel memory`},{id:`net`,label:`Network through Wisp`},{id:`linux`,label:`Started Linux`},{id:`userspace`,label:`Started the shell`},{id:`apps`,label:`Wrote the app catalog`}],xa=e=>`${(e/1048576).toFixed(e>=10*1048576?1:2)} MiB`;async function Sa(e,t){let n=await fetch(e,{mode:`cors`,credentials:`omit`});if(!n.ok)throw Error(`HTTP ${n.status} ${n.statusText}`.trim());let r=Number(n.headers.get(`content-length`))||0;if(!n.body){let e=new Uint8Array(await n.arrayBuffer());return t(e.length,e.length),e}let i=n.body.getReader(),a=[],o=0;for(;;){let{done:e,value:n}=await i.read();if(e)break;n&&(a.push(n),o+=n.length,t(o,r))}let s=new Uint8Array(o),c=0;for(let e of a)s.set(e,c),c+=e.length;return s}async function Ca(e){let t=globalThis.crypto?.subtle;if(!t)return null;let n=e.slice().buffer,r=await t.digest(`SHA-256`,n);return[...new Uint8Array(r)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}async function wa(e){let t=[];for(let n of ma)try{let t=await import(n);if(typeof t?.createKernel!=`function`)throw Error(`the module has no createKernel`);return e(`unkernel SDK ${da} loaded from ${Ea(n)}`),{sdk:t,source:n}}catch(r){t.push(`${Ea(n)}: ${$(r)}`),e(`Could not load the SDK from ${Ea(n)} (${$(r)})`)}throw new ya(`sdk`,`Could not load the unkernel SDK from any CDN`,{problems:t,hint:`The SDK comes from npm CDNs (jsDelivr, unpkg). Check the network, or any extension or policy blocking cdn.jsdelivr.net / unpkg.com, and try again.`})}async function Ta(e,t){let n=[];for(let{name:r,url:i}of ha)try{t(`Fetching the Alpine image from ${r}...`);let n=await Sa(i,e),a=await Ca(n);if(a&&a!==`2b4d5ce3a4eaec57d772bce26d15647b1fd9fd48d52eeb2563b3a1bd66735115`)throw Error(`sha256 mismatch (got ${a.slice(0,16)}..., want 2b4d5ce3a4eaec57...)`);return a||t(`Warning: no crypto.subtle here; the image was not checksum-verified`),t(`Alpine image verified (${xa(n.length)} from ${r})`),{blob:new Blob([n]),source:r}}catch(e){n.push(`${r}: ${$(e)}`),t(`${r} failed: ${$(e)}`)}return t(`No Alpine image source worked:\n${n.map(e=>`  ${e}`).join(`
`)}`),null}const Ea=e=>{try{return new URL(e).host}catch{return e}},$=e=>e instanceof Error?e.message:String(e);async function Da(e){let{events:t}=e,n=e.config??_a(globalThis),r=Date.now(),i=new Map,a=(e,n,r,a)=>{let o=a===void 0?n===`ok`||n===`warn`?i.get(e):void 0:Date.now()-a;n===`active`&&i.set(e,Date.now()),t.onStep({id:e,state:n,detail:r,ms:o})};a(`sdk`,`active`);let o=Date.now(),{sdk:s,source:c}=await wa(t.onLog).catch(e=>{throw a(`sdk`,`fail`,$(e)),e});a(`sdk`,`ok`,Ea(c),o),a(`support`,`active`),o=Date.now();let l=await s.checkSupport();if(!l.ok)throw a(`support`,`fail`,l.problems[0]),new ya(`support`,`This browser cannot run unkernel`,{problems:l.problems,hint:`unkernel needs WebAssembly with JSPI: Chrome or Edge 137+, Firefox 153+, or Safari 27+. Try an up-to-date browser on a desktop or phone.`});a(`support`,`ok`,l.memory64?`wasm, BigInt, JSPI, memory64`:`wasm, BigInt, JSPI`,o),a(`kernel`,`active`),o=Date.now();let u=s.bundledKernelUrl?.href??new URL(`unkernel.wasm`,c).href,d;try{d=await Sa(u,(e,t)=>{a(`kernel`,`active`,t?`${xa(e)} / ${xa(t)}`:xa(e),o)})}catch(e){throw a(`kernel`,`fail`,$(e)),new ya(`kernel`,`Could not download ${u}`,{cause:e,hint:`The kernel wasm (about 12 MiB) comes from the same CDN as the SDK. Check the network and try again.`})}a(`kernel`,`ok`,`${xa(d.length)} from ${Ea(u)}`,o),a(`compile`,`active`),o=Date.now();let f;try{f=await WebAssembly.compile(d.buffer)}catch(e){throw a(`compile`,`fail`,$(e)),new ya(`compile`,`Could not compile the kernel`,{cause:e})}a(`compile`,`ok`,void 0,o),a(`initramfs`,`active`),o=Date.now();let p=s.bundledBoot(f);if(!p.initrd)throw a(`initramfs`,`fail`,`the kernel bundle has no initramfs`),new ya(`initramfs`,`The kernel bundle carries no base initramfs`,{hint:`This should not happen with the released unkernel.wasm; try again.`});a(`initramfs`,`ok`,xa(p.initrd.length),o);let m=null,h=``;if(n.distro===`none`)a(`distro`,`warn`,`off (config): the base shell will boot`);else{a(`distro`,`active`,`searching for an image source...`),o=Date.now();let e=await Ta((e,t)=>a(`distro`,`active`,t?`${xa(e)} / ${xa(t)}`:xa(e),o),t.onLog);e?(m=e.blob,h=e.source,a(`distro`,`ok`,`${xa(m.size)} (${h})`,o)):a(`distro`,`warn`,`no image reachable: the base shell will boot`)}a(`datadisk`,`active`),o=Date.now();let g=null,_=`not attached`;if(p.datadisk)try{g=await s.openDataDisk({template:p.datadisk,onError:e=>t.onLog(`Data disk: ${$(e)}`)}),_=`changes are saved in this browser`}catch(e){_=`not attached (${$(e)}): changes are temporary`,t.onLog(`Data disk: ${$(e)}`)}else _=`not attached (the kernel bundle has no disk template): changes are temporary`;a(`datadisk`,g?`ok`:`warn`,_,o);let v=n.net===!1?[]:n.wisp??[...ga],y;if(v.length===0)a(`net`,`warn`,`off (config): the guest has no network device`);else{a(`net`,`active`),o=Date.now();try{y=s.wispBackend(v,{log:e=>t.onLog(e)}),a(`net`,`ok`,v.map(Ea).join(`, `),o)}catch(e){a(`net`,`warn`,`off (${$(e)})`)}}a(`linux`,`active`);let b=Date.now(),x=new TextDecoder,S=0,C;try{let e;try{e=s.createAudioOut({log:e=>t.onLog(e)})}catch(e){t.onLog(`Sound: ${$(e)}`)}C=await s.createKernel({kernel:f,distro:m?va(m):void 0,disks:g?[g]:[],net:y,sound:e,vsock:!0,display:{width:1024,height:768},onDisplay:e=>t.onDisplay(e),consoleSize:{cols:132,rows:34},memoryMiB:n.mem,onOutput:e=>{let n=x.decode(e,{stream:!0});n&&t.onConsole(n)},onProgress:e=>{e.stage===`memory`?(S=e.mib??0,a(`memory`,e.failures?.length?`warn`:`ok`,e.failures?.length?`${e.mib} MiB (${e.requestedMiB} MiB failed: ${e.failures.join(`; `)})`:`${e.mib} MiB ${e.memory64?`64-bit`:`32-bit`}`,b)):e.stage===`instantiate`&&a(`memory`,`ok`,`${S} MiB`,b)},log:e=>t.onLog(e)})}catch(e){a(`linux`,`fail`,$(e));let t=e;throw new ya(`linux`,`Linux did not start${t?.stage?` (${t.stage})`:``}: ${$(e)}`,{cause:e,hint:t?.stage===`memory`?`The browser could not allocate the kernel memory. Close other tabs, or set a smaller "mem" in localStorage "cod-unkernel".`:void 0})}S||(S=C.memoryMiB??0,a(`memory`,S?`ok`:`warn`,S?`${S} MiB`:void 0,b)),a(`linux`,`ok`,void 0,b);let w=m?C.distro?.distro??C.distro?.name??`alpine`:null;return a(`userspace`,`active`),Oa(C,t,w),ka(C,t,w!==null),{vm:C,sdk:s,distroName:w,dataDisk:!!g,memoryMiB:S,bootMs:Date.now()-r}}async function Oa(e,t,n){let r=Date.now()+45e3,i=``;for(;Date.now()<r;){try{let r=await e.exec(`/bin/sh`,[`-c`,`true`],{timeout:5e3});if(r.exitCode===0){t.onStep({id:`userspace`,state:`ok`,detail:n?`${n} is running`:`the shell is running`});return}i=`exit ${r.exitCode}`}catch(e){i=$(e)}await new Promise(e=>setTimeout(e,700))}t.onStep({id:`userspace`,state:`warn`,detail:`no answer from the shell yet (${i}); the console still works`})}async function ka(e,t,n){if(!n){t.onStep({id:`apps`,state:`warn`,detail:`the base shell has no app catalog (boot with an Alpine image)`});return}let r=Date.now()+45e3,i=``;for(;Date.now()<r;){try{let n=await e.exec(`/bin/sh`,[`-c`,`true`],{timeout:5e3});if(n.exitCode===0){await la(e,e=>t.onLog(e)),t.onStep({id:`apps`,state:`ok`,detail:Zi.map(e=>e.id).join(`, `)});return}i=`exit ${n.exitCode}`}catch(e){i=$(e)}await new Promise(e=>setTimeout(e,700))}t.onStep({id:`apps`,state:`warn`,detail:`app catalog not written yet (${i}); the Apps window tries again`})}async function Aa(e){try{await e.sync({timeout:1e4})}catch{}try{await e.stop({code:0,reason:`cod: powering off`})}catch{}}var ja=J(`<img alt="" class="step-spinner svelte-1ywbbn9"/>`),Ma=J(`<span class="step-detail svelte-1ywbbn9"> </span>`),Na=J(`<span class="step-ms svelte-1ywbbn9"> </span>`),Pa=J(`<li class="boot-step svelte-1ywbbn9"><span class="step-glyph svelte-1ywbbn9" aria-hidden="true"><!></span> <span class="step-label svelte-1ywbbn9"> </span> <!> <!></li>`),Fa=J(`<div class="booted svelte-1ywbbn9"><pre class="tux svelte-1ywbbn9" aria-hidden="true"></pre> <div class="booted-text"><div class="booted-line svelte-1ywbbn9"> </div> <div class="booted-sub svelte-1ywbbn9"> </div> <div class="booted-sub svelte-1ywbbn9">The Terminal window is open — type away</div></div></div>`),Ia=J(`<div class="boot-checklist svelte-1ywbbn9"><div class="boot-title svelte-1ywbbn9">unkernel</div> <div class="boot-subtitle svelte-1ywbbn9">Linux on WebAssembly · booting in this tab</div> <ol class="boot-steps svelte-1ywbbn9"></ol> <!></div>`),La=J(`<p class="error-message svelte-1ywbbn9"> </p>`),Ra=J(`<div class="overlay svelte-1ywbbn9"><div class="boot-card svelte-1ywbbn9"><h1 class="svelte-1ywbbn9">Machine powered off</h1> <!> <p class="error-hint svelte-1ywbbn9">Your changes are on the data disk, saved in this browser. Power on to
        boot back into them.</p> <button class="m3-layer svelte-1ywbbn9" type="button">Power on</button></div></div>`),za=J(`<li> </li>`),Ba=J(`<ul class="error-problems svelte-1ywbbn9"></ul>`),Va=J(`<p class="error-hint svelte-1ywbbn9"> </p>`),Ha=J(`<div class="overlay svelte-1ywbbn9"><div class="boot-card error-card svelte-1ywbbn9"><h1 class="svelte-1ywbbn9"> </h1> <p class="error-message svelte-1ywbbn9"> </p> <!> <!> <button class="m3-layer svelte-1ywbbn9" type="button">Try again</button></div></div>`),Ua=J(`<div class="display-idle svelte-1ywbbn9">No program has the display open. <br/> In a terminal run <code class="svelte-1ywbbn9">paint-test</code> (its first run installs
          Bun, the same as the Bun app), or any program that draws to <code class="svelte-1ywbbn9">/dev/fb0</code>.</div>`),Wa=J(`<div class="display-win svelte-1ywbbn9"><div aria-label="Display window title bar — drag to move" class="display-header svelte-1ywbbn9" role="toolbar" tabindex="-1"><span class="svelte-1ywbbn9"> </span> <button aria-label="Hide the display window" class="display-close m3-layer svelte-1ywbbn9" type="button">×</button></div> <div class="display-body svelte-1ywbbn9"><canvas aria-label="The guest's framebuffer" tabindex="0" class="svelte-1ywbbn9"></canvas> <!></div></div>`),Ga=J(`<p class="apps-error svelte-1ywbbn9"> </p>`),Ka=J(`<p class="app-net svelte-1ywbbn9">this machine has no network device</p>`),qa=J(`<li class="app-tile svelte-1ywbbn9"><button class="app-open svelte-1ywbbn9" type="button"><span class="app-glyph svelte-1ywbbn9" aria-hidden="true"> </span> <span class="app-names svelte-1ywbbn9"><span class="app-title svelte-1ywbbn9"> </span> <span class="app-state svelte-1ywbbn9"> </span></span></button> <p class="app-desc svelte-1ywbbn9"> </p> <!> <button class="app-remove svelte-1ywbbn9" type="button">remove</button></li>`),Ja=J(`<div class="apps-window svelte-1ywbbn9"><h2 class="svelte-1ywbbn9">Apps</h2> <p class="apps-note svelte-1ywbbn9">Apps are scripts and packages written into the machine (~/.apps/&lt;id&gt;),
      installed and run from a Terminal tab. The same catalog is in the
      machine's shell: <code class="svelte-1ywbbn9">apps</code>, <code class="svelte-1ywbbn9">help</code>.</p> <!> <ul class="app-list svelte-1ywbbn9"></ul></div>`),Ya=J(`<div class="system-card svelte-1ywbbn9"><h2 class="svelte-1ywbbn9">System</h2> <dl class="svelte-1ywbbn9"><dt class="svelte-1ywbbn9">Machine</dt> <dd class="svelte-1ywbbn9"> <!></dd> <dt class="svelte-1ywbbn9">Kernel</dt> <dd class="svelte-1ywbbn9"> </dd> <dt class="svelte-1ywbbn9">Memory</dt> <dd class="svelte-1ywbbn9"> </dd> <dt class="svelte-1ywbbn9">Root</dt> <dd class="svelte-1ywbbn9"> </dd> <dt class="svelte-1ywbbn9">Network</dt> <dd class="svelte-1ywbbn9"> </dd> <dt class="svelte-1ywbbn9">Devices</dt> <dd class="svelte-1ywbbn9">/dev/fb0 1024×768 · evdev keyboard and mouse · ALSA and /dev/dsp · vsock</dd> <dt class="svelte-1ywbbn9">Booted in</dt> <dd class="svelte-1ywbbn9"> </dd></dl> <p class="system-credits svelte-1ywbbn9">The machine is <a href="https://github.com/pithings/unkernel" target="_blank" rel="noreferrer" class="svelte-1ywbbn9">unkernel</a>,
      a real Linux kernel compiled to WebAssembly. Cod boots it in this tab from
      npm CDNs — no server, nothing installed.</p></div>`),Xa=J(`<button class="app-entry m3-layer svelte-1ywbbn9" type="button"><span class="svelte-1ywbbn9">Power on</span></button>`),Za=J(`<div class="backdrop svelte-1ywbbn9" aria-hidden="true"><div class="backdrop-glow svelte-1ywbbn9"></div></div> <div><!></div> <!> <!> <!> <!> <!> <!> <div><nav class="bar svelte-1ywbbn9" aria-label="Open windows"><button type="button" title="Terminal — the machine's console and shells"><span class="svelte-1ywbbn9">Terminal</span></button> <button type="button" title="Apps — the app catalog"><span class="svelte-1ywbbn9">Apps</span></button> <button type="button" title="Display — the guest's /dev/fb0"><span class="svelte-1ywbbn9">Display</span></button> <button type="button" title="System info"><span class="svelte-1ywbbn9"> </span></button> <!></nav></div>`,1);const Qa={hash:`svelte-1ywbbn9`,code:`.backdrop.svelte-1ywbbn9 {position:fixed;z-index:0;inset:0;overflow:hidden;background:radial-gradient(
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

  /* ---- system card ---- */.apps-window.svelte-1ywbbn9 {position:fixed;z-index:95;bottom:3rem;left:50%;width:min(34rem, calc(100vw - 1rem));max-height:min(70dvh, 34rem);overflow-y:auto;translate:-50% 0;padding:1rem 1.25rem;border-radius:1rem;background:var(--m3c-surface-container-low);color:var(--m3c-on-surface);box-shadow:0 1rem 3rem rgb(0 0 0 / 35%);font-size:0.8125rem;h2:where(.svelte-1ywbbn9) {margin:0 0 0.5rem;font-size:1rem;}}.apps-note.svelte-1ywbbn9 {margin:0 0 0.75rem;color:var(--m3c-on-surface-variant);font-size:0.75rem;line-height:1.4;code:where(.svelte-1ywbbn9) {padding:0 0.25rem;border-radius:0.25rem;background:var(--m3c-surface-container-high);}}.apps-error.svelte-1ywbbn9 {margin:0 0 0.75rem;padding:0.5rem 0.75rem;border-radius:0.5rem;background:var(--m3c-error-container);color:var(--m3c-on-error-container);font-size:0.75rem;line-height:1.4;}.app-list.svelte-1ywbbn9 {display:flex;flex-direction:column;gap:0.5rem;margin:0;padding:0;list-style:none;}.app-tile.svelte-1ywbbn9 {padding:0.625rem 0.75rem;border-radius:0.75rem;background:var(--m3c-surface-container);}.app-open.svelte-1ywbbn9 {display:flex;align-items:center;gap:0.625rem;width:100%;border:0;padding:0;background:none;color:inherit;text-align:left;cursor:pointer;font:inherit;&:hover .app-title:where(.svelte-1ywbbn9) {text-decoration:underline;}}.app-glyph.svelte-1ywbbn9 {display:grid;place-items:center;width:2.25rem;height:2.25rem;flex:none;border-radius:0.625rem;background:var(--m3c-primary-container);color:var(--m3c-on-primary-container);font-size:1.125rem;}.app-names.svelte-1ywbbn9 {display:flex;flex-direction:column;min-width:0;}.app-title.svelte-1ywbbn9 {font-weight:650;}.app-state.svelte-1ywbbn9 {color:var(--m3c-on-surface-variant);font-size:0.6875rem;&[data-state='not installed'] {color:var(--m3c-error);}&[data-state='installing'] {color:var(--m3c-primary);}}.app-desc.svelte-1ywbbn9 {margin:0.375rem 0 0;color:var(--m3c-on-surface-variant);font-size:0.75rem;line-height:1.4;}.app-net.svelte-1ywbbn9 {margin:0.25rem 0 0;color:var(--m3c-error);font-size:0.6875rem;}.app-remove.svelte-1ywbbn9 {margin-top:0.375rem;border:0;padding:0;background:none;color:var(--m3c-on-surface-variant);cursor:pointer;font-size:0.6875rem;text-decoration:underline;&:hover {color:var(--m3c-error);}}.system-card.svelte-1ywbbn9 {position:fixed;z-index:95;bottom:3rem;left:50%;width:min(30rem, calc(100vw - 1rem));max-height:min(70dvh, 34rem);overflow-y:auto;translate:-50% 0;padding:1rem 1.25rem;border-radius:1rem;background:var(--m3c-surface-container-low);color:var(--m3c-on-surface);box-shadow:0 1rem 3rem rgb(0 0 0 / 35%);font-size:0.8125rem;h2:where(.svelte-1ywbbn9) {margin:0 0 0.5rem;font-size:1rem;}dl:where(.svelte-1ywbbn9) {display:grid;grid-template-columns:auto 1fr;gap:0.25rem 1rem;margin:0;}dt:where(.svelte-1ywbbn9) {color:var(--m3c-on-surface-variant);font-weight:650;white-space:nowrap;}dd:where(.svelte-1ywbbn9) {margin:0;overflow-wrap:anywhere;}}.system-credits.svelte-1ywbbn9 {margin:0.75rem 0 0;color:var(--m3c-on-surface-variant);a:where(.svelte-1ywbbn9) {color:var(--m3c-primary);}}

  /* ---- dock ---- */.bar-anchor.svelte-1ywbbn9 {display:contents;--transition: 220ms cubic-bezier(0.2, 0, 0, 1);}.bar.svelte-1ywbbn9 {position:fixed;z-index:100;bottom:0;left:50%;display:flex;align-items:center;gap:0.25rem;width:max-content;max-width:calc(100vw - 1rem);height:2.25rem;overflow:visible;padding:0.25rem;background:transparent;translate:-50% 0;transition:height var(--transition),
      width var(--transition),
      padding var(--transition),
      border-radius var(--transition);&::after {position:absolute;bottom:0.1875rem;left:50%;width:2.75rem;height:0.25rem;border-radius:999px;background:var(--m3c-primary-container);content:'';translate:-50% 0;transition:opacity var(--transition),
        visibility var(--transition);}}.bar-anchor.svelte-1ywbbn9:not(:hover, :focus-within, .force-expand) > .bar:where(.svelte-1ywbbn9) {width:3.5rem;height:0.75rem;padding:0;}.bar-anchor.svelte-1ywbbn9:is(:where(.svelte-1ywbbn9):hover, :where(.svelte-1ywbbn9):focus-within, .force-expand:where(.svelte-1ywbbn9)) > .bar:where(.svelte-1ywbbn9)::after {visibility:hidden;opacity:0;}.bar-anchor.svelte-1ywbbn9:not(:hover, :focus-within, .force-expand) > .bar:where(.svelte-1ywbbn9) > button:where(.svelte-1ywbbn9) {width:0;min-width:0;padding-inline:0;visibility:hidden;}.bar.svelte-1ywbbn9 button:where(.svelte-1ywbbn9) {position:relative;display:flex;align-items:center;justify-content:center;min-width:5.25rem;max-width:12rem;height:1.75rem;border:0;border-radius:0.5rem;padding:0 0.625rem;background:var(--m3c-surface-container-low);color:var(--m3c-on-surface);text-align:center;cursor:pointer;transition:width var(--transition),
      min-width var(--transition),
      padding var(--transition),
      background 120ms;&:hover {background:var(--m3c-surface-container-high);}&.alive::after {position:absolute;bottom:0.2rem;left:50%;width:0.25rem;height:0.25rem;border-radius:999px;background:currentColor;content:'';opacity:0.75;translate:-50% 0;}span:where(.svelte-1ywbbn9) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:650;line-height:1.1;}}`};function $a(e,t){tt(t,!0),di(e,Qa);let n=`console`,r=`task-boot`,i=_a(t.appWindow);function a(){let e={};for(let t of ba)e[t.id]={state:`pending`};return e}let o=e=>e===`alpine`?`Alpine`:e??`Shell`,s=e=>{try{return new URL(e).host}catch{return e}},c=I(`booting`),l=I(vn(a())),u=I(null),d=I(null),f=I(null),p=I(!1),m=I(!1),h=I(vn([])),g=I(!1),_=I(`tasks`),v=I(null),y=I(!1),b=I(vn({x:-1,y:-1})),x=I(!1),S=I(void 0),C,w=I(!1),ee=I(vn({})),te=I(null),ne=I(null),T=null,re=null,ie=I(null),E=new Map,ae=null,oe=!1,D=e=>e instanceof Error?e.message:String(e),se=Zt(()=>ba.map(e=>({...e,...K(l)[e.id]}))),ce=Zt(()=>K(c)===`running`?o(K(ie)):K(c)===`booting`?`Booting…`:K(c)===`off`?`Powered off`:`Failed`),le=Zt(()=>()=>i.net===!1||i.wisp&&i.wisp.length===0?`off (no network device)`:i.wisp?.length?`Wisp: ${i.wisp.map(s).join(`, `)}`:`Wisp: the project defaults`),ue=e=>e===void 0?``:e>=1e3?`${(e/1e3).toFixed(2)} s`:`${e} ms`,de=()=>K(h).filter(e=>e.kind===`terminal`&&e.id!==n).length,fe=e=>K(te)===e.id?`installing`:e.installed&&K(ee)[e.id]===!1?`not installed`:`ready`,pe=async()=>{if(!T||K(c)!==`running`)return null;let e=await ua(T);return e&&L(ee,e,!0),e},me=async e=>{if(!T||K(c)!==`running`||K(te))return;if(K(ie))try{await la(T,e=>be(r,`stdout`,e.endsWith(`
`)?e:`${e}\n`))}catch(e){L(ne,`Writing the app catalog failed: ${D(e)}`);return}if(i.net===!1||i.wisp&&i.wisp.length===0){L(ne,`${e.title} needs the network (it fetches what it installs), and this machine booted without one. Set "wisp" in localStorage "cod-unkernel", or boot with the defaults.`);return}L(ne,null),L(te,e.id,!0);let n=`app-${e.id}`,a=K(h).find(e=>e.id===n);if(a){if(a.running){L(te,null),L(g,!0),L(_,n);return}Te(n)}L(h,[...K(h),{id:n,title:e.title,kind:`terminal`,running:!0,started:!0,failed:!1,collapsed:!1,lines:[{stream:`system`,text:`Starting the ${e.title} app… (the tab runs ~/.apps/${e.id}/run.sh)\n`}]}],!0),L(_,n),L(g,!0);try{let r=await T.spawn(`/bin/sh`,[`-lc`,`trap : INT
printf '\\033[90m$ cd ~/%s && ./run.sh\\033[0m\\n' "$1"
cd && cd "$1" && ./run.sh
s=$?
printf '\\033[90m[run.sh ended (status %s); ./run.sh runs it again]\\033[0m\\n' "$s"
exec \${SHELL:-/bin/sh} -l`,`sh`,`.apps/${e.id}`,e.id],{cols:132,rows:34});E.set(n,r),we(n,r),t.appWindow.setTimeout(O,50)}catch(t){xe(n,!0,`\nCould not start ${e.title}: ${D(t)}\n`),L(ne,D(t),!0)}finally{L(te,null),pe()}},he=async e=>{if(!(!T||K(c)!==`running`)){L(ne,null);try{let t=await T.exec(`/bin/sh`,[`-c`,`rm -rf "$HOME/.apps/${e.id}"`],{timeout:15e3});if(t.exitCode!==0)throw Error((t.stderr||t.stdout).trim()||`exit ${t.exitCode}`);Te(`app-${e.id}`),await pe()}catch(t){L(ne,`Removing ${e.id} failed: ${D(t)}`)}}},ge=async()=>{L(c,`booting`),L(d,null),L(f,null),L(u,null),L(p,!1),L(m,!1),L(l,a(),!0),L(h,[{id:r,title:`Booting unkernel`,kind:`task`,running:!0,started:!0,failed:!1,collapsed:!0,lines:[]},{id:n,title:`unkernel`,kind:`terminal`,running:!0,started:!0,failed:!1,collapsed:!1,lines:[]}],!0),L(_,n),L(g,!1),L(y,!1),L(v,null),L(w,!1),L(ee,{},!0),L(te,null),L(ne,null);for(let e of E.values())try{e.kill()}catch{}E.clear(),T=null,re=null,L(ie,null);try{_e(await Da({config:i,events:{onStep:e=>{L(l,{...K(l),[e.id]:{state:e.state,detail:e.detail,ms:e.ms??K(l)[e.id]?.ms}},!0)},onLog:e=>be(r,`stdout`,e.endsWith(`
`)?e:`${e}\n`),onConsole:e=>be(n,`stdout`,e),onDisplay:e=>{L(v,e,!0),e?Oe():K(c)===`running`&&L(y,!1)}}}))}catch(e){let t=e instanceof ya;L(c,`error`),L(d,{title:t?`unkernel did not boot`:`Something went wrong booting unkernel`,message:D(e),problems:t?e.problems:[],hint:t?e.hint:void 0},!0),xe(r,!0,`\nBoot failed: ${D(e)}\n`),L(h,K(h).map(e=>e.id===n?{...e,running:!1,lines:[...e.lines,{stream:`system`,text:`
The machine did not start. Open the Tasks tab for the log, or press Try again.
`}].slice(-1200)}:e),!0)}},_e=e=>{T=e.vm,re=e.sdk,L(ie,e.distroName,!0),L(u,{ms:e.bootMs,distro:e.distroName,memoryMiB:e.memoryMiB,dataDisk:e.dataDisk},!0),L(c,`running`),L(h,K(h).map(t=>t.id===n?{...t,title:o(e.distroName)}:t),!0),xe(r,!1,`
Boot complete.
`),L(_,n),e.distroName&&(async()=>{try{if(await pe())return;await la(e.vm,e=>be(r,`stdout`,e.endsWith(`
`)?e:`${e}\n`)),L(ee,await ua(e.vm)??{},!0)}catch(e){L(ne,`Writing the app catalog failed: ${D(e)}`)}})(),t.appWindow.setTimeout(()=>{L(p,!0),L(g,!0),t.appWindow.setTimeout(O,80)},1500),t.appWindow.setTimeout(O,300),e.vm.exited.then(e=>ve(e)),t.appWindow.setTimeout(()=>{t.appWindow.document.querySelector(`[data-terminal-id="${n}"]`)?.focus({preventScroll:!0})},1600)},ve=e=>{if(K(c)===`running`){L(c,`off`),L(f,e,!0),L(y,!1),L(v,null);for(let e of E.values())try{e.kill()}catch{}E.clear(),L(w,!1),L(ee,{},!0),L(h,K(h).map(t=>t.id===n?{...t,running:!1,lines:[...t.lines,{stream:`system`,text:`\nMachine powered off (${e.kind}${e.code?`, code ${e.code}`:``}${e.reason?`: ${e.reason}`:``}). Press Power on to boot back into it — your changes are on the data disk.\n`}].slice(-1200)}:t.kind===`terminal`&&t.running?{...t,running:!1,lines:[...t.lines,{stream:`system`,text:`
The machine powered off.
`}].slice(-1200)}:t),!0)}},ye=async()=>{T&&=(await Aa(T),null),await ge()},be=(e,t,n)=>{L(h,K(h).map(r=>r.id===e?{...r,lines:[...r.lines,{stream:t,text:n}].slice(-1200)}:r),!0)},xe=(e,t,n)=>{L(h,K(h).map(r=>r.id===e?{...r,running:!1,failed:t,collapsed:!0,lines:[...r.lines,{stream:`system`,text:n}].slice(-1200)}:r),!0)},Se=(e,t)=>{if(e===n){T?.write(t);return}let r=E.get(e);r&&r.write(t).catch(t=>be(e,`stderr`,D(t)))},Ce=async()=>{if(!T||K(c)!==`running`||de()>=9)return;let e=`shell-${Date.now()}`,n=de()+1;L(h,[...K(h),{id:e,title:`Shell ${n}`,kind:`terminal`,running:!0,started:!0,failed:!1,collapsed:!1,lines:[]}],!0),L(_,e),L(g,!0);try{let n=await T.spawn();E.set(e,n),we(e,n),t.appWindow.setTimeout(O,50)}catch(t){xe(e,!0,`\nCould not start the shell: ${D(t)}\n`)}},we=async(e,t)=>{let n=new TextDecoder;try{let r=t.output.getReader();for(;;){let{done:t,value:i}=await r.read();if(t)break;if(i&&i.length){let t=n.decode(i,{stream:!0});t&&be(e,`stdout`,t)}}let i=n.decode();i&&be(e,`stdout`,i)}catch(t){be(e,`stderr`,`\n${D(t)}\n`)}let r=`
Shell exited.
`,i=!1;try{await t.ended}catch(e){r=`\nShell failed: ${D(e)}\n`,i=!0}E.delete(e),L(h,K(h).map(t=>t.id===e?{...t,running:!1,failed:i,lines:[...t.lines,{stream:`system`,text:r}].slice(-1200)}:t),!0)},Te=e=>{if(e===n)return;let t=E.get(e);if(E.delete(e),t)try{t.kill()}catch{}L(h,K(h).filter(t=>t.id!==e),!0),K(_)===e&&L(_,n)},Ee=e=>{L(_,e,!0),L(g,!0),t.appWindow.setTimeout(O,60)},De=e=>{L(h,K(h).map(t=>t.id===e?{...t,collapsed:!t.collapsed}:t),!0)},O=()=>{let e=t.appWindow.document.querySelector(`[data-terminal-id="${K(_)}"]`),r=132,i=34;if(e&&e.clientWidth>0&&e.clientHeight>0){let n=t.appWindow.getComputedStyle(e),a=parseFloat(n.fontSize)||14,o=a*.6,s=parseFloat(n.lineHeight)||a*1.3;r=Math.max(20,Math.min(400,Math.floor((e.clientWidth-24)/o))),i=Math.max(5,Math.min(200,Math.floor((e.clientHeight-16)/s)))}K(_)===n?T?.resize(r,i):E.get(K(_))?.resize(r,i)};Un(()=>{let e=()=>{K(g)&&O()};return t.appWindow.addEventListener(`resize`,e),()=>t.appWindow.removeEventListener(`resize`,e)}),Un(()=>{let e=()=>{T?.sync({timeout:3e3}).catch(()=>{})};return t.appWindow.addEventListener(`pagehide`,e),()=>t.appWindow.removeEventListener(`pagehide`,e)}),Un(()=>{oe||(oe=!0,ge())});let Oe=()=>{K(b).x<0&&L(b,{x:Math.max(16,t.appWindow.innerWidth-560),y:24},!0),L(m,!1),L(y,!0)},ke=()=>{K(y)?L(y,!1):Oe()},Ae=e=>{e.target.closest(`button`)||(C={dx:e.clientX-K(b).x,dy:e.clientY-K(b).y},e.currentTarget.setPointerCapture(e.pointerId))},je=e=>{C&&L(b,{x:Math.min(Math.max(0,e.clientX-C.dx),Math.max(0,t.appWindow.innerWidth-120)),y:Math.min(Math.max(0,e.clientY-C.dy),Math.max(0,t.appWindow.innerHeight-60))},!0)},Me=e=>{if(!C)return;C=void 0;let t=e.currentTarget;t.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture(e.pointerId)},Ne=e=>{let t=re?.domButtonToLinux?.(e);if(t!==void 0)return t;let n=re?.BTN_LEFT??272,r=re?.BTN_MIDDLE??274,i=re?.BTN_RIGHT??273;return e===0?n:e===1?r:e===2?i:e===3?275:276},Pe=e=>{let t=T?.evdev;if(!t||!K(v))return;let n=re?.DOM_CODE_TO_LINUX?.[e.code];if(n===void 0)return;let r=e.type===`keydown`;t.key(n,r)&&e.preventDefault()},Fe=e=>{let t=T?.evdev;if(!t?.mouseOpen||!K(v))return;let n=e.currentTarget.getBoundingClientRect();if(!n.width||!n.height)return;let r=(e.clientX-n.left)/n.width*K(v).width,i=(e.clientY-n.top)/n.height*K(v).height;t.moveTo(Math.round(r),Math.round(i))},Ie=e=>{let t=T?.evdev;!t||!K(v)||(e.currentTarget.focus({preventScroll:!0}),t.button(Ne(e.button),!0)&&e.preventDefault())},Le=e=>{let t=T?.evdev;!t?.mouseOpen||!K(v)||t.button(Ne(e.button),!1)},k=e=>{let t=T?.evdev;!t?.mouseOpen||!K(v)||t.wheel(e.deltaY<0?1:-1)&&e.preventDefault()},Re=()=>{T?.evdev?.releaseAll()};Un(()=>{if(!K(y)||K(c)!==`running`)return;let e=!1,n=0,r=()=>{e||(A(),n=t.appWindow.requestAnimationFrame(r))};return n=t.appWindow.requestAnimationFrame(r),()=>{e=!0,t.appWindow.cancelAnimationFrame(n)}});let A=()=>{let e=K(S);if(!e||!T||K(x))return;let r=T.frame();if(!r)return;let i=e.getContext(`2d`);if(!i)return;if(e.width!==r.width||e.height!==r.height||!ae||ae.width!==r.width||ae.height!==r.height){e.width=r.width,e.height=r.height;let n=t.appWindow.ImageData;ae=new n(r.width,r.height)}let a=ae;if(a)try{a.data.set(r.data),i.putImageData(a,0,0)}catch(e){L(x,!0),be(n,`system`,`\nDisplay: could not draw the framebuffer (${D(e)}).\n`)}};var j=Za(),ze=z(Mn(j),2);let Ve;var He=R(ze),Ue=e=>{var t=Ia(),n=z(R(t),4);ii(n,21,()=>K(se),e=>e.id,(e,t)=>{var n=Pa(),r=R(n),i=R(r),a=e=>{Y(e,Jr(`[\xA0\xA0]`))},o=e=>{var t=ja();B(()=>Q(t,`src`,Fi)),Y(e,t)},s=e=>{Y(e,Jr(`[\xA0OK\xA0]`))},c=e=>{Y(e,Jr(`[warn]`))},l=e=>{Y(e,Jr(`[FAIL]`))};Z(i,e=>{K(t).state===`pending`?e(a):K(t).state===`active`?e(o,1):K(t).state===`ok`?e(s,2):K(t).state===`warn`?e(c,3):e(l,-1)}),M(r);var u=z(r,2),d=R(u,!0);M(u);var f=z(u,2),p=e=>{var n=Ma(),r=R(n,!0);M(n),B(()=>X(r,K(t).detail)),Y(e,n)};Z(f,e=>{K(t).detail&&e(p)});var m=z(f,2),h=e=>{var n=Na(),r=R(n,!0);M(n),B(e=>X(r,e),[()=>ue(K(t).ms)]),Y(e,n)};Z(m,e=>{K(t).ms!==void 0&&K(t).state!==`pending`&&K(t).state!==`active`&&e(h)}),M(n),B(()=>{Q(n,`data-state`,K(t).state),X(d,K(t).label)}),Y(e,n)}),M(n);var r=z(n,2),i=e=>{var t=Fa(),n=R(t);n.textContent=` ▀▄▀▀
▄▀▀▀▀▀▄
█▀▀██▀▀█
▀▀▀▀▀▀▀▀`;var r=z(n,2),i=R(r),a=R(i);M(i);var s=z(i,2),c=R(s);M(s),Be(2),M(r),M(t),B((e,t)=>{X(a,`Booted in ${e??``} s`),X(c,`${t??``} · ${K(u).memoryMiB??``} MiB ·
              ${K(u).dataDisk?`disk saved`:`no data disk`}`)},[()=>(K(u).ms/1e3).toFixed(2),()=>o(K(u).distro)]),Y(e,t)};Z(r,e=>{K(c)===`running`&&K(u)&&e(i)}),M(t),Y(e,t)};Z(He,e=>{(K(c)===`booting`||K(c)===`running`&&!K(p))&&e(Ue)}),M(ze);var We=z(ze,2),Ge=e=>{var t=Ra(),n=R(t),r=z(R(n),2),i=e=>{var t=La(),n=R(t,!0);M(t),B(()=>X(n,K(f).kind===`halt`?`The guest shut down cleanly.`:`The kernel ended (${K(f).kind}${K(f).code?`, code ${K(f).code}`:``})${K(f).reason?`: ${K(f).reason}`:``}.`)),Y(e,t)};Z(r,e=>{K(f)&&e(i)});var a=z(r,4);M(n),M(t),q(`click`,a,()=>void ye()),Y(e,t)};Z(We,e=>{K(c)===`off`&&e(Ge)});var Ke=z(We,2),qe=e=>{var t=Ha(),n=R(t),r=R(n),i=R(r,!0);M(r);var a=z(r,2),o=R(a,!0);M(a);var s=z(a,2),c=e=>{var t=Ba();ii(t,21,()=>K(d).problems,ei,(e,t)=>{var n=za(),r=R(n,!0);M(n),B(()=>X(r,K(t))),Y(e,n)}),M(t),Y(e,t)};Z(s,e=>{K(d).problems.length&&e(c)});var l=z(s,2),u=e=>{var t=Va(),n=R(t,!0);M(t),B(()=>X(n,K(d).hint)),Y(e,t)};Z(l,e=>{K(d).hint&&e(u)});var f=z(l,2);M(n),M(t),B(()=>{X(i,K(d).title),X(o,K(d).message)}),q(`click`,f,()=>void ge()),Y(e,t)};Z(Ke,e=>{K(c)===`error`&&K(d)&&e(qe)});var Je=z(Ke,2);Xi(Je,{get terminals(){return K(h)},get open(){return K(g)},get activeTab(){return K(_)},onClose:()=>{L(g,!1)},onSelectTab:Ee,onToggleTask:De,onNewTerminal:()=>void Ce(),onTabClose:Te,onInput:Se});var Ye=z(Je,2),N=e=>{var t=Wa();let n;var r=R(t),i=R(r),a=R(i);M(i);var o=z(i,2);M(r);var s=z(r,2),c=R(s);Pi(c,e=>L(S,e),()=>K(S));var l=z(c,2),u=e=>{Y(e,Ua())};Z(l,e=>{K(v)||e(u)}),M(s),M(t),B(()=>{n=Si(t,``,n,{left:`${K(b).x??``}px`,top:`${K(b).y??``}px`}),X(a,`Display${K(v)?` · ${K(v).width}×${K(v).height}`:` · idle`}`)}),q(`pointerdown`,r,Ae),q(`pointermove`,r,je),q(`pointerup`,r,Me),Br(`pointercancel`,r,Me),q(`click`,o,()=>{L(y,!1)}),q(`keydown`,c,Pe),q(`keyup`,c,Pe),q(`pointermove`,c,Fe),q(`pointerdown`,c,Ie),q(`pointerup`,c,Le),Br(`wheel`,c,k),Br(`pointerleave`,c,Re),Y(e,t)};Z(Ye,e=>{K(y)&&e(N)});var Xe=z(Ye,2),Ze=e=>{var t=Ja(),n=z(R(t),4),r=e=>{var t=Ga(),n=R(t,!0);M(t),B(()=>X(n,K(ne))),Y(e,t)};Z(n,e=>{K(ne)&&e(r)});var a=z(n,2);ii(a,21,()=>Zi,e=>e.id,(e,t)=>{let n=Zt(()=>fe(K(t)));var r=qa(),a=R(r),o=R(a),s=R(o,!0);M(o);var c=z(o,2),l=R(c),u=R(l,!0);M(l);var d=z(l,2),f=R(d,!0);M(d),M(c),M(a);var p=z(a,2),m=R(p,!0);M(p);var h=z(p,2),g=e=>{Y(e,Ka())};Z(h,e=>{K(t).needsNet&&(i.net===!1||i.wisp&&i.wisp.length===0)&&e(g)});var _=z(h,2);M(r),B(e=>{Q(a,`title`,K(n)===`not installed`?`Install and run ${K(t).title}`:`Open ${K(t).title}`),X(s,e),X(u,K(t).title),Q(d,`data-state`,K(n)),X(f,K(n)===`installing`?`installing…`:K(n)===`not installed`?`not installed`:K(t).needsNet?`installs itself on first use`:`ready`),X(m,K(t).desc),Q(_,`title`,`Remove ${K(t).title}'s files from the machine (~/.apps/${K(t).id})`)},[()=>K(t).glyph??K(t).title.charAt(0)]),q(`click`,a,()=>void me(K(t))),q(`click`,_,()=>void he(K(t))),Y(e,r)}),M(a),M(t),Y(e,t)};Z(Xe,e=>{K(w)&&e(Ze)});var Qe=z(Xe,2),$e=e=>{var t=Ya(),n=z(R(t),2),r=z(R(n),2),i=R(r),a=z(i),s=e=>{Y(e,Jr(`(Alpine Linux 3.24, aarch64)`))},c=e=>{Y(e,Jr(`(the kernel's base shell, busybox)`))};Z(a,e=>{K(ie)?e(s):e(c,-1)}),M(r);var l=z(r,4),d=R(l);M(l);var f=z(l,4),p=R(f);M(f);var m=z(f,4),h=R(m);M(m);var g=z(m,4),_=R(g,!0);M(g);var v=z(g,8),y=R(v,!0);M(v),M(n),Be(2),M(t),B((e,t,n)=>{X(i,`${e??``} `),X(d,`unkernel 0.3.0-261202-b033dc7 · wasm with JSPI`),X(p,`${K(u)?.memoryMiB??`?`??``} MiB`),X(h,`read-only image + overlay${K(u)?.dataDisk?`; changes on /data, saved in this browser`:`; no data disk: changes are temporary`}`),X(_,t),X(y,n)},[()=>o(K(ie)),()=>K(le)(),()=>K(u)?`${(K(u).ms/1e3).toFixed(2)} s`:`—`]),Y(e,t)};Z(Qe,e=>{K(m)&&e($e)});var et=z(Qe,2);let rt;var it=R(et),at=R(it);let ot;var st=z(at,2);let ct;var lt=z(st,2);let ut;var dt=z(lt,2);let ft;var P=R(dt),pt=R(P,!0);M(P),M(dt);var mt=z(dt,2),ht=e=>{var t=Xa();B(()=>Q(t,`title`,K(c)===`off`?`Boot the machine again`:`Try booting again`)),q(`click`,t,()=>void(K(c)===`off`?ye():ge())),Y(e,t)};Z(mt,e=>{(K(c)===`off`||K(c)===`error`)&&e(ht)}),M(it),M(et),B(e=>{Ve=bi(ze,1,`boot-screen svelte-1ywbbn9`,null,Ve,{gone:K(p)||K(c)===`off`||K(c)===`error`}),rt=bi(et,1,`bar-anchor svelte-1ywbbn9`,null,rt,{"force-expand":K(c)===`booting`}),ot=bi(at,1,`app-entry m3-layer svelte-1ywbbn9`,null,ot,{alive:K(g)||K(h).length>0}),ct=bi(st,1,`app-entry m3-layer svelte-1ywbbn9`,null,ct,e),Q(st,`aria-expanded`,K(w)),ut=bi(lt,1,`app-entry m3-layer svelte-1ywbbn9`,null,ut,{alive:K(v)!==null}),ft=bi(dt,1,`app-entry m3-layer svelte-1ywbbn9`,null,ft,{alive:K(c)===`running`}),Q(dt,`aria-expanded`,K(m)),X(pt,K(ce))},[()=>({alive:K(w)||Zi.some(e=>K(h).some(t=>t.id===`app-${e.id}`&&t.running))})]),q(`click`,at,()=>{L(g,!K(g)),K(g)&&t.appWindow.setTimeout(O,60)}),q(`click`,st,()=>{L(w,!K(w)),K(w)&&(L(m,!1),pe())}),q(`click`,lt,ke),q(`click`,dt,()=>{L(m,!K(m)),K(m)&&(L(y,!1),L(w,!1))}),Y(e,j),nt()}Vr([`click`,`pointerdown`,`pointermove`,`pointerup`,`keydown`,`keyup`]);const eo=e=>{let{document:t,HTMLButtonElement:n,HTMLInputElement:r,HTMLLabelElement:i}=e,a=[],o=[],s=e=>{if(e instanceof n&&e.disabled||e instanceof r&&e.disabled)return!1;if(e instanceof i){let t=e.control;if(t instanceof r&&t.disabled)return!1}return!0},c=(n,r,i,a,o)=>{if(e.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let s=Math.hypot(Math.max(r,a-r),Math.max(i,o-i))*2.5,c=Math.max(Math.min(Math.log(s)*50,600),200),l=t.createElementNS(`http://www.w3.org/2000/svg`,`radialGradient`);l.id=`ripple-${Date.now()}-${Math.random().toString(36).slice(2)}`;for(let{offset:e,opacity:n}of[{offset:`0%`,opacity:`0.12`},{offset:`70%`,opacity:`0.12`},{offset:`100%`,opacity:`0`}]){let r=t.createElementNS(`http://www.w3.org/2000/svg`,`stop`);r.setAttribute(`offset`,e),r.setAttribute(`stop-color`,`currentColor`),r.setAttribute(`stop-opacity`,n),l.appendChild(r)}let u=t.createElementNS(`http://www.w3.org/2000/svg`,`circle`);u.setAttribute(`cx`,`${r}`),u.setAttribute(`cy`,`${i}`),u.setAttribute(`r`,`0`),u.setAttribute(`fill`,`url(#${l.id})`);let d=t.createElementNS(`http://www.w3.org/2000/svg`,`animate`);d.setAttribute(`attributeName`,`r`),d.setAttribute(`from`,`0`),d.setAttribute(`to`,`${s/2}`),d.setAttribute(`dur`,`${c}ms`),d.setAttribute(`fill`,`freeze`),d.setAttribute(`calcMode`,`spline`),d.setAttribute(`keySplines`,`0.4 0, 0.2 1`),u.appendChild(d);let f=t.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return f.classList.add(`active-ripple`),f.style.cssText=[`position: absolute`,`inset: 0`,`width: 100%`,`height: 100%`,`overflow: hidden`,`border-radius: inherit`,`pointer-events: none`].join(`;`),f.appendChild(l),f.appendChild(u),n.appendChild(f),()=>{let n=t.createElementNS(`http://www.w3.org/2000/svg`,`animate`);n.setAttribute(`attributeName`,`opacity`),n.setAttribute(`from`,`1`),n.setAttribute(`to`,`0`),n.setAttribute(`dur`,`800ms`),n.setAttribute(`fill`,`freeze`),n.setAttribute(`calcMode`,`spline`),n.setAttribute(`keySplines`,`0.4 0, 0.2 1`),u.appendChild(n),n.beginElement(),e.setTimeout(()=>f.remove(),800)}};t.documentElement.classList.add(`js`),t.addEventListener(`pointerdown`,e=>{if(e.button!==0)return;let t=e.target?.closest(`.m3-layer`);if(!t||!s(t))return;let n=t.getBoundingClientRect(),r=c(t,e.clientX-n.left,e.clientY-n.top,n.width,n.height);r&&a.push(r)});let l=()=>{for(let e of a)e();a.length=0};t.addEventListener(`pointerup`,l),t.addEventListener(`dragend`,l),t.addEventListener(`keydown`,e=>{if(e.repeat)return;let t=e.target?.closest(`.m3-layer`);if(!t||!s(t)||!(e.key===`Enter`||e.key===` `&&t.tagName===`BUTTON`))return;let n=t.getBoundingClientRect(),r=c(t,n.width/2,n.height/2,n.width,n.height);r&&o.push(r)}),t.addEventListener(`keyup`,()=>{for(let e of o)e();o.length=0})},to=(t,n,r)=>{let{document:a}=n;a.title=`New Tab`;let o=a.createElement(`style`);o.textContent=e+i,a.head.appendChild(o),eo(n),Yr($a,{target:a.body,props:{uid:t,appWindow:n,session:r}})},no=e=>{let t=new Map;return{start(e,n={}){if(t.has(e))throw Error(`spawn id already running: ${e}`);return new Promise((r,i)=>{t.set(e,{output:``,resolve:r,reject:i,resolveOnOutput:n.resolveOnOutput??(()=>!1),rejectOnOutput:n.rejectOnOutput??(()=>void 0)})})},handleOutput(n,r){let i=r?.id,a=i?t.get(i):void 0;if(!a){e(n,r?.data??r,i);return}let o=String(r?.data??``);a.output+=o,e(n,o,i);let s=a.rejectOnOutput(o);if(s){t.delete(i),a.reject(s);return}a.resolveOnOutput(o)&&(t.delete(i),a.resolve())},handleExit(e){let n=e?.id,r=n?t.get(n):void 0;if(!n||!r)return;t.delete(n);let i=e?.data,a=typeof i==`number`?i:i?.code??i?.exitCode??i?.status,o=typeof i==`number`?null:i?.signal;if(a===0&&!o){r.resolve();return}r.reject(Error(`${n} exited with code ${a??`unknown`} signal ${o??`null`}: ${r.output}`))}}},ro=(e,t,n)=>{let r=new WebSocket(`wss://scalinghub.codehs.com/user/${e}/spawn/?watch=true&EIO=3&transport=websocket`),i=!1,a={width:1100,height:800},o,s=new Promise(e=>{o=e}),c=(e,t)=>{if(!i||r.readyState!==WebSocket.OPEN)throw Error(`spawn socket is not open; cannot send ${e}`);r.send(`42${JSON.stringify([e,t])}`)};return t.setInterval(()=>{i&&r.readyState===WebSocket.OPEN&&c(`keepalive`,null)},2e4),r.addEventListener(`message`,e=>{if(typeof e.data==`string`){if(e.data.startsWith(`0`)){r.send(`40`);return}if(e.data===`40`){i=!0,o();return}if(e.data.startsWith(`42`)){let[t,r]=JSON.parse(e.data.slice(2));t===`stdout`?n.onStdout?.(r):t===`stderr`?n.onStderr?.(r):t===`exit`?n.onExit?.(r):t===`transferComplete`&&n.onTransferComplete?.(r);return}e.data===`2`&&r.send(`3`)}}),r.addEventListener(`close`,()=>{i=!1}),{ready:s,spawn(e){c(`spawn`,e)},kill(e){c(`kill`,{id:e})},input(e,t){c(`stdin`,{id:e,data:t})},resize(e,t){a={width:Math.max(1,Math.round(e)),height:Math.max(1,Math.round(t))},c(`resize`,{w:a.width,h:a.height})},transfer(e){c(`transfer`,e)}}},io=(e,t,n=()=>{})=>{let r=n,i=no((e,t,n)=>{r(e,t,n)}),a=[],o=ro(e,t,{onStdout:e=>i.handleOutput(`stdout`,e),onStderr:e=>i.handleOutput(`stderr`,e),onExit:e=>i.handleExit(e),onTransferComplete:()=>a.shift()?.()});return{ready:o.ready,setOutputHandler(e){r=e},spawnCommand:(e,t,n={})=>{let r=n.untracked?void 0:i.start(e,n);return o.spawn({cmd:`bash`,args:n.args??[`-lc`,t],id:e,options:{type:n.type??`normal`,env:n.env}}),r},kill(e){o.kill(e)},input(e,t){o.input(e,t)},resize(e,t){o.resize(e,t)},transfer(e){let t=new Promise(e=>{a.push(e)});return o.transfer(e),t}}},ao=(Math.random()*1e5).toFixed(0),oo=fetch(`https://scalinghub.codehs.com/hub/api/spinup/${ao}/config/default`,{credentials:`include`}),so=document.createElement(`style`);so.textContent=e+t,document.head.appendChild(so);const co=document.createElement(`button`);co.innerHTML=n,co.disabled=!0;const lo=document.createElement(`a`);lo.innerHTML=`Made by <span>${r} Abundance</span>, the makers of <u>0K</u>`,lo.href=`https://cdn.jsdelivr.net/gh/abndnce/b0k@main/jsdelivr/index.svg`,lo.target=`_blank`,document.body.replaceChildren(co,lo),oo.then(async()=>{let e=io(ao,window);await e.ready,co.disabled=!1,co.onclick=()=>{let t=window.open(`about:blank`,`_blank`);if(!t)throw Error(`failed to open`);to(ao,t,e)}});