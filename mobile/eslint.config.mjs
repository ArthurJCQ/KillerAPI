import { fixupPluginRules } from '@eslint/compat';
import { eslintConfig } from '@miskoune/config';
import reactNative from 'eslint-plugin-react-native';

export default [
  ...eslintConfig,
  {
    plugins: { 'react-native': fixupPluginRules({ rules: reactNative.rules }) },
    rules: {
      'react-native/no-unused-styles': 'error',
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
];
