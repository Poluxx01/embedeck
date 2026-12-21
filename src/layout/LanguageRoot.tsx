import { DirectionProvider } from '@base-ui/react/direction-provider';
import {
  type ReactNode,
  useEffect,
  useReducer,
} from 'react';

import {
  applyMessages,
  i18n,
  loadMessages,
} from '$i18n/i18n';
import { type Language, languageItem } from '$i18n/language.constants';

type LanguageRootPropsType = {
  renderApp: () => ReactNode;
};

const LanguageRoot = ({
  renderApp,
}: LanguageRootPropsType) => {
  const [
    ,
    renderAgain,
  ] = useReducer((count: number) => count + 1, 0);

  useEffect(() => {
    let latest: Language | null = null;

    const change = async (language: Language) => {
      latest = language;

      const messages = await loadMessages(language);

      if (latest === language) {
        applyMessages(messages);
        renderAgain();
      }
    };

    const unwatch = languageItem.watch((language) => void change(language));

    return () => {
      latest = null;
      unwatch();
    };
  }, []);

  return (
    <DirectionProvider direction={i18n.t('locale.direction') === 'rtl' ? 'rtl' : 'ltr'}>
      {renderApp()}
    </DirectionProvider>
  );
};

export default LanguageRoot;
