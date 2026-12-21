import { i18n } from '$i18n/i18n';

import { describeCrawlProblem } from '../crawl-problem.utils';
import type { CrawlProblemType } from '../inspection.types';
import CrawlProblemActions from './CrawlProblemActions';

type OpenTabNoticePropsType = {
  crawl: CrawlProblemType;
  isDetailed: boolean;
  url: string;
};

const OpenTabNotice = ({
  crawl,
  isDetailed,
  url,
}: OpenTabNoticePropsType) => (
  <div className="mb-5 rounded-control bg-muted p-3 text-sm/5" role="status">
    <p className="font-medium text-pretty">{i18n.t('crawl.fromTab')}</p>
    {isDetailed && (
      <>
        <p className="mt-1 text-pretty text-muted-foreground">{describeCrawlProblem(crawl)}</p>
        <div className="mt-2.5 flex flex-wrap gap-2 empty:hidden"><CrawlProblemActions crawl={crawl} url={url} /></div>
      </>
    )}
  </div>
);

export default OpenTabNotice;
