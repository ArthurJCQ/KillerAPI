import { eslintConfig } from './eslint/config.mjs';

export default [
  ...eslintConfig,
  {
    files: ['**/*.d.ts'],
    rules: {
      'import-x/no-default-export': 'off',
    },
  },
];
