import { defineConfig } from '@playwright/test';

export default defineConfig({
  forbidOnly: Boolean(process.env.CI),
  testDir: 'tests/e2e',
  workers: 4,
});
