import sunkwi from '@sunkwi/eslint-config';

export default [
  ...sunkwi.tanstack({
    ignores: [
      '.output/**',
      '.wxt/**',
      'storybook-static/**',
    ],
    tailwind: {
      entryPoint: 'src/styles/globals.css',
    },
    tsconfigRootDir: import.meta.dirname,
  }),
  {
    files: [
      '*.config.ts',
      'config/**/*.ts',
      'tests/**/*.ts',
    ],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      'sunkwi/no-process-env-outside-env-file': 'off',
    },
  },
];
