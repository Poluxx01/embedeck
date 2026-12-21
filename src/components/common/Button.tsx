import { cva } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

import { cn } from '$utils/css.utils';

export enum ButtonVariant {
  OUTLINE = 'outline',
  PRIMARY = 'primary',
}

const buttonStyles = cva(
  'inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-control px-3.5 text-sm font-medium transition-[background-color,scale] duration-150 enabled:active:scale-[0.97] disabled:opacity-50',
  {
    variants: {
      variant: {
        [ButtonVariant.OUTLINE]: 'border border-input bg-card text-foreground enabled:hover:bg-secondary',
        [ButtonVariant.PRIMARY]: 'bg-primary text-primary-foreground enabled:hover:bg-primary/90',
      },
    },
  },
);

type ButtonPropsType = Omit<ComponentProps<'button'>, 'children' | 'type'> & {
  Icon: LucideIcon;
  label: string;
  variant: ButtonVariant;
};

const Button = ({
  className,
  Icon,
  label,
  variant,
  ...props
}: ButtonPropsType) => (
  <button className={cn(buttonStyles({
    variant,
  }), className)} type="button" {...props}
  >
    <Icon aria-hidden={true} className="size-4" />
    {label}
  </button>
);

export default Button;
