import { LoaderCircleIcon, type LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

import { cn } from '$utils/css.utils';

import Tooltip from './Tooltip';

type IconButtonPropsType = Omit<ComponentProps<'button'>, 'aria-label' | 'children'> & {
  Icon: LucideIcon;
  isPending: boolean;
  label: string;
};

const IconButton = ({
  className,
  Icon,
  isPending,
  label,
  onClick,
  ...props
}: IconButtonPropsType) => {
  const ShownIcon = isPending ? LoaderCircleIcon : Icon;

  return (
    <Tooltip text={label}>
      <button
        aria-busy={isPending}
        aria-label={label}
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-control text-muted-foreground transition-[background-color,color,scale] duration-150 enabled:hover:bg-secondary enabled:hover:text-foreground enabled:active:scale-[0.95] disabled:opacity-50',
          className,
        )}
        onClick={isPending ? undefined : onClick}
        type="button"
        {...props}
      >
        <ShownIcon aria-hidden={true} className={cn('size-4', isPending && 'animate-spin')} />
      </button>
    </Tooltip>
  );
};

export default IconButton;
