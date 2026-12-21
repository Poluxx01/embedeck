import { cn } from '$utils/css.utils';

import type { PlatformType } from '../platforms.types';

type PlatformNamePropsType = {
  className?: string;
  platform: PlatformType;
};

const PlatformName = ({
  className,
  platform: {
    Icon,
    iconClassName,
    name,
  },
}: PlatformNamePropsType) => (
  <span className={cn('inline-flex items-center gap-1.5', className)}>
    <Icon aria-hidden={true} className={cn('size-[1.1em] shrink-0', iconClassName)} />
    {name}
  </span>
);

export default PlatformName;
