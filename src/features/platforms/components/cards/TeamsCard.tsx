import { type PlatformCardPropsType, PreviewLayout } from '../../platforms.types';
import CardImage from '../parts/CardImage';
import PostLink from '../parts/PostLink';

const TeamsCard = ({
  preview,
}: PlatformCardPropsType) => (
  <article className="ms-auto w-fit max-w-[min(100%,30.75rem)] rounded-sm bg-app-bubble px-4 pt-1.5 pb-3.5">
    <PostLink className="text-sm/5 underline" url={preview.url} />
    {preview.layout !== PreviewLayout.NONE && (
      <div className="mt-1.5 flex h-24 overflow-hidden rounded-sm bg-app-card shadow-sm">
        {preview.layout === PreviewLayout.THUMBNAIL && <CardImage className="w-30 self-stretch" image={preview.image} />}
        <div className="flex min-w-0 flex-1 flex-col px-3 py-2 text-app-text">
          <p className="truncate text-sm/5 font-semibold" dir="auto">{preview.title}</p>
          <p className="line-clamp-2 text-xs/4" dir="auto">{preview.description}</p>
          <p className="mt-auto truncate text-xs/4 text-app-muted" dir="ltr">{new URL(preview.url).host}</p>
        </div>
      </div>
    )}
  </article>
);

export default TeamsCard;
