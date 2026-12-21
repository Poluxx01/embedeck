import { GlobeIcon } from 'lucide-react';

import { cn } from '$utils/css.utils';

import { type PlatformCardPropsType, PreviewLayout } from '../../platforms.types';
import CardImage from '../parts/CardImage';
import ThreadPost from '../parts/ThreadPost';

const BlueskyCard = ({
  preview,
}: PlatformCardPropsType) => {
  const isLarge = preview.layout === PreviewLayout.LARGE;

  return (
    <ThreadPost handle="@alex.bsky.social">
      <div className="mt-2 overflow-hidden rounded-xl border border-app-border bg-app-card">
        {isLarge && <CardImage className="aspect-1200/630 w-full border-b border-app-border" image={preview.image} />}
        <div className="space-y-0.75 px-3 pt-2 pb-1">
          <p className="line-clamp-3 text-[15px]/[1.3] font-semibold text-app-title" dir="auto">{preview.title}</p>
          {preview.description && (
            <p
              className={cn('text-[13.1px]/[1.3] text-app-text', isLarge ? 'line-clamp-2' : 'line-clamp-4')}
              dir="auto"
            >
              {preview.description}
            </p>
          )}
        </div>
        <p className="mx-3 flex items-center gap-1 border-t border-app-border pt-1.5 pb-2 text-[11.3px]/[1.3] text-app-muted">
          <GlobeIcon aria-hidden={true} className="size-3" />
          <span className="truncate" dir="ltr">{preview.host}</span>
        </p>
      </div>
    </ThreadPost>
  );
};

export default BlueskyCard;
