import { browser } from 'wxt/browser';

import { type InspectionTargetType, TargetKind } from '$features/inspection/inspection.types';
import { parseHttpUrl } from '$utils/url.utils';

export const openWorkspace = (target: InspectionTargetType) => {
  const url = new URL(browser.runtime.getURL('/workspace.html'));

  url.searchParams.set(target.kind, String(target.kind === TargetKind.TAB ? target.tabId : target.url));

  return browser.tabs.create({
    url: url.href,
  });
};

export const readWorkspaceTarget = (search: string) => {
  const params = new URLSearchParams(search);
  const tabId = Number.parseInt(params.get(TargetKind.TAB) ?? '', 10);

  return {
    address: parseHttpUrl(params.get(TargetKind.ADDRESS) ?? '')?.href ?? null,
    tabId: Number.isInteger(tabId) ? tabId : null,
  };
};
