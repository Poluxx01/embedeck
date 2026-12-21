import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import AddressBar from './AddressBar';

type AddressPropsType = {
  canLeave: boolean;
};

const START_URL = 'https://ridgeline.example/notes/ridge';

const Address = ({
  canLeave,
}: AddressPropsType) => {
  const [
    url,
    setUrl,
  ] = useState(START_URL);

  const leave = () => {
    setUrl(START_URL);
  };

  return <AddressBar key={url} onLeave={canLeave ? leave : null} onSubmit={setUrl} url={url} />;
};

const meta = {
  component: Address,
  title: 'Shell/Address bar',
} satisfies Meta<typeof Address>;

type StoryType = StoryObj<typeof meta>;

export const CurrentTab: StoryType = {
  args: {
    canLeave: false,
  },
};
export const TypedAddress: StoryType = {
  args: {
    canLeave: true,
  },
};

export default meta;
