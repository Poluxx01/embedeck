import { i18n } from '$i18n/i18n';
import { cn } from '$utils/css.utils';

import {
  Device,
  type PlatformCardPropsType,
  PreviewLayout,
} from '../../platforms.types';
import CardImage from '../parts/CardImage';
import PostHeader from '../parts/PostHeader';

const FacebookCard = ({
  device,
  preview,
}: PlatformCardPropsType) => {
  const isThumbnail = preview.layout === PreviewLayout.THUMBNAIL;

  return (
    <article>
      <PostHeader detail={i18n.t('preview.postedAgo')} />
      <div className={cn('-mx-4 mt-3 -mb-4 border-y border-app-border bg-app-card', isThumbnail && 'flex')}>
        {preview.layout === PreviewLayout.LARGE && <CardImage className="aspect-[1.91] w-full" image={preview.image} />}
        {isThumbnail && <CardImage className={device === Device.PHONE ? 'size-25' : 'size-35'} image={preview.image} />}
        <div className="min-w-0 flex-1 self-center px-4 py-3">
          <p className="truncate text-[13px]/4 text-app-muted uppercase" dir="ltr">{preview.host}</p>
          <p className="mt-1 line-clamp-2 text-[17px]/5.5 font-semibold text-app-title" dir="auto">{preview.title}</p>
          {preview.description && device !== Device.PHONE && (
            <p className="mt-1 truncate text-[15px]/5 text-app-muted" dir="auto">{preview.description}</p>
          )}
        </div>
      </div>
    </article>
  );
};

export default FacebookCard;
