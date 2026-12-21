import { LinkIcon } from 'lucide-react';

import { cn } from '$utils/css.utils';

import { type LinkPreviewType, PreviewLayout } from '../../platforms.types';
import CardImage from '../parts/CardImage';
import MessageTime from '../parts/MessageTime';
import PostLink from '../parts/PostLink';

type WhatsappMobileCardPropsType = {
  preview: LinkPreviewType;
};

const WhatsappMobileCard = ({
  preview,
}: WhatsappMobileCardPropsType) => {
  const isThumbnail = preview.layout === PreviewLayout.THUMBNAIL;

  return (
    <article className="ms-auto w-full max-w-75 overflow-hidden rounded-[18px] bg-app-bubble text-app-bubble-text shadow-xs">
      {preview.layout === PreviewLayout.NONE
        ? <PostLink className="px-2.5 pt-2 underline" url={preview.url} />
        : (
            <div className={cn('bg-app-card', isThumbnail && 'flex')}>
              {preview.layout === PreviewLayout.LARGE && (
                <CardImage
                  className={cn('w-full', preview.isVideo ? 'aspect-video' : 'aspect-[1.91]')}
                  image={preview.image}
                  isVideo={preview.isVideo}
                />
              )}
              {isThumbnail && <CardImage className="w-22 self-stretch" image={preview.image} />}
              <div className="min-w-0 flex-1 px-2.5 pt-2.5 pb-3 text-[15px]/4.75">
                <p className="line-clamp-3 font-semibold text-app-title" dir="auto">{preview.title}</p>
                <p className="mt-1 line-clamp-2 text-app-muted" dir="auto">{preview.description}</p>
                <p className="mt-3 flex items-center gap-2" dir="ltr">
                  <LinkIcon aria-hidden={true} className="size-3 shrink-0" />
                  <span className="truncate">{new URL(preview.url).host}</span>
                </p>
              </div>
            </div>
          )}
      <MessageTime className="px-2.5 py-1.5 text-app-muted" />
    </article>
  );
};

export default WhatsappMobileCard;
