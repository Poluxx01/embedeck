import { GlobeIcon } from 'lucide-react';
import { useState } from 'react';

import { cn } from '$utils/css.utils';

type SiteIconPropsType = {
  className?: string;
  src: string | null;
};

const SiteIcon = ({
  className,
  src,
}: SiteIconPropsType) => {
  const [
    failedSrc,
    setFailedSrc,
  ] = useState<string | null>(null);

  if (!src || src === failedSrc) {
    return <GlobeIcon aria-hidden={true} className={cn('shrink-0', className)} />;
  }

  return (
    <img
      alt=""
      className={cn('shrink-0 object-contain', className)}
      onError={() => {
        setFailedSrc(src);
      }}
      src={src}
    />
  );
};

export default SiteIcon;
