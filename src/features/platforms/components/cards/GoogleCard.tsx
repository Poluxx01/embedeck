import { cn } from '$utils/css.utils';

import { Device, type PlatformCardPropsType } from '../../platforms.types';
import SiteIcon from '../parts/SiteIcon';

const getBreadcrumb = (url: string) => {
  const {
    origin,
    pathname,
  } = new URL(url);

  return [
    origin,
    ...pathname.split('/').filter(Boolean),
  ].join(' › ');
};

const GoogleCard = ({
  device,
  preview,
}: PlatformCardPropsType) => {
  const isPhone = device === Device.PHONE;

  return (
    <article className="max-w-154">
      <div className="flex items-center gap-3">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-app-border bg-app-media text-app-muted">
          <SiteIcon className="size-4.5" src={preview.favicon} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm/5 text-app-text" dir="auto">{preview.siteName}</p>
          <p className="truncate text-xs/4.5 text-app-muted" dir="ltr">{getBreadcrumb(preview.url)}</p>
        </div>
      </div>
      <p className={cn('mt-2 mb-1.5 text-xl/6.5 text-app-title', isPhone ? 'line-clamp-2' : 'truncate')} dir="auto">
        {preview.title}
      </p>
      <p className={cn('text-sm/5.5 text-app-muted', isPhone ? 'line-clamp-3' : 'line-clamp-2')} dir="auto">
        {preview.description}
      </p>
    </article>
  );
};

export default GoogleCard;
