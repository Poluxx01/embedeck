import { i18n as browserI18n } from '#i18n';
import { logError } from '$utils/error.utils';

import { Language } from './language.constants';

type MessagesType = Record<string, {
  message: string;
} | undefined>;

let chosenMessages: MessagesType | null = null;

// ! The browser only serves the messages of its own language: another one is read from the extension's files.
export const loadMessages = async (language: Language): Promise<MessagesType | null> => {
  if (language === Language.AUTOMATIC) {
    return null;
  }

  try {
    const response = await fetch(`/_locales/${language}/messages.json`);

    return await response.json();
  } catch (e: unknown) {
    logError('The chosen language could not be loaded', e);

    return null;
  }
};

const translate: typeof browserI18n.t = (key: string, substitutions?: unknown) => {
  const chosen = chosenMessages?.[key.replaceAll('.', '_')]?.message;

  if (chosen === undefined) {
    return Reflect.apply(browserI18n.t, undefined, [
      key,
      substitutions,
    ]);
  }

  const values = Array.isArray(substitutions) ? substitutions : [];

  return chosen.replace(/\$(\d)/g, (_, position) => String(values[Number(position) - 1]));
};

export const i18n = {
  t: translate,
};

export const applyMessages = (messages: MessagesType | null) => {
  chosenMessages = messages;
  document.documentElement.lang = i18n.t('locale.language');
  document.documentElement.dir = i18n.t('locale.direction');
};
