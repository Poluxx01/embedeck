import { LayoutGridIcon } from 'lucide-react';

import { i18n } from '$i18n/i18n';
import Tooltip from '$components/Tooltip';
import { toggleValue } from '$features/preferences/selection.utils';
import { cn } from '$utils/css.utils';

import { PLATFORMS } from '../platforms.constants';
import type { PlatformId, PlatformType } from '../platforms.types';

type FilterChipPropsType = {
  hasVisibleLabel: boolean;
  isSelected: boolean;
  label: string;
  onClick: () => void;
} & Pick<PlatformType, 'Icon' | 'iconClassName'>;

const FilterChip = ({
  hasVisibleLabel,
  Icon,
  iconClassName,
  isSelected,
  label,
  onClick,
}: FilterChipPropsType) => {
  const chip = (
    <button
      aria-label={hasVisibleLabel ? undefined : label}
      aria-pressed={isSelected}
      className={cn(
        'flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-control border text-[13px] font-medium whitespace-nowrap transition-[background-color,border-color] duration-150',
        hasVisibleLabel ? 'px-3' : 'w-9',
        isSelected
          ? 'border-primary bg-accent text-accent-foreground'
          : 'border-border bg-card text-foreground hover:bg-secondary',
      )}
      onClick={onClick}
      type="button"
    >
      <Icon aria-hidden={true} className={cn('size-4', iconClassName)} />
      {hasVisibleLabel && label}
    </button>
  );

  return hasVisibleLabel ? chip : <Tooltip text={label}>{chip}</Tooltip>;
};

type PlatformFilterPropsType = {
  hasVisibleLabels: boolean;
  onChange: (platforms: PlatformId[]) => void;
  selected: PlatformId[];
};

const PlatformFilter = ({
  hasVisibleLabels,
  onChange,
  selected,
}: PlatformFilterPropsType) => (
  <div aria-label={i18n.t('filter.platforms')} className="flex flex-wrap gap-1.5" role="group">
    <FilterChip
      hasVisibleLabel={hasVisibleLabels}
      Icon={LayoutGridIcon}
      isSelected={selected.length === 0}
      label={i18n.t('filter.all')}
      onClick={() => {
        onChange([]);
      }}
    />
    {PLATFORMS.map(({
      Icon,
      iconClassName,
      id,
      name,
    }) => (
      <FilterChip
        hasVisibleLabel={hasVisibleLabels}
        Icon={Icon}
        iconClassName={iconClassName}
        isSelected={selected.includes(id)}
        key={id}
        label={name}
        onClick={() => {
          onChange(toggleValue(selected, id));
        }}
      />
    ))}
  </div>
);

export default PlatformFilter;
