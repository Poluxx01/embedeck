import '../src/styles/globals.css';

import { Tooltip } from '@base-ui/react/tooltip';
import type { Preview } from '@storybook/react-vite';
import { Toaster } from 'sonner';

import { LOCALES, setLocale } from './extension-api';

const THEMES = [
  'light',
  'dark',
];

const preview: Preview = {
  decorators: [
    (Story, {
      globals,
      id,
    }) => {
      const locale = String(globals.locale);

      setLocale(locale);

      return (
        <Tooltip.Provider delay={0}>
          <div className="flex flex-wrap" dir={locale === 'ar' ? 'rtl' : 'ltr'} key={`${id}-${locale}`}>
            {THEMES.map((theme) => (
              <section
                aria-label={theme}
                className="min-w-96 flex-1 bg-background p-6 text-foreground"
                key={theme}
                style={{
                  colorScheme: theme,
                }}
              >
                <Story />
              </section>
            ))}
          </div>
          <Toaster position="bottom-center" />
        </Tooltip.Provider>
      );
    },
  ],
  globalTypes: {
    locale: {
      toolbar: {
        dynamicTitle: true,
        icon: 'globe',
        items: LOCALES,
        title: 'Language',
      },
    },
  },
  initialGlobals: {
    locale: 'en',
  },
  parameters: {
    layout: 'fullscreen',
  },
  tags: [
    'autodocs',
  ],
};

export default preview;
