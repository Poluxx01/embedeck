import { BotOffIcon } from 'lucide-react';

import StateMessage from '$components/StateMessage';
import { i18n } from '$i18n/i18n';

import { describeCrawlProblem } from '../crawl-problem.utils';
import type { CrawlProblemType } from '../inspection.types';
import CrawlProblemActions from './CrawlProblemActions';

type CrawlProblemPropsType = {
  crawl: CrawlProblemType;
  url: string;
};

const CrawlProblem = ({
  crawl,
  url,
}: CrawlProblemPropsType) => (
  <StateMessage description={describeCrawlProblem(crawl)} Icon={BotOffIcon} title={i18n.t('crawl.title')}>
    <CrawlProblemActions crawl={crawl} url={url} />
  </StateMessage>
);

export default CrawlProblem;
