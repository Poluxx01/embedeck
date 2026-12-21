import {
  CircleAlertIcon,
  LightbulbIcon,
  TriangleAlertIcon,
} from 'lucide-react';

import { i18n } from '$i18n/i18n';
import PlatformName from '$features/platforms/components/PlatformName';
import { cn } from '$utils/css.utils';
import { formatBytes } from '$utils/format.utils';

import { type AuditIssueType, AuditSeverity } from '../audit.types';

const SEVERITY_ICONS = {
  [AuditSeverity.ERROR]: CircleAlertIcon,
  [AuditSeverity.TIP]: LightbulbIcon,
  [AuditSeverity.WARNING]: TriangleAlertIcon,
};

const SEVERITY_COLORS = {
  [AuditSeverity.ERROR]: 'text-destructive',
  [AuditSeverity.TIP]: 'text-muted-foreground',
  [AuditSeverity.WARNING]: 'text-warning',
};

type AuditIssuePropsType = {
  issue: AuditIssueType;
};

const AuditIssue = ({
  issue: {
    check,
    platforms,
    severity,
    value,
  },
}: AuditIssuePropsType) => {
  const Icon = SEVERITY_ICONS[severity];

  return (
    <li className="flex gap-3 border-b border-border py-3.5 last:border-b-0">
      <Icon
        aria-label={i18n.t(`severity.${severity}`)}
        className={cn('mt-0.5 size-4 shrink-0', SEVERITY_COLORS[severity])}
        role="img"
      />
      <div className="min-w-0 flex-1 text-sm/5">
        <h3 className="font-semibold">{i18n.t(`audit.${check}.title`)}</h3>
        {value !== null && <p className="mt-0.5 font-mono text-xs/5 break-all" dir="ltr">{typeof value === 'number' ? formatBytes(value) : value}</p>}
        <p className="mt-0.5 text-pretty text-muted-foreground">{i18n.t(`audit.${check}.help`)}</p>
        {platforms.length > 0 && (
          <ul aria-label={i18n.t('audit.affected')} className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-foreground">
            {platforms.map((platform) => <li key={platform.id}><PlatformName platform={platform} /></li>)}
          </ul>
        )}
      </div>
    </li>
  );
};

export default AuditIssue;
