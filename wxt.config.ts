import { resolve } from 'node:path';

import { defineConfig } from 'wxt';

import { PATH_ALIASES } from './config/path-aliases';
import { ALL_SITES_ORIGINS } from './src/shared/constants/access.constants';
import {
  createVitePlugins,
  CSS_TARGET,
  MINIMUM_VERSIONS,
} from './config/vite-plugins';

export default defineConfig({
  alias: PATH_ALIASES,
  autoIcons: {
    baseIconPath: resolve(import.meta.dirname, 'src/assets/icon.svg'),
    developmentIndicator: false,
  },
  imports: false,
  manifest: ({
    browser,
  }) => ({
    action: {
      default_title: '__MSG_extName__',
    },
    commands: {
      _execute_action: {
        suggested_key: {
          default: 'Alt+Shift+E',
        },
      },
    },
    default_locale: 'en',
    description: '__MSG_extDescription__',
    name: '__MSG_extName__',
    optional_host_permissions: ALL_SITES_ORIGINS,
    permissions: [
      'activeTab',
      'scripting',
      'storage',
      'declarativeNetRequestWithHostAccess',
    ],
    ...(browser === 'firefox'
      ? {
          // ! Firefox adds upgrade-insecure-requests by default, which breaks http pages such as local servers.
          content_security_policy: {
            extension_pages: "script-src 'self'; object-src 'self'",
          },
          browser_specific_settings: {
            gecko: {
              data_collection_permissions: {
                required: [
                  'none',
                ],
              },
              id: 'embedeck@poluxx01.github.io',
              strict_min_version: `${MINIMUM_VERSIONS.firefox}.0`,
            },
          },
        }
      : {
          minimum_chrome_version: String(MINIMUM_VERSIONS.chrome),
        }),
  }),
  manifestVersion: 3,
  modules: [
    '@wxt-dev/module-react',
    '@wxt-dev/i18n/module',
    '@wxt-dev/auto-icons',
  ],
  srcDir: 'src',
  vite: () => ({
    build: {
      cssTarget: CSS_TARGET,
    },
    plugins: createVitePlugins(),
  }),
});
