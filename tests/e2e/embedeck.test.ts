import { readFile } from 'node:fs/promises';

import { expect, test } from './fixtures';

const TITLE = 'Field notes from the ridge';

test.describe('with the icon click only', () => {
  test.use({
    grantedHosts: [],
  });

  test('reads the tab, and says the crawler could not identify itself', async ({
    openInspected,
  }) => {
    const page = await openInspected('/complete');

    await expect(page.locator('[data-platform]')).toHaveCount(30);
    await expect(page.locator('[data-platform=facebook]').first()).toContainText(TITLE);
    await expect(page.getByText('but as a regular browser')).toBeVisible();
  });

  test('explains how to give access to a tab it cannot read', async ({
    context,
    openWorkspace,
    siteUrl,
  }) => {
    const [
      tab,
    ] = context.pages();

    await tab!.goto(`${siteUrl}/complete`);

    const tabId = await context.serviceWorkers()[0]!.evaluate(async () => (await chrome.tabs.query({
      active: true,
    }))[0]!.id);
    const page = await openWorkspace(`?tab=${tabId}`);

    await expect(page.getByRole('heading', {
      name: "This tab can't be read yet",
    })).toBeVisible();
    await expect(page.getByRole('button', {
      name: 'Allow all sites',
    })).toBeVisible();
  });
});

test('shows what the crawler receives, identified as one', async ({
  openInspected,
}) => {
  const page = await openInspected('/complete');
  const google = page.locator('[data-platform=google]').first();

  await expect(google).toContainText('Served to crawlers');
  await expect(page.getByText('The previews show what apps receive.')).toBeVisible();
  await expect(page.getByText('but as a regular browser')).toBeHidden();
  await expect(page.getByText('come from your open tab')).toBeHidden();
});

test('reports tags added by JavaScript', async ({
  openInspected,
}) => {
  const page = await openInspected('/scripted');

  await expect(page.locator('[data-platform=discord]').first()).toContainText('Scripted page');
  await expect(page.getByRole('heading', {
    name: 'Tags invisible to apps',
  })).toBeVisible();
});

