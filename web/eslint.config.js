import { eslintConfig } from './eslint/config.mjs';

export default [
  { ignores: ['src/paraglide/**'] },
  ...eslintConfig,
  {
    files: ['**/*.d.ts'],
    rules: {
      'import-x/no-default-export': 'off',
    },
  },
];
