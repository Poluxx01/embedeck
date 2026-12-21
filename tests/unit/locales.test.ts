import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';

import { parseMessagesFile } from '@wxt-dev/i18n/build';
import {
  describe,
  expect,
  it,
} from 'vitest';

import { RECOMMENDED_IMAGE } from '$features/audit/audit.utils';
import { PLATFORMS } from '$features/platforms/platforms.constants';
import { TRANSLATIONS } from '$i18n/language.constants';

const LOCALES = resolve(import.meta.dirname, '../../src/locales');
const STORE_DESCRIPTION_LIMIT = 132;
const NAMED_IN_DESCRIPTION = 3;

const readMessages = async (file: string) => {
  const messages = await parseMessagesFile(resolve(LOCALES, file));

  return new Map(messages.map((message) => [
    message.key.join('.'),
    message.type === 'plural' ? '' : message.message,
  ]));
};

describe('locales', async () => {
  it('offers every translated file in the language menu', () => {
    expect(readdirSync(LOCALES).map((file) => file.replace('.yml', '')).toSorted()).toEqual(TRANSLATIONS.toSorted());
  });

  const reference = await readMessages('en.yml');

  it.each(readdirSync(LOCALES))('%s has every text and substitution of the English file', async (file) => {
    const messages = await readMessages(file);

    expect([
      ...messages.keys(),
    ]).toEqual([
      ...reference.keys(),
    ]);
    expect([
      ...messages.values(),
    ].every(Boolean)).toBe(true);

    for (const [
      key,
      text,
    ] of reference) {
      expect(messages.get(key)?.match(/\$\d/g), key).toEqual(text.match(/\$\d/g));
    }

    expect(messages.get('extDescription')).toContain(String(PLATFORMS.length - NAMED_IN_DESCRIPTION));
    expect(messages.get('audit.imageMissing.help')).toContain(`${RECOMMENDED_IMAGE.width} × ${RECOMMENDED_IMAGE.height}`);
    expect(messages.get('extDescription')!.length).toBeLessThanOrEqual(STORE_DESCRIPTION_LIMIT);
  });
});
