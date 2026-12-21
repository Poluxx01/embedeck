import { CheckCheckIcon } from 'lucide-react';

import { cn } from '$utils/css.utils';

type MessageTimePropsType = {
  className?: string;
};

const MessageTime = ({
  className,
}: MessageTimePropsType) => (
  <p className={cn('flex items-center justify-end gap-1 text-[11px]/4', className)}>
    9:41
    <CheckCheckIcon aria-hidden={true} className="size-3.5" />
  </p>
);

export default MessageTime;
