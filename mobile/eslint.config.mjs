import { eslintConfig } from '@miskoune/config';

export default [
  ...eslintConfig,
  {
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
];
