import { type PlatformCardPropsType, PreviewLayout } from '../../platforms.types';
import CardImage from '../parts/CardImage';
import SiteIcon from '../parts/SiteIcon';

const ImessageCard = ({
  preview,
}: PlatformCardPropsType) => (
  <article className="ms-auto w-70 overflow-hidden rounded-[20px] bg-app-card">
    {preview.layout === PreviewLayout.LARGE && <CardImage className="aspect-[1.91] w-full" image={preview.image} />}
    <div className="flex items-center gap-3 px-3.5 py-2.5">
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-[15px]/5 font-semibold text-app-title" dir="auto">{preview.title}</p>
        <p className="mt-0.5 truncate text-[13px]/4 text-app-muted" dir="ltr">{preview.host}</p>
      </div>
      {preview.layout !== PreviewLayout.LARGE && (
        <SiteIcon className="size-10 rounded-lg text-app-muted" src={preview.icon} />
      )}
    </div>
  </article>
);

export default ImessageCard;
