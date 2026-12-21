import { browser } from 'wxt/browser';

import { ALL_SITES_ORIGINS } from '$constants/access.constants';
import { MEGABYTE } from '$constants/size.constants';
import { parseMetadata } from '$features/metadata/metadata.utils';
import { isAbortError, logError } from '$utils/error.utils';
import { readUpTo } from '$utils/stream.utils';
import { parseHttpUrl } from '$utils/url.utils';

import { type CrawlResultType, CrawlStatus } from './inspection.types';
import { completeWithOembed } from './oembed.utils';
import { getSiteOrigins, hasAccess } from './site-access.utils';

const CRAWLER_USER_AGENT = 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)';
const CRAWLER_RULE_ID = 1;
const MAX_HTML_BYTES = 5 * MEGABYTE;
const CHARSET_SNIFF_BYTES = 1024;

const identifyAsCrawler = () =>
  browser.declarativeNetRequest.updateSessionRules({
    addRules: [
      {
        action: {
          requestHeaders: [
            {
              header: 'user-agent',
              operation: 'set',
              value: CRAWLER_USER_AGENT,
            },
          ],
          type: 'modifyHeaders',
        },
        condition: {
          initiatorDomains: [
            location.hostname,
          ],
          resourceTypes: [
            'xmlhttprequest',
          ],
        },
        id: CRAWLER_RULE_ID,
      },
    ],
    removeRuleIds: [
      CRAWLER_RULE_ID,
    ],
  });

const findCharset = (contentType: string, bytes: Uint8Array) => {
  const head = new TextDecoder('latin1').decode(bytes.subarray(0, CHARSET_SNIFF_BYTES));
  const pattern = /charset\s*=\s*["']?([\w-]+)/i;

  return pattern.exec(contentType)?.[1] ?? pattern.exec(head)?.[1] ?? 'utf-8';
};

export const decodeHtml = (contentType: string, bytes: Uint8Array) => {
  try {
    return new TextDecoder(findCharset(contentType, bytes)).decode(bytes);
  } catch (e: unknown) {
    logError('Unknown charset, reading the page as UTF-8', e);

    return new TextDecoder().decode(bytes);
  }
};

const requestPage = async (url: string, isIdentified: boolean, signal: AbortSignal): Promise<CrawlResultType> => {
  const response = await fetch(url, {
    cache: 'no-store',
    credentials: 'omit',
    signal,
  });

  if (!response.ok) {
    return {
      httpStatus: response.status,
      status: CrawlStatus.HTTP_ERROR,
    };
  }

  const contentType = response.headers.get('content-type') ?? '';

  if (!response.body || !/html/i.test(contentType)) {
    return {
      status: CrawlStatus.NOT_HTML,
    };
  }

  const {
    chunks,
  } = await readUpTo(response.body, MAX_HTML_BYTES);
  const html = decodeHtml(contentType, new Uint8Array(await new Blob(chunks).arrayBuffer()));

  return {
    isIdentified,
    metadata: await completeWithOembed(parseMetadata(html, response.url), signal),
    status: CrawlStatus.OK,
  };
};

export const crawlPage = async (url: string, signal: AbortSignal): Promise<CrawlResultType> => {
  if (!parseHttpUrl(url)) {
    return {
      status: CrawlStatus.NOT_WEB,
    };
  }

  const isIdentified = await hasAccess(getSiteOrigins(url));

  try {
    await identifyAsCrawler();

    return await requestPage(url, isIdentified, signal);
  } catch (e: unknown) {
    if (isAbortError(e)) {
      throw e;
    }

    logError('Crawler request failed', e);

    return isIdentified
      ? {
          canExtendAccess: !await hasAccess(ALL_SITES_ORIGINS),
          status: CrawlStatus.UNREACHABLE,
        }
      : {
          status: CrawlStatus.NEEDS_ACCESS,
        };
  }
};
