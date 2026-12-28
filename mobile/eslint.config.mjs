import { eslintConfig } from './eslint/config.mjs';

export default [
  { ignores: ['paraglide/**', 'expo-env.d.ts'] },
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
