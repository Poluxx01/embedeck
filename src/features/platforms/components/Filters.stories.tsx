import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { preferencesItem } from '$features/preferences/preferences.constants';

import DisplayOptions from './DisplayOptions';
import PlatformFilter from './PlatformFilter';

type FiltersPropsType = {
  hasVisibleLabels: boolean;
};

const Filters = ({
  hasVisibleLabels,
}: FiltersPropsType) => {
  const [
    preferences,
    setPreferences,
  ] = useState(preferencesItem.fallback);

  return (
    <div className="space-y-3">
      <DisplayOptions onChange={setPreferences} preferences={preferences} />
      <PlatformFilter
        hasVisibleLabels={hasVisibleLabels}
        onChange={(platforms) => {
          setPreferences({
            ...preferences,
            platforms,
          });
        }}
        selected={preferences.platforms}
      />
    </div>
  );
};

const meta = {
  component: Filters,
  title: 'Previews/Filters',
} satisfies Meta<typeof Filters>;

type StoryType = StoryObj<typeof meta>;

export const FullView: StoryType = {
  args: {
    hasVisibleLabels: true,
  },
};
export const SidePanel: StoryType = {
  args: {
    hasVisibleLabels: false,
  },
};

export default meta;
