import { i18n } from '$i18n/i18n';

import { type PlatformCardPropsType, PreviewLayout } from '../../platforms.types';
import Avatar from '../parts/Avatar';
import CardImage from '../parts/CardImage';
import PostLink from '../parts/PostLink';

const DiscordCard = ({
  preview,
}: PlatformCardPropsType) => (
  <article className="flex gap-4">
    <Avatar />
    <div className="min-w-0 flex-1">
      <p className="flex items-baseline gap-2 text-base/5 font-medium text-app-text">
        {i18n.t('preview.author')}
        <span className="text-xs text-app-muted">9:41</span>
      </p>
      <PostLink className="text-base/5.5" url={preview.url} />
      {preview.layout !== PreviewLayout.NONE && (
        <div
          className="mt-1 max-w-108 rounded-sm border border-s-4 border-app-border bg-app-card py-3 ps-3 pe-4"
          style={preview.themeColor
            ? {
                borderInlineStartColor: preview.themeColor,
              }
            : undefined}
        >
          <div className="flex justify-between gap-4">
            <div className="min-w-0">
              <p className="truncate text-xs/4 text-app-text" dir="auto">{preview.siteName}</p>
              {preview.author && (
                <p className="mt-2 truncate text-sm/4.5 font-semibold text-app-text" dir="auto">{preview.author}</p>
              )}
              <p className="mt-2 line-clamp-3 text-base/5.5 font-semibold text-app-title" dir="auto">{preview.title}</p>
              {preview.description && !preview.isVideo && (
                <p className="mt-2 line-clamp-6 text-sm/4.5 text-app-text" dir="auto">{preview.description}</p>
              )}
            </div>
            {preview.layout === PreviewLayout.THUMBNAIL && (
              <CardImage className="size-20 rounded-sm bg-transparent" image={preview.image} imageClassName="object-contain" />
            )}
          </div>
          {preview.layout === PreviewLayout.LARGE && (
            <CardImage
              className="mt-4 w-fit rounded-sm"
              image={preview.image}
              isVideo={preview.isVideo}
              imageClassName="h-auto max-h-75 w-auto max-w-full"
            />
          )}
        </div>
      )}
    </div>
  </article>
);

export default DiscordCard;
