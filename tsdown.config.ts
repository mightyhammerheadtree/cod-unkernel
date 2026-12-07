import { defineConfig } from 'tsdown';
import { compile } from 'svelte/compiler';

const sveltePlugin = () => ({
  name: 'svelte',
  transform: {
    filter: { id: /\.svelte$/ },
    handler(code: string, id: string) {
      const compiled = compile(code, {
        filename: id,
        generate: 'client',
        css: 'injected',
      });

      return {
        code: compiled.js.code,
        map: compiled.js.map,
      };
    },
  },
});

const shared = {
  platform: 'browser',
  dts: false,
  // The exports map in package.json is written by hand.
  exports: false,
  minify: true,
  plugins: [sveltePlugin()],
  loader: {
    '.svg': 'text',
    '.webp': 'dataurl',
  },
} as const;

export default defineConfig([
  {
    ...shared,
    // Cod's page is an SVG on jsDelivr (jsDelivr serves GitHub .html as
    // text/plain). Its bundle is loaded as a classic script, so it must be
    // a single self-contained file with no import/export syntax.
    entry: ['src/cod/index.ts'],
    outputOptions: { codeSplitting: false },
  },
  {
    ...shared,
    // bootstrap: the CodeHS sandbox entry, which opens the Cod page.
    // test: the local harness redirect to that page.
    entry: ['src/bootstrap/index.ts', 'src/test/index.ts'],
    clean: false,
  },
]);
