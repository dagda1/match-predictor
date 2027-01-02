import { fileURLToPath } from 'node:url';

import config from '@cutting/oxc-config/react';

const localPlugin = fileURLToPath(new URL('./oxlint.plugin.mjs', import.meta.url));

const styleFiles = ['**/*.styles.ts', '**/*.styles.tsx', '**/styles.ts'];

const restrictedImportPaths = [
  {
    name: 'react',
    importNames: ['JSX'],
    message: "Do not import JSX from 'react'. Use ReactElement or ReactNode instead.",
  },
  ...['@mui/system', '@mui/material/styles', '@mui/material'].map((name) => ({
    name,
    importNames: ['SystemStyleObject'],
    message: 'Type styles as SxProps: an entry of a Record<string, SxProps> object, or a factory returning SxProps.',
  })),
];

export default {
  ...config,
  jsPlugins: [...config.jsPlugins, 'eslint-plugin-check-file', localPlugin],
  overrides: [
    ...config.overrides,
    {
      files: ['**/*.ts', '**/*.tsx'],
      rules: {
        'check-file/filename-blocklist': ['error', { '**/*[a-z]Styles.@(ts|tsx)': '*.styles.ts' }],
        'typescript/no-restricted-imports': [
          'error',
          {
            paths: restrictedImportPaths,
            patterns: [
              {
                group: ['../*', '../**'],
                message:
                  "Import from another folder with the '~/' alias. Relative paths are for same-folder siblings only.",
              },
            ],
          },
        ],
        'match-predictor/no-single-letter-names': 'error',
        'match-predictor/no-styled-outside-styles': 'warn',
        'match-predictor/prefer-material-react-table': 'error',
        'max-lines': ['warn', { max: 150, skipBlankLines: true, skipComments: true }],
      },
    },
    {
      files: ['**/*.test.ts', '**/*.test.tsx', '**/*.stories.tsx'],
      rules: {
        'match-predictor/prefer-material-react-table': 'off',
      },
    },
    {
      files: styleFiles,
      rules: {
        'match-predictor/no-styled-outside-styles': 'off',
      },
    },
    {
      files: [
        '**/*.test.ts',
        '**/*.test.tsx',
        ...styleFiles,
        '**/vite.config.ts',
        '**/vite.config.mts',
        '**/__mocks__/**',
        '**/src/index.ts',
      ],
      rules: {
        'max-lines': 'off',
      },
    },
    {
      files: ['**/vite.config.*'],
      rules: {
        'typescript/no-restricted-imports': ['error', { paths: restrictedImportPaths }],
      },
    },
    {
      files: ['packages/theme/**', '**/scripts/**'],
      rules: {
        'typescript/no-restricted-imports': ['error', { paths: restrictedImportPaths }],
      },
    },
    {
      files: ['**/GlobalStyles.tsx'],
      rules: {
        'check-file/filename-blocklist': 'off',
      },
    },
    {
      files: ['setupTests.ts'],
      rules: {
        'cutting/no-test-code-imports': 'off',
      },
    },
  ],
};
