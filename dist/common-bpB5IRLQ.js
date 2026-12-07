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
`;export{e as t};