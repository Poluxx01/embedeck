import { type ComponentProps, useId } from 'react';

import { cn } from '$utils/css.utils';

type EditorFieldPropsType = {
  isMultiline: boolean;
  label: string;
  maxLength: number | null;
  onChange: (value: string) => void;
  value: string;
} & Pick<ComponentProps<'input'>, 'dir' | 'inputMode'>;

const FIELD_CLASSES = 'w-full rounded-control border border-input bg-background px-3 py-2 text-sm/5 focus-visible:outline-offset-0';

const EditorField = ({
  isMultiline,
  label,
  maxLength,
  onChange,
  value,
  ...props
}: EditorFieldPropsType) => {
  const id = useId();
  const isTooLong = maxLength !== null && value.length > maxLength;

  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between text-[13px]">
        <label className="font-medium" htmlFor={id}>{label}</label>
        {maxLength !== null && (
          <span className={cn('text-xs tabular-nums', isTooLong ? 'font-semibold text-warning' : 'text-muted-foreground')} dir="ltr">
            {`${value.length} / ${maxLength}`}
          </span>
        )}
      </div>
      {isMultiline
        ? (
            <textarea
              className={cn(FIELD_CLASSES, 'field-sizing-content min-h-20 resize-none')}
              dir="auto"
              id={id}
              onChange={(event) => {
                onChange(event.target.value);
              }}
              value={value}
            />
          )
        : (
            <input
              className={FIELD_CLASSES}
              dir="auto"
              id={id}
              onChange={(event) => {
                onChange(event.target.value);
              }}
              value={value}
              {...props}
            />
          )}
    </div>
  );
};

export default EditorField;
