import { type PlatformCardPropsType, PreviewLayout } from '../../platforms.types';
import CardImage from '../parts/CardImage';
import SiteIcon from '../parts/SiteIcon';
import ThreadPost from '../parts/ThreadPost';

const ThreadsCard = ({
  preview,
}: PlatformCardPropsType) => (
  <ThreadPost handle="alex">
    <div className="mt-2 overflow-hidden rounded-xl border border-app-border">
      {preview.layout === PreviewLayout.LARGE && <CardImage className="aspect-2/1 w-full" image={preview.image} />}
      <div className="border-t border-app-border px-3 py-2.5 first:border-t-0">
        <p className="flex items-center gap-1.5 text-[13px]/4.5 text-app-muted">
          <SiteIcon className="size-3.5 rounded-xs" src={preview.favicon} />
          <span className="truncate" dir="ltr">{preview.host}</span>
        </p>
        <p className="mt-0.5 line-clamp-2 text-[15px]/5 text-app-title" dir="auto">{preview.title}</p>
      </div>
    </div>
  </ThreadPost>
);

export default ThreadsCard;
