import { defineConfig } from '@inlang/paraglide-js';

export default defineConfig({
  outdir: './paraglide',
  outputStructure: 'message-modules',
  emitTsDeclarations: false,
  strategy: ['globalVariable', 'baseLocale'],
});
