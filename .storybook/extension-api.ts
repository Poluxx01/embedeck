import messages from 'virtual:messages';

let currentLocale = 'en';

export const LOCALES = Object.keys(messages);

export const setLocale = (locale: string) => {
  currentLocale = locale;
};

const readMessage = (key: string, substitutions: string[] = []) =>
  messages[currentLocale]?.[key]?.message.replace(/\$(\d)/g, (_, position) => substitutions[Number(position) - 1] ?? '') ?? '';

const emptyArea = {
  get: () => Promise.resolve({}),
  set: () => Promise.resolve(),
};

Object.assign(globalThis, {
  chrome: {
    i18n: {
      getMessage: readMessage,
    },
    permissions: {
      request: () => Promise.resolve(false),
    },
    runtime: {
      id: 'storybook',
    },
    storage: {
      local: emptyArea,
      session: emptyArea,
    },
  },
});
