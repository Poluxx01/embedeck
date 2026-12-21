import type { Meta, StoryObj } from '@storybook/react-vite';

import LanguageMenu from './LanguageMenu';

const meta = {
  component: LanguageMenu,
  title: 'Shell/Language menu',
} satisfies Meta<typeof LanguageMenu>;

type StoryType = StoryObj<typeof meta>;

export const Default: StoryType = {};

export default meta;
