import {
  BotIcon,
  BotOffIcon,
  LoaderCircleIcon,
} from 'lucide-react';

import { i18n } from '$i18n/i18n';
import AccessActions from '$features/inspection/components/AccessActions';
import CrawlProblem from '$features/inspection/components/CrawlProblem';
import { type CrawlResultType, CrawlStatus } from '$features/inspection/inspection.types';

type CrawlSummaryPropsType = {
  crawl: CrawlResultType | null;
  hasHiddenTags: boolean;
  url: string;
};

const CrawlSummary = ({
  crawl,
  hasHiddenTags,
  url,
}: CrawlSummaryPropsType) => {
  if (crawl && crawl.status !== CrawlStatus.OK) {
    return <CrawlProblem crawl={crawl} url={url} />;
  }

  if (!crawl) {
    return (
      <p aria-busy={true} className="flex items-center gap-2 text-sm text-muted-foreground">
        <LoaderCircleIcon aria-hidden={true} className="size-4 animate-spin" />
        {i18n.t('crawl.pending')}
      </p>
    );
  }

  const Icon = hasHiddenTags ? BotOffIcon : BotIcon;

  return (
    <div className="text-sm/5">
      <p className="flex items-center gap-2">
        <Icon aria-hidden={true} className={hasHiddenTags ? 'size-4 text-destructive' : 'size-4 text-success'} />
        {i18n.t(hasHiddenTags ? 'crawl.incomplete' : 'crawl.received')}
      </p>
      {!crawl.isIdentified && (
        <div className="mt-3 rounded-control bg-muted p-3">
          <p className="text-pretty text-muted-foreground">{i18n.t('crawl.unidentified')}</p>
          <div className="mt-2.5 flex flex-wrap gap-2"><AccessActions url={url} /></div>
        </div>
      )}
    </div>
  );
};

export default CrawlSummary;
