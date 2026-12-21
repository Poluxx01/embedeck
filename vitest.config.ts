import { defineConfig } from 'vitest/config';
import { WxtVitest } from 'wxt/testing/vitest-plugin';

import { createVitePlugins } from './config/vite-plugins.ts';

export default defineConfig({
  plugins: [
    WxtVitest(),
    createVitePlugins(),
  ],
  test: {
    environment: 'happy-dom',
    include: [
      'tests/unit/**/*.test.ts',
    ],
  },
});
