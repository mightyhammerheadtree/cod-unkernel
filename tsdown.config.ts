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

export default defineConfig({
  platform: 'browser',
  // index: the hosted Cod page (dist/index.html boots it).
  // bootstrap: the CodeHS sandbox entry, which opens that page.
  // test: the local harness redirect to /dist/index.html.
  entry: ['src/cod/index.ts', 'src/bootstrap/index.ts', 'src/test/index.ts'],
  dts: false,
  // The exports map in package.json is written by hand.
  exports: false,
  minify: true,
  plugins: [sveltePlugin()],
  loader: {
    '.svg': 'text',
    '.webp': 'dataurl',
  },
});
