import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['alux.middleware.ts'],
  format: ['esm'],
  dts: true,
  outDir: '.',
  clean: false,
  outExtensions: () => ({ js: '.js', dts: '.d.ts' }),
});
