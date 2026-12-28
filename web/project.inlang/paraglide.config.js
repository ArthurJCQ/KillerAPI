import { defineConfig } from '@inlang/paraglide-js';

export default defineConfig({
  outdir: './src/paraglide',
  outputStructure: 'message-modules',
  emitTsDeclarations: false,
  strategy: ['localStorage', 'baseLocale'],
  localStorageKey: 'locale',
});