test('reports a site that blocks crawlers', async ({
  openInspected,
}) => {
  const page = await openInspected('/blocked');

  await expect(page.getByText('error 403')).toBeVisible();
  await expect(page.locator('[data-platform=facebook]').first()).toContainText(TITLE);
  await expect(page.getByText('come from your open tab')).toBeVisible();

  await page.setViewportSize({
    height: 800,
    width: 360,
  });
  await expect(page.getByText('come from your open tab')).toBeVisible();
  await expect(page.getByText('error 403')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test('shows a video the way Discord does, with its author', async ({
  openInspected,
}) => {
  const page = await openInspected('/video');
  const discord = page.locator('[data-platform=discord]').first();

  await expect(discord).toContainText('The author');
  await expect(discord).toContainText('The provider');
  await expect(discord).not.toContainText('Three days above the tree line');
  await expect(page.locator('[data-platform=slack]').first()).toContainText('Three days above the tree line');
});

test('combines devices and themes, filters apps, and remembers the choice', async ({
  openInspected,
}) => {
  const page = await openInspected('/complete');
  const facebook = page.locator('[data-platform=facebook]');

  await expect(facebook).toHaveCount(2);
  await page.getByRole('button', {
    name: 'Tablet',
  }).click();
  await page.getByRole('button', {
    exact: true,
    name: 'Dark',
  }).click();
  await expect(facebook).toHaveCount(6);
  await page.getByRole('button', {
    name: 'Discord',
  }).click();
  await page.getByRole('button', {
    name: 'Slack',
  }).click();
  await expect(page.locator('[data-platform]')).toHaveCount(12);
  await page.getByRole('button', {
    exact: true,
    name: 'Light',
  }).click();
  await page.getByRole('button', {
    exact: true,
    name: 'Dark',
  }).click();
  await expect(page.locator('[data-platform]')).toHaveCount(6);
  await expect(page.locator('[data-platform=discord]').first()).toHaveCSS('background-color', 'rgb(50, 51, 57)');

  await page.reload();
  await expect(page.locator('[data-platform]')).toHaveCount(6);
});

test('previews an address typed by hand', async ({
  openWorkspace,
  siteUrl,
}) => {
  const page = await openWorkspace('');
  const address = page.getByRole('textbox', {
    name: 'Address to preview',
  });

  await address.fill('not a site');
  await address.press('Enter');
  await expect(page.getByRole('alert')).toHaveText('Enter a web address, such as example.com.');

  await address.fill(`${siteUrl}/complete`);
  await address.press('Enter');
  await expect(page.locator('[data-platform=google]').first()).toContainText('Served to crawlers');

  await address.fill(`${siteUrl}/missing`);
  await address.press('Enter');
  await expect(page.getByText('error 404').first()).toBeVisible();
  await expect(page.getByText('No issues found')).toBeHidden();
});

test('edits every preview live, keeps the draft, and copies the tags', async ({
  context,
  openInspected,
}) => {
  await context.grantPermissions([
    'clipboard-read',
    'clipboard-write',
  ]);

  const page = await openInspected('/bare');

  await page.getByRole('tab', {
    name: 'Edit',
  }).click();
  await page.getByLabel('Title', {
    exact: true,
  }).fill('A "better" title');
  await expect(page.locator('[data-platform=whatsapp]').first()).toContainText('A "better" title');
  await expect(page.locator('[data-platform=google]').first()).toContainText('A "better" title');

  await page.reload();
  await expect(page.locator('[data-platform=whatsapp]').first()).toContainText('A "better" title');
  await page.getByRole('tab', {
    name: 'Edit',
  }).click();
  await page.getByRole('button', {
    name: 'Copy tags',
  }).click();
  await expect(page.getByText('Tags copied')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('<meta property="og:title" content="A &quot;better&quot; title">');

  await page.getByRole('button', {
    name: 'Undo my changes',
  }).click();
  await expect(page.locator('[data-platform=whatsapp]').first()).toContainText('Bare page');
});

test('downloads a preview as an image', async ({
  openInspected,
}) => {
  const page = await openInspected('/complete');
  const download = page.waitForEvent('download');

  await page.getByRole('button', {
    name: 'Download as image',
  }).first().click();

  const file = await download;
  const png = await readFile(await file.path());

  expect(file.suggestedFilename()).toMatch(/-facebook-phone-light\.png$/);
  expect(png.readUInt32BE(16)).toBe(750);
});

test('exports at the real size of the device from a narrow panel', async ({
  openInspected,
}) => {
  const page = await openInspected('/complete');

  await page.setViewportSize({
    height: 800,
    width: 360,
  });
  await expect(page.getByRole('tab', {
    name: 'Previews',
  })).toBeVisible();

  const download = page.waitForEvent('download');

  await page.getByRole('button', {
    name: 'Download as image',
  }).nth(1).click();

  const png = await readFile(await (await download).path());

  expect(png.readUInt32BE(16)).toBe(1200);
});

test('keeps the draft on an in-page link', async ({
  context,
  openInspected,
  siteUrl,
}) => {
  const page = await openInspected('/bare');

  await page.getByRole('tab', {
    name: 'Edit',
  }).click();
  await page.getByLabel('Title', {
    exact: true,
  }).fill('Kept');
  await context.pages().find((candidate) => candidate.url() === `${siteUrl}/bare`)!.evaluate(() => {
    location.hash = 'part';
  });
  await expect(page.locator('[data-platform=whatsapp]').first()).toContainText('Kept');
  await expect(page.getByRole('textbox', {
    name: 'Address to preview',
  })).toHaveValue(`${siteUrl}/bare`);
});

test('fits the side panel width', async ({
  openInspected,
}) => {
  const page = await openInspected('/complete');

  await page.setViewportSize({
    height: 800,
    width: 360,
  });
  await expect(page.getByRole('tab', {
    name: 'Previews',
  })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);

  const stage = await page.locator('[data-platform=facebook]').last().boundingBox();

  expect(stage!.width).toBeLessThanOrEqual(360);
});

test('changes the language from the menu, live and for good', async ({
  openInspected,
}) => {
  const page = await openInspected('/bare');

  await page.getByRole('tab', {
    name: 'Edit',
  }).click();
  await page.getByRole('button', {
    name: 'Language',
  }).click();
  await expect(page.getByRole('menuitemradio')).toHaveCount(10);
  await expect(page.getByRole('menuitemradio', {
    name: 'Same as the browser',
  })).toBeChecked();
  await page.getByRole('menuitemradio', {
    name: 'Français',
  }).click();

  await expect(page.getByRole('tab', {
    name: 'Modifier',
  })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');

  await page.reload();
  await expect(page.getByRole('tab', {
    name: 'Problèmes',
  })).toBeVisible();

  await page.getByRole('button', {
    name: 'Langue',
  }).click();
  await page.getByRole('menuitemradio', {
    name: 'العربية',
  }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('[data-platform=x]').first()).toContainText('أليكس');

  await page.getByRole('button', {
    name: 'اللغة',
  }).click();
  await page.getByRole('menuitemradio', {
    name: 'مثل المتصفح',
  }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.getByRole('tab', {
    name: 'Issues',
  })).toBeVisible();
});

test.describe('in Arabic', () => {
  test.use({
    locale: 'ar',
  });

  test('reads right to left', async ({
    openInspected,
  }) => {
    const page = await openInspected('/complete');

    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('tab', {
      name: 'المشكلات',
    })).toBeVisible();
  });
});
