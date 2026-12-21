import { cn } from '$utils/css.utils';

import {
  Device,
  type PlatformCardPropsType,
  PreviewLayout,
} from '../../platforms.types';
import CardImage from '../parts/CardImage';
import MessageTime from '../parts/MessageTime';
import PostLink from '../parts/PostLink';
import WhatsappMobileCard from './WhatsappMobileCard';

const WhatsappCard = ({
  device,
  preview,
}: PlatformCardPropsType) => {
  if (device !== Device.DESKTOP) {
    return <WhatsappMobileCard preview={preview} />;
  }

  const isThumbnail = preview.layout === PreviewLayout.THUMBNAIL;

  return (
    <article className="ms-auto w-full max-w-84 rounded-lg rounded-se-none bg-app-bubble p-1 text-app-bubble-text shadow-xs">
      {preview.layout !== PreviewLayout.NONE && (
        <div className={cn('overflow-hidden rounded-md bg-app-card', isThumbnail && 'flex')}>
          {preview.layout === PreviewLayout.LARGE && (
            <CardImage
              className={cn('w-full', preview.isVideo ? 'aspect-video' : 'aspect-[1.91]')}
              image={preview.image}
              isVideo={preview.isVideo}
            />
          )}
          {isThumbnail && <CardImage className="w-22 self-stretch" image={preview.image} />}
          <div className="min-w-0 flex-1 px-2.5 py-2">
            <p className="line-clamp-2 text-[14.2px]/4.75 font-semibold text-app-title" dir="auto">{preview.title}</p>
            <p className="mt-0.5 line-clamp-2 text-[13px]/4.25 text-app-muted" dir="auto">{preview.description}</p>
            <p className="mt-0.5 truncate text-xs/4 text-app-muted" dir="ltr">{new URL(preview.url).host}</p>
          </div>
        </div>
      )}
      <div className="px-1.5 pt-1">
        <PostLink className="text-[14.2px]/4.75 underline" url={preview.url} />
        <MessageTime className="text-app-muted" />
      </div>
    </article>
  );
};

export default WhatsappCard;
