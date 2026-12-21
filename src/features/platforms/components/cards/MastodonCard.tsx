import { FileTextIcon } from 'lucide-react';

import { cn } from '$utils/css.utils';

import { type PlatformCardPropsType, PreviewLayout } from '../../platforms.types';
import CardImage from '../parts/CardImage';
import PostHeader from '../parts/PostHeader';
import PostLink from '../parts/PostLink';

const MastodonCard = ({
  preview,
}: PlatformCardPropsType) => {
  const isLarge = preview.layout === PreviewLayout.LARGE;

  return (
    <article>
      <PostHeader detail="@alex@mastodon.social" />
      <PostLink className="mt-3" url={preview.url} />
      {preview.layout !== PreviewLayout.NONE && (
        <div className={cn('mt-3.5 overflow-hidden rounded-lg border border-app-border', !isLarge && 'flex')}>
          {isLarge && <CardImage className="aspect-[1.91] w-full" image={preview.image} />}
          {preview.layout === PreviewLayout.THUMBNAIL && <CardImage className="size-30" image={preview.image} />}
          {preview.layout === PreviewLayout.TEXT && (
            <span className="flex size-30 shrink-0 items-center justify-center bg-app-media text-app-muted">
              <FileTextIcon aria-hidden={true} className="size-4.5" />
            </span>
          )}
          <div className="min-w-0 flex-1 self-center p-3">
            <p className="truncate text-[13px]/4.5 text-app-muted" dir="auto">{preview.siteName}</p>
            <p className="mt-2 truncate text-[15px]/5.5 font-semibold text-app-title" dir="auto">{preview.title}</p>
            <p className="mt-2 truncate text-[13px]/4.5 text-app-muted" dir="auto">{preview.description}</p>
          </div>
        </div>
      )}
    </article>
  );
};

export default MastodonCard;
