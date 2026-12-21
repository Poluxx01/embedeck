import { i18n } from '$i18n/i18n';

import { type CrawlProblemType, CrawlStatus } from './inspection.types';

enum RefusalStatus {
  FORBIDDEN = 403,
  TOO_MANY_REQUESTS = 429,
  UNAUTHORIZED = 401,
  UNAVAILABLE = 503,
}

export const describeCrawlProblem = (crawl: CrawlProblemType) => {
  switch (crawl.status) {
    case CrawlStatus.HTTP_ERROR:
      return crawl.httpStatus in RefusalStatus
        ? i18n.t('crawl.blocked', [
            crawl.httpStatus,
          ])
        : i18n.t('crawl.httpError', [
            crawl.httpStatus,
          ]);
    case CrawlStatus.NEEDS_ACCESS:
      return i18n.t('crawl.needsAccess');
    case CrawlStatus.NOT_HTML:
      return i18n.t('crawl.notHtml');
    case CrawlStatus.NOT_WEB:
      return i18n.t('crawl.notWeb');
    case CrawlStatus.UNREACHABLE:
      return crawl.canExtendAccess ? i18n.t('crawl.unreachableHelp') : i18n.t('crawl.unreachable');
  }
};
