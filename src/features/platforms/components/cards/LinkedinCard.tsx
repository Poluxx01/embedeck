import { i18n } from '$i18n/i18n';
import { cn } from '$utils/css.utils';

import {
  Device,
  type PlatformCardPropsType,
  PreviewLayout,
} from '../../platforms.types';
import CardImage from '../parts/CardImage';
import PostHeader from '../parts/PostHeader';

const LinkedinCard = ({
  device,
  preview,
}: PlatformCardPropsType) => (
  <article>
    <PostHeader detail={i18n.t('preview.postedAgo')} />
    <div className="mt-3 flex items-center gap-3 rounded-lg border border-app-border bg-app-card p-3">
      {preview.layout === PreviewLayout.THUMBNAIL && (
        <CardImage
          className={cn('aspect-video rounded-lg', device === Device.PHONE ? 'w-30' : 'w-40')}
          image={preview.image}
        />
      )}
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-sm/5 font-semibold text-app-title" dir="auto">{preview.title}</p>
        <p className="mt-1 truncate text-xs/4 text-app-muted" dir="ltr">{preview.host}</p>
      </div>
    </div>
  </article>
);

export default LinkedinCard;
