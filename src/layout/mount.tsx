import '$styles/globals.css';

import { type ReactNode, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { applyMessages, loadMessages } from '$i18n/i18n';
import { languageItem } from '$i18n/language.constants';

import LanguageRoot from './LanguageRoot';

export const mount = async (renderApp: () => ReactNode) => {
  const root = document.querySelector('#root');

  if (!root) {
    throw new Error('The page has no #root element');
  }

  applyMessages(await loadMessages(await languageItem.getValue()));
  createRoot(root).render(<StrictMode><LanguageRoot renderApp={renderApp} /></StrictMode>);
};
