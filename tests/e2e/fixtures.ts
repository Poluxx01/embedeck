import {
  cp,
  readFile,
  rm,
  writeFile,
} from 'node:fs/promises';
import { resolve } from 'node:path';

import {
  type BrowserContext,
  chromium,
  type Page,
  test as base,
} from '@playwright/test';

import { startSite } from './site';

const BUILD = resolve(import.meta.dirname, '../../.output/chrome-mv3');

type FixturesType = {
  context: BrowserContext;
  extensionId: string;
  // Host permissions given at install: headless Chromium cannot answer the permission prompt.
  grantedHosts: string[];
  openInspected: (path: string) => Promise<Page>;
  openWorkspace: (search: string) => Promise<Page>;
  siteUrl: string;
};

export const test = base.extend<FixturesType>({
  context: async ({
    grantedHosts,
    locale,
  }, provide, testInfo) => {
    const extension = testInfo.outputPath('extension');
    const manifestPath = resolve(extension, 'manifest.json');

    await cp(BUILD, extension, {
      recursive: true,
    });

    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));

    await writeFile(manifestPath, JSON.stringify({
      ...manifest,
      host_permissions: grantedHosts,
    }));

    const context = await chromium.launchPersistentContext('', {
      args: [
        `--disable-extensions-except=${extension}`,
        `--load-extension=${extension}`,
        `--lang=${locale}`,
      ],
      channel: 'chromium',
      env: {
        ...process.env,
        LANGUAGE: locale,
      },
      viewport: {
        height: 900,
        width: 1440,
      },
    });

    await provide(context);
    await context.close();
    await rm(extension, {
      recursive: true,
    });
  },
  extensionId: async ({
    context,
  }, provide) => {
    const worker = context.serviceWorkers()[0] ?? await context.waitForEvent('serviceworker');

    await provide(new URL(worker.url()).host);
  },
  grantedHosts: [
    [
      '*://127.0.0.1/*',
    ],
    {
      option: true,
    },
  ],
  // Clicks the toolbar icon for real, which is what grants activeTab, then shows that tab in the full view:
  // Playwright cannot attach to a side panel, and both surfaces render the same app.
  openInspected: async ({
    context,
    extensionId,
    openWorkspace,
    siteUrl,
  }, provide) => {
    await provide(async (path) => {
      const page = await context.newPage();

      await page.goto(siteUrl + path);

      const [
        worker,
      ] = context.serviceWorkers();
      const tabId = await worker!.evaluate(async () => (await chrome.tabs.query({
        active: true,
      }))[0]!.id);
      const session = await context.browser()!.newBrowserCDPSession();
      const {
        targetInfos,
      } = await session.send('Target.getTargets', {
        filter: [
          {},
        ],
      });
      const target = targetInfos.find(({
        type,
        url,
      }) => type === 'tab' && url === siteUrl + path);

      await session.send('Extensions.triggerAction', {
        id: extensionId,
        targetId: target!.targetId,
      });

      await expect.poll(async () => {
        const targets = await session.send('Target.getTargets');

        return targets.targetInfos.some(({
          url,
        }) => url.endsWith('/sidepanel.html'));
      }).toBe(true);

      return openWorkspace(`?tab=${tabId}`);
    });
  },
  openWorkspace: async ({
    context,
    extensionId,
  }, provide) => {
    await provide(async (search) => {
      const page = await context.newPage();

      await page.goto(`chrome-extension://${extensionId}/workspace.html${search}`);

      return page;
    });
  },
  siteUrl: async ({}, provide) => {
    const site = await startSite();

    await provide(site.url);
    site.close();
  },
});

export const expect = test.expect;
