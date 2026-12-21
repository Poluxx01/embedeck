import { cn } from '$utils/css.utils';

import { type PlatformCardPropsType, PreviewLayout } from '../../platforms.types';
import CardImage from '../parts/CardImage';
import MessageTime from '../parts/MessageTime';
import PostLink from '../parts/PostLink';

const TelegramCard = ({
  preview,
}: PlatformCardPropsType) => {
  const isThumbnail = preview.layout === PreviewLayout.THUMBNAIL;

  return (
    <article className="ms-auto w-fit max-w-[min(85%,28rem)] rounded-2xl rounded-ee-sm bg-app-bubble px-2 py-1.5 text-app-bubble-text shadow-xs">
      <PostLink className="px-0.5 text-base/5.25 underline" url={preview.url} />
      {preview.layout !== PreviewLayout.NONE && (
        <div className="my-1 overflow-hidden rounded-sm border-s-3 border-app-accent bg-app-card py-1 ps-2 pe-1.5 text-sm/4.5">
          {isThumbnail && <CardImage className="float-end ms-2.5 size-12 rounded-sm" image={preview.image} />}
          <p className="truncate font-bold text-app-accent" dir="auto">{preview.siteName}</p>
          <p className="font-bold wrap-break-word" dir="auto">{preview.title}</p>
          <p className={cn('wrap-break-word', isThumbnail ? 'truncate' : 'line-clamp-6')} dir="auto">{preview.description}</p>
          {preview.layout === PreviewLayout.LARGE && (
            <CardImage
              className="mt-1.5 w-fit max-w-full rounded-sm"
              image={preview.image}
              isVideo={preview.isVideo}
              imageClassName="h-auto max-h-95 w-auto max-w-full"
            />
          )}
        </div>
      )}
      <MessageTime className="text-app-muted" />
    </article>
  );
};

export default TelegramCard;
