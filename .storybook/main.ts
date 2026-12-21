import { readdir } from 'node:fs/promises';
import { basename, resolve } from 'node:path';

import type { StorybookConfig } from '@storybook/react-vite';
import { generateChromeMessages, parseMessagesFile } from '@wxt-dev/i18n/build';
import type { Plugin } from 'vite';

import { PATH_ALIASES } from '../config/path-aliases.ts';
import { createVitePlugins, CSS_TARGET } from '../config/vite-plugins.ts';

const LOCALES = resolve(import.meta.dirname, '../src/locales');
const MESSAGES_MODULE = 'virtual:messages';

const messages = (): Plugin => ({
  load: async (id) => {
    if (id !== `\0${MESSAGES_MODULE}`) {
      return null;
    }

    const entries = await Promise.all((await readdir(LOCALES)).map(async (file) => [
      basename(file, '.yml'),
      generateChromeMessages(await parseMessagesFile(resolve(LOCALES, file))),
    ]));

    return `export default ${JSON.stringify(Object.fromEntries(entries))}`;
  },
  name: 'embedeck:messages',
  resolveId: (id) => id === MESSAGES_MODULE ? `\0${MESSAGES_MODULE}` : null,
});

const config: StorybookConfig = {
  addons: [
    '@storybook/addon-docs',
  ],
  core: {
    disableTelemetry: true,
  },
  framework: '@storybook/react-vite',
  staticDirs: [
    '../tests/fixtures',
  ],
  stories: [
    '../src/**/*.stories.tsx',
  ],
  viteFinal: (viteConfig) => ({
    ...viteConfig,
    build: {
      ...viteConfig.build,
      cssTarget: CSS_TARGET,
    },
    plugins: [
      ...viteConfig.plugins ?? [],
      ...createVitePlugins(),
      messages(),
    ],
    resolve: {
      ...viteConfig.resolve,
      alias: {
        ...PATH_ALIASES,
        '#i18n': resolve(import.meta.dirname, '../.wxt/i18n/index.ts'),
      },
    },
  }),
};

export default config;
