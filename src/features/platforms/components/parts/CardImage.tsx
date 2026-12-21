import { ImageOffIcon } from 'lucide-react';

import { cn } from '$utils/css.utils';

import type { PreviewImageType } from '../../platforms.types';
import PlayMark from './PlayMark';

type CardImagePropsType = {
  className?: string;
  image: PreviewImageType | null;
  imageClassName?: string;
  isVideo?: boolean;
};

const CardImage = ({
  className,
  image,
  imageClassName,
  isVideo,
}: CardImagePropsType) => (
  <div className={cn('relative flex shrink-0 items-center justify-center overflow-hidden bg-app-media text-app-muted', className)}>
    {image
      ? <img alt="" className={cn('size-full object-cover', imageClassName)} src={image.src} />
      : <ImageOffIcon aria-hidden={true} className="size-1/4 max-w-8 opacity-60" />}
    {isVideo && <PlayMark />}
  </div>
);

export default CardImage;
