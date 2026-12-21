import { cn } from '$utils/css.utils';

import { type PlatformCardPropsType, PreviewLayout } from '../../platforms.types';
import CardImage from '../parts/CardImage';
import MessageTime from '../parts/MessageTime';
import PostLink from '../parts/PostLink';

const SignalCard = ({
  preview,
}: PlatformCardPropsType) => {
  const isThumbnail = preview.layout === PreviewLayout.THUMBNAIL;
  const ratio = preview.image?.width && preview.image.height ? preview.image.width / preview.image.height : undefined;

  return (
    <article className="ms-auto w-full max-w-75 overflow-hidden rounded-[18px] bg-app-bubble text-app-bubble-text">
      {preview.layout !== PreviewLayout.NONE && (
        <div className="bg-app-card">
          {preview.layout === PreviewLayout.LARGE && (
            <div className="max-h-112 overflow-hidden" style={{
              aspectRatio: ratio,
            }}
            >
              <CardImage className="size-full" image={preview.image} />
            </div>
          )}
          <div className="flex items-center gap-2 px-3 py-2">
            {isThumbnail && <CardImage className="size-18 rounded-sm" image={preview.image} />}
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-sm/5 font-semibold text-app-title" dir="auto">{preview.title}</p>
              {preview.description && (
                <p
                  className={cn('mt-1 text-[13px]/4.5 wrap-break-word text-app-title', isThumbnail ? 'line-clamp-2' : 'line-clamp-5')}
                  dir="auto"
                >
                  {preview.description}
                </p>
              )}
              <p className="mt-0.5 truncate text-[13px]/4.5 text-app-muted" dir="ltr">{preview.host}</p>
            </div>
          </div>
        </div>
      )}
      <div className="px-3 py-2">
        <PostLink className="text-sm/5 underline" url={preview.url} />
        <MessageTime className="opacity-80" />
      </div>
    </article>
  );
};

export default SignalCard;
