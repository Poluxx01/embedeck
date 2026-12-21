import type { LucideIcon } from 'lucide-react';

import { cn } from '$utils/css.utils';

import Tooltip from './Tooltip';

type ToggleOptionType<Value extends string> = {
  Icon: LucideIcon;
  label: string;
  value: Value;
};

type ToggleGroupPropsType<Value extends string> = {
  hasVisibleLabels: boolean;
  label: string;
  onToggle: (value: Value) => void;
  options: ToggleOptionType<Value>[];
  selected: readonly Value[];
};

const ToggleGroup = <Value extends string>({
  hasVisibleLabels,
  label,
  onToggle,
  options,
  selected,
}: ToggleGroupPropsType<Value>) => (
  <div aria-label={label} className="flex shrink-0 gap-0.5 rounded-control bg-secondary p-0.5" role="group">
    {options.map(({
      Icon,
      label: optionLabel,
      value,
    }) => {
      const isSelected = selected.includes(value);

      const button = (
        <button
          aria-label={hasVisibleLabels ? undefined : optionLabel}
          aria-pressed={isSelected}
          className={cn(
            'flex h-8 items-center justify-center gap-1.5 rounded-inset px-2.5 text-[13px] font-medium transition-[background-color,color] duration-150',
            isSelected ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground',
          )}
          key={value}
          onClick={() => {
            onToggle(value);
          }}
          type="button"
        >
          <Icon aria-hidden={true} className={cn('size-4', isSelected && 'text-primary')} />
          {hasVisibleLabels && optionLabel}
        </button>
      );

      return hasVisibleLabels ? button : <Tooltip key={value} text={optionLabel}>{button}</Tooltip>;
    })}
  </div>
);

export default ToggleGroup;
