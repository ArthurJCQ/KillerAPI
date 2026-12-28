import eslint from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import checkFile from 'eslint-plugin-check-file';
import {
  createNodeResolver,
  flatConfigs as importFlatConfigs,
} from 'eslint-plugin-import-x';
import prettier from 'eslint-plugin-prettier/recommended';
import unicorn from 'eslint-plugin-unicorn';
import unusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import { killerpartyPlugin } from './plugin.mjs';
import { restrictedSyntax } from './restricted-syntax.mjs';
const SOURCE_FILES = '**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}';
export const eslintConfig = defineConfig([
  globalIgnores(['**/node_modules/**', '**/dist/**', '**/build/**']),
  eslint.configs.recommended,
  tseslint.configs.recommended,
  importFlatConfigs.recommended,
  prettier,
  {
    files: [SOURCE_FILES],
    plugins: {
      '@stylistic': stylistic,
      'check-file': checkFile,
      killerparty: killerpartyPlugin,
      unicorn,
      'unused-imports': unusedImports,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      ecmaVersion: 'latest',
      sourceType: 'module',
      parser: tseslint.parser,
    },
    settings: {
      'import-x/resolver-next': [
        createTypeScriptImportResolver(),
        createNodeResolver(),
      ],
    },
    rules: {
      'no-console': 'error',
      'import-x/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          ts: 'never',
          tsx: 'never',
        },
      ],
      'import-x/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
          ],
          pathGroups: [
            {
              pattern: '@/**',
              group: 'internal',
            },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
      'unused-imports/no-unused-imports': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        { assertionStyle: 'never' },
      ],
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],
      '@stylistic/padding-line-between-statements': [
        'error',
        {
          blankLine: 'always',
          prev: ['const', 'let', 'var'],
          next: ['if', 'for', 'while', 'do', 'switch', 'try'],
        },
      ],
      curly: ['error', 'all'],
      'import-x/no-default-export': 'error',
      'killerparty/no-comments': 'error',
      'no-else-return': ['error', { allowElseIf: false }],
      'no-implicit-coercion': [
        'error',
        { boolean: true, number: false, string: false },
      ],
      'no-nested-ternary': 'error',
      'no-restricted-syntax': ['error', ...restrictedSyntax],
      'prefer-arrow-callback': 'error',
      'prefer-const': 'error',
      'unicorn/no-barrel-files': 'error',
    },
  },
  {
    files: [SOURCE_FILES],
    ignores: ['**/routes/**'],
    rules: {
      'check-file/filename-naming-convention': [
        'error',
        { [SOURCE_FILES]: 'KEBAB_CASE' },
        { ignoreMiddleExtensions: true },
      ],
    },
  },
  {
    files: ['**/*.{jsx,tsx}'],
    rules: {
      'killerparty/one-component-per-file': 'error',
      'killerparty/props-interface-name': 'error',
    },
  },
  {
    files: ['**/*.{jsx,tsx}', '**/use-*.{ts,tsx}'],
    rules: {
      'max-lines': ['error', { max: 150 }],
    },
  },
  {
    files: ['**/*.config.{js,mjs,cjs,ts,mts,cts}'],
    rules: {
      'import-x/no-default-export': 'off',
    },
  },
]);
