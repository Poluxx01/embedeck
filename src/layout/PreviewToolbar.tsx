import DisplayOptions from '$features/platforms/components/DisplayOptions';
import PlatformFilter from '$features/platforms/components/PlatformFilter';

import type { WorkspaceStateType } from './useWorkspaceState';

type PreviewToolbarPropsType = {
  isWide: boolean;
  state: WorkspaceStateType;
};

const PreviewToolbar = ({
  isWide,
  state: {
    preferences,
    setPreferences,
  },
}: PreviewToolbarPropsType) => (
  <div className="space-y-2.5">
    <div className="flex flex-wrap gap-2">
      <DisplayOptions onChange={(next) => void setPreferences(next)} preferences={preferences} />
    </div>
    <PlatformFilter
      hasVisibleLabels={isWide}
      onChange={(platforms) => void setPreferences({
        ...preferences,
        platforms,
      })}
      selected={preferences.platforms}
    />
  </div>
);

export default PreviewToolbar;
