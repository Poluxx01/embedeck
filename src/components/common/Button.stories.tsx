import type { Meta, StoryObj } from '@storybook/react-vite';
import { CopyIcon } from 'lucide-react';

import { i18n } from '$i18n/i18n';

import Button, { ButtonVariant } from './Button';
import IconButton from './IconButton';

type ButtonsPropsType = {
  isPending: boolean;
};

const Buttons = ({
  isPending,
}: ButtonsPropsType) => (
  <div className="flex flex-wrap items-center gap-3">
    {Object.values(ButtonVariant).map((variant) => (
      <Button
        Icon={CopyIcon}
        key={variant}
        label={i18n.t('editor.copy')}
        variant={variant}
      />
    ))}
    <IconButton Icon={CopyIcon} isPending={isPending} label={i18n.t('export.copy')} />
  </div>
);

const meta = {
  component: Buttons,
  title: 'Shared/Buttons',
} satisfies Meta<typeof Buttons>;

type StoryType = StoryObj<typeof meta>;

export const Ready: StoryType = {
  args: {
    isPending: false,
  },
};
export const Pending: StoryType = {
  args: {
    isPending: true,
  },
};

export default meta;
