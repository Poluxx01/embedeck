import { ExternalLinkIcon } from 'lucide-react';

import { type PlatformCardPropsType, PreviewLayout } from '../../platforms.types';
import CardImage from '../parts/CardImage';
import PostHeader from '../parts/PostHeader';

const RedditCard = ({
  preview,
}: PlatformCardPropsType) => (
  <article>
    <PostHeader detail="r/webdev" />
    <p className="mt-2 line-clamp-3 text-lg/6 font-semibold text-app-title" dir="auto">{preview.title}</p>
    {preview.layout === PreviewLayout.LARGE
      ? (
          <div className="relative mt-2 overflow-hidden rounded-2xl border border-app-border">
            <CardImage className="aspect-[1.91] w-full" image={preview.image} />
            <p className="absolute inset-s-2 bottom-2 flex max-w-[calc(100%-1rem)] items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-xs/4 text-white">
              <span className="truncate" dir="ltr">{preview.host}</span>
              <ExternalLinkIcon aria-hidden={true} className="size-3 shrink-0" />
            </p>
          </div>
        )
      : (
          <p className="mt-2 flex items-center gap-1 text-xs/4 text-app-accent">
            <span className="truncate" dir="ltr">{preview.host}</span>
            <ExternalLinkIcon aria-hidden={true} className="size-3 shrink-0" />
          </p>
        )}
  </article>
);

export default RedditCard;
