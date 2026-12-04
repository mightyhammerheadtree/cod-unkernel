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
  // index.js: the CodeHS page entry (mounted from the sandbox tab).
  // test.js: the local harness entry (test.html + serve.mjs), which mounts
  // the same app without CodeHS.
  entry: ['src/bootstrap/index.ts', 'src/test/index.ts'],
  dts: false,
  // The exports map in package.json is written by hand: "." is the CodeHS
  // entry (dist/bootstrap/index.js), "./test" the local harness one.
  exports: false,
  minify: true,
  plugins: [sveltePlugin()],
  loader: {
    '.svg': 'text',
    '.webp': 'dataurl',
  },
});
