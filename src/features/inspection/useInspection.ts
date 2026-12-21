import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { browser } from 'wxt/browser';

import { ALL_SITES_ORIGINS } from '$constants/access.constants';
import type { PageMetadataType } from '$features/metadata/metadata.types';
import { isAbortError, logError } from '$utils/error.utils';
import { removeFragment } from '$utils/url.utils';

import { crawlPage } from './crawl-page.utils';
import {
  InspectionStatus,
  type InspectionTargetType,
  type InspectionType,
  TargetKind,
} from './inspection.types';
import { readTabMetadata } from './read-tab.utils';
import { hasAccess } from './site-access.utils';

type UpdateHandlerType = (inspection: InspectionType) => void;

type InspectionStateType = {
  inspection: InspectionType;
  target: InspectionTargetType;
};

const NO_REVISION = -1;

const inspectUrl = async (
  url: string,
  page: PageMetadataType | null,
  signal: AbortSignal,
  onUpdate: UpdateHandlerType,
) => {
  onUpdate({
    crawl: null,
    page,
    status: InspectionStatus.READY,
    url,
  });

  const crawl = await crawlPage(url, signal);

  onUpdate({
    crawl,
    page,
    status: InspectionStatus.READY,
    url,
  });
};

const inspectTab = async (tabId: number, signal: AbortSignal, onUpdate: UpdateHandlerType) => {
  let page: PageMetadataType;

  try {
    page = await readTabMetadata(tabId);
  } catch (e: unknown) {
    logError('The tab could not be read', e);
    onUpdate({
      canExtendAccess: !await hasAccess(ALL_SITES_ORIGINS),
      status: InspectionStatus.UNREADABLE,
    });

    return;
  }

  await inspectUrl(page.url, page, signal, onUpdate);
};

export const useInspection = (target: InspectionTargetType | null) => {
  const [
    state,
    setState,
  ] = useState<InspectionStateType | null>(null);
  const [
    revision,
    setRevision,
  ] = useState(0);
  const [
    settledRevision,
    setSettledRevision,
  ] = useState(NO_REVISION);

  const refresh = useCallback(() => {
    setRevision((current) => current + 1);
  }, []);

  useEffect(() => {
    if (!target) {
      return;
    }

    const controller = new AbortController();
    const {
      signal,
    } = controller;

    const update = (inspection: InspectionType) => {
      if (!signal.aborted) {
        setState({
          inspection,
          target,
        });
      }
    };

    const run = async () => {
      try {
        await (target.kind === TargetKind.TAB
          ? inspectTab(target.tabId, signal, update)
          : inspectUrl(target.url, null, signal, update));
      } catch (e: unknown) {
        if (!isAbortError(e)) {
          logError('The inspection failed', e);
        }
      }

      if (!signal.aborted) {
        setSettledRevision(revision);
      }
    };

    void run();

    return () => {
      controller.abort();
    };
  }, [
    revision,
    target,
  ]);

  useEffect(() => {
    browser.permissions.onAdded.addListener(refresh);
    browser.action.onClicked.addListener(refresh);

    return () => {
      browser.permissions.onAdded.removeListener(refresh);
      browser.action.onClicked.removeListener(refresh);
    };
  }, [
    refresh,
  ]);

  const inspection: InspectionType = state && state.target === target
    ? state.inspection
    : {
        status: InspectionStatus.LOADING,
      };

  const tabId = target?.kind === TargetKind.TAB ? target.tabId : null;
  const inspectedUrl = inspection.status === InspectionStatus.READY ? inspection.url : null;
  const lastTabUrl = useRef<string | null>(null);
  const isFragmentChange = useRef(false);

  useEffect(() => {
    lastTabUrl.current = null;
  }, [
    tabId,
  ]);

  useEffect(() => {
    if (tabId === null) {
      return;
    }

    const handleUpdate: Parameters<typeof browser.tabs.onUpdated.addListener>[0] = (updatedTabId, change) => {
      if (updatedTabId !== tabId) {
        return;
      }

      // ! Firefox also sends the address on a plain reload, where it is identical to the last one.
      if (change.url) {
        const lastUrl = lastTabUrl.current ?? inspectedUrl;

        isFragmentChange.current = lastUrl !== null &&
          change.url !== lastUrl &&
          removeFragment(change.url) === removeFragment(lastUrl);
        lastTabUrl.current = change.url;
      }

      const isFinished = change.status === 'complete' || (change.url && !change.status);

      if (isFinished && !isFragmentChange.current) {
        refresh();
      }

      if (isFinished) {
        isFragmentChange.current = false;
      }
    };

    browser.tabs.onUpdated.addListener(handleUpdate);

    return () => {
      browser.tabs.onUpdated.removeListener(handleUpdate);
    };
  }, [
    inspectedUrl,
    refresh,
    tabId,
  ]);

  return {
    inspection,
    isRefreshing: target !== null && settledRevision !== revision,
    refresh,
    revision,
  };
};
