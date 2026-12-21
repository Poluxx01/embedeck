import { type Browser, browser } from 'wxt/browser';
import { defineBackground } from 'wxt/utils/define-background';

import { TargetKind } from '$features/inspection/inspection.types';
import { openWorkspace } from '$layout/workspace-url.utils';
import { logError } from '$utils/error.utils';

type SidebarBrowserType = {
  sidebarAction: {
    open: () => Promise<void>;
  };
};

const hasSidebar = (api: object): api is SidebarBrowserType => 'sidebarAction' in api;

const openPanel = async ({
  id,
  windowId,
}: Browser.tabs.Tab) => {
  try {
    if (hasSidebar(browser)) {
      await browser.sidebarAction.open();
    } else if ('sidePanel' in browser) {
      await browser.sidePanel.open({
        windowId,
      });
    } else if (id !== undefined) {
      await openWorkspace({
        kind: TargetKind.TAB,
        tabId: id,
      });
    }
  } catch (e: unknown) {
    logError('The panel could not be opened', e);
  }
};

export default defineBackground(() => {
  browser.action.onClicked.addListener((tab) => void openPanel(tab));
});
