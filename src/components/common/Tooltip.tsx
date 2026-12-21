import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import type { ReactElement } from 'react';

type TooltipPropsType = {
  children: ReactElement;
  text: string;
};

const Tooltip = ({
  children,
  text,
}: TooltipPropsType) => (
  <TooltipPrimitive.Root>
    <TooltipPrimitive.Trigger render={children} />
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner className="z-50" sideOffset={6}>
        <TooltipPrimitive.Popup className="max-w-64 rounded-inset bg-foreground px-2.5 py-1.5 text-xs text-background shadow-md transition-opacity duration-100 data-ending-style:opacity-0 data-starting-style:opacity-0">
          {text}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  </TooltipPrimitive.Root>
);

export default Tooltip;
