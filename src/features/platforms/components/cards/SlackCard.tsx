import { i18n } from '$i18n/i18n';

import { type PlatformCardPropsType, PreviewLayout } from '../../platforms.types';
import Avatar from '../parts/Avatar';
import CardImage from '../parts/CardImage';
import PostLink from '../parts/PostLink';
import SiteIcon from '../parts/SiteIcon';

const SlackCard = ({
  preview,
}: PlatformCardPropsType) => (
  <article className="flex gap-2 text-[15px]/5.5 text-app-text">
    <Avatar className="size-9 rounded-lg" />
    <div className="min-w-0 flex-1">
      <p className="flex items-baseline gap-2 font-bold">
        {i18n.t('preview.author')}
        <span className="text-xs font-normal text-app-muted">9:41</span>
      </p>
      <PostLink url={preview.url} />
      {preview.layout !== PreviewLayout.NONE && (
        <div className="mt-1 flex max-w-130 gap-3">
          <span aria-hidden={true} className="w-1 shrink-0 rounded-lg bg-app-border" />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 font-bold">
              <SiteIcon className="size-4 rounded-xs" src={preview.favicon} />
              <span className="truncate" dir="auto">{preview.siteName}</span>
            </p>
            <p className="line-clamp-2 font-bold text-app-title" dir="auto">{preview.title}</p>
            <p className="line-clamp-3" dir="auto">{preview.description}</p>
            {preview.layout === PreviewLayout.LARGE && (
              <CardImage
                className="mt-2 w-fit max-w-90 rounded-lg"
                image={preview.image}
                isVideo={preview.isVideo}
                imageClassName="h-auto max-h-90 w-auto max-w-full"
              />
            )}
          </div>
          {preview.layout === PreviewLayout.THUMBNAIL && (
            <CardImage className="size-19 rounded-lg" image={preview.image} />
          )}
        </div>
      )}
    </div>
  </article>
);

export default SlackCard;
