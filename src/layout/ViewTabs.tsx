import { Tabs } from '@base-ui/react/tabs';
import type { ReactNode } from 'react';

import { cn } from '$utils/css.utils';

import type { WorkspaceView } from './workspace-view.constants';

type ViewType = {
  content: ReactNode;
  count: number | null;
  id: WorkspaceView;
  label: string;
};

type ViewTabsPropsType = {
  className?: string;
  onChange: (view: WorkspaceView) => void;
  selected: WorkspaceView;
  views: ViewType[];
};

const ViewTabs = ({
  className,
  onChange,
  selected,
  views,
}: ViewTabsPropsType) => (
  <Tabs.Root
    className={cn('flex min-h-0 flex-col', className)}
    onValueChange={(view: WorkspaceView) => {
      onChange(view);
    }}
    value={selected}
  >
    <Tabs.List className="flex shrink-0 gap-1 border-b border-border bg-card px-3">
      {views.map(({
        count,
        id,
        label,
      }) => (
        <Tabs.Tab
          className="-mb-px flex h-10 items-center gap-1.5 border-b-2 border-transparent px-2.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground data-active:border-primary data-active:text-foreground"
          key={id}
          value={id}
        >
          {label}
          {count !== null && count > 0 && (
            <span className="min-w-5 rounded-full bg-accent px-1.5 text-center text-xs/5 font-semibold text-accent-foreground tabular-nums">
              {count}
            </span>
          )}
        </Tabs.Tab>
      ))}
    </Tabs.List>
    {views.map(({
      content,
      id,
    }) => (
      <Tabs.Panel className="min-h-0 flex-1 overflow-y-auto p-4" key={id} value={id}>
        {content}
      </Tabs.Panel>
    ))}
  </Tabs.Root>
);

export default ViewTabs;
