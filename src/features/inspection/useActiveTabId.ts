import { useEffect, useState } from 'react';
import { browser } from 'wxt/browser';

import { logError } from '$utils/error.utils';

export const useActiveTabId = () => {
  const [
    tabId,
    setTabId,
  ] = useState<number | null>(null);

  useEffect(() => {
    let isMounted = true;

    const update = async () => {
      try {
        const [
          tab,
        ] = await browser.tabs.query({
          active: true,
          currentWindow: true,
        });

        if (isMounted) {
          setTabId(tab?.id ?? null);
        }
      } catch (e: unknown) {
        logError('The active tab could not be found', e);
      }
    };

    const handleActivated = () => void update();

    browser.tabs.onActivated.addListener(handleActivated);
    void update();

    return () => {
      isMounted = false;
      browser.tabs.onActivated.removeListener(handleActivated);
    };
  }, []);

  return tabId;
};
