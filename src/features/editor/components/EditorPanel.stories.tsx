import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { SAMPLE_METADATA } from '$features/metadata/metadata.fixtures';
import type { MetadataOverridesType } from '$features/metadata/metadata.types';

import EditorPanel from './EditorPanel';

type EditorPropsType = {
  initialOverrides: MetadataOverridesType;
};

const Editor = ({
  initialOverrides,
}: EditorPropsType) => {
  const [
    overrides,
    setOverrides,
  ] = useState(initialOverrides);

  return <EditorPanel metadata={SAMPLE_METADATA} onChange={setOverrides} overrides={overrides} />;
};

const meta = {
  component: Editor,
  title: 'Editor/Panel',
} satisfies Meta<typeof Editor>;

type StoryType = StoryObj<typeof meta>;

export const Untouched: StoryType = {
  args: {
    initialOverrides: {},
  },
};

export const TitleTooLong: StoryType = {
  args: {
    initialOverrides: {
      title: 'Field notes from the ridge: three days, two storms and one very stubborn stove',
    },
  },
};

export default meta;
