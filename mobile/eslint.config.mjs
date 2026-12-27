import { eslintConfig } from './eslint/config.mjs';

export default [
  ...eslintConfig,
  {
    files: ['app/**', '**/*.d.ts'],
    rules: {
      'import-x/no-default-export': 'off',
      'check-file/filename-naming-convention': 'off',
    },
  },
  {
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
];
