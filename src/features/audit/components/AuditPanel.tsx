import { CircleCheckIcon } from 'lucide-react';

import { i18n } from '$i18n/i18n';
import StateMessage from '$components/StateMessage';
import type { CrawlResultType } from '$features/inspection/inspection.types';

import { AuditCheck, type AuditIssueType } from '../audit.types';
import AuditIssue from './AuditIssue';
import CrawlSummary from './CrawlSummary';

type AuditPanelPropsType = {
  crawl: CrawlResultType | null;
  isComplete: boolean;
  issues: AuditIssueType[];
  url: string;
};

const AuditPanel = ({
  crawl,
  isComplete,
  issues,
  url,
}: AuditPanelPropsType) => (
  <>
    <CrawlSummary
      crawl={crawl}
      hasHiddenTags={issues.some(({
        check,
      }) => check === AuditCheck.HIDDEN_FROM_CRAWLERS)}
      url={url}
    />
    {issues.length > 0 && (
      <ul className="mt-2">
        {issues.map((issue) => <AuditIssue issue={issue} key={`${issue.check}-${issue.value}-${issue.source}`} />)}
      </ul>
    )}
    {issues.length === 0 && isComplete && (
      <StateMessage description={i18n.t('audit.cleanHelp')} Icon={CircleCheckIcon} title={i18n.t('audit.clean')} />
    )}
  </>
);

export default AuditPanel;
