import { i18n } from '$i18n/i18n';

import {
  Device,
  type PlatformCardPropsType,
  PreviewLayout,
} from '../../platforms.types';
import CardImage from '../parts/CardImage';
import PostLink from '../parts/PostLink';
import ThreadPost from '../parts/ThreadPost';

const XCard = ({
  device,
  preview,
}: PlatformCardPropsType) => (
  <ThreadPost handle="@alex">
    {preview.layout === PreviewLayout.NONE && <PostLink url={preview.url} />}
    {preview.layout === PreviewLayout.LARGE && (
      <>
        <div className="relative mt-3 overflow-hidden rounded-2xl border border-app-border">
          <CardImage className="aspect-[1.91] w-full" image={preview.image} />
          <p
            className="absolute inset-s-3 bottom-3 max-w-[calc(100%-1.5rem)] truncate rounded-sm bg-black/75 px-1 text-[13px]/5 text-white"
            dir="auto"
          >
            {preview.title}
          </p>
        </div>
        <p className="mt-1 truncate text-[13px]/4 text-app-muted">
          {i18n.t('preview.fromHost', [
            preview.host,
          ])}
        </p>
      </>
    )}
    {preview.layout === PreviewLayout.THUMBNAIL && (
      <div className="mt-3 flex overflow-hidden rounded-2xl border border-app-border">
        <CardImage className={device === Device.PHONE ? 'size-22' : 'size-32'} image={preview.image} isVideo={preview.isVideo} />
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-0.5 border-s border-app-border p-3 text-[15px]/5 text-app-muted">
          <p className="truncate" dir="ltr">{preview.host}</p>
          <p className="truncate text-app-title" dir="auto">{preview.title}</p>
          {device !== Device.PHONE && <p className="line-clamp-2" dir="auto">{preview.description}</p>}
        </div>
      </div>
    )}
  </ThreadPost>
);

export default XCard;
