import { type CrawlProblemType, CrawlStatus } from '../inspection.types';
import AccessActions from './AccessActions';

type CrawlProblemActionsPropsType = {
  crawl: CrawlProblemType;
  url: string;
};

const CrawlProblemActions = ({
  crawl,
  url,
}: CrawlProblemActionsPropsType) => (
  <>
    {crawl.status === CrawlStatus.NEEDS_ACCESS && <AccessActions url={url} />}
    {crawl.status === CrawlStatus.UNREACHABLE && crawl.canExtendAccess && <AccessActions url={null} />}
  </>
);

export default CrawlProblemActions;
