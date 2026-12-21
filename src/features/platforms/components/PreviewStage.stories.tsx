import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProbeStatus } from '$features/inspection/image-probe.utils';
import {
  BARE_METADATA,
  SAMPLE_IMAGE_URL,
  SAMPLE_METADATA,
} from '$features/metadata/metadata.fixtures';
import type { PageMetadataType } from '$features/metadata/metadata.types';

import { buildLinkPreview } from '../link-preview.utils';
import {
  COLOR_SCHEMES,
  DEVICE_WIDTHS,
  PLATFORMS,
} from '../platforms.constants';
import {
  type Device,
  Device as DeviceValue,
  PlatformId,
} from '../platforms.types';
import PreviewStage from './PreviewStage';

const PROBES = {
  [SAMPLE_IMAGE_URL]: {
    bytes: 214_149,
    height: 630,
    mimeType: 'image/png',
    src: SAMPLE_IMAGE_URL,
    status: ProbeStatus.READY as const,
    width: 1200,
  },
};

type AppPreviewsPropsType = {
  device: Device;
  metadata: PageMetadataType;
  platformId: PlatformId;
};

const AppPreviews = ({
  device,
  metadata,
  platformId,
}: AppPreviewsPropsType) => (
  <div className="flex flex-wrap gap-5">
    {PLATFORMS.filter(({
      id,
    }) => id === platformId).flatMap((platform) => COLOR_SCHEMES.map((scheme) => (
      <PreviewStage
        availableWidth={DEVICE_WIDTHS[device]}
        device={device}
        key={scheme}
        platform={platform}
        preview={buildLinkPreview(platform, metadata, PROBES)}
        scheme={scheme}
      />
    )))}
  </div>
);

const meta = {
  args: {
    device: DeviceValue.PHONE,
    metadata: SAMPLE_METADATA,
  },
  argTypes: {
    device: {
      control: 'inline-radio',
      options: Object.values(DeviceValue),
    },
    metadata: {
      control: false,
    },
    platformId: {
      control: 'select',
      options: Object.values(PlatformId),
    },
  },
  component: AppPreviews,
  title: 'Previews/Apps',
} satisfies Meta<typeof AppPreviews>;

type StoryType = StoryObj<typeof meta>;

export const Facebook: StoryType = {
  args: {
    platformId: PlatformId.FACEBOOK,
  },
};
export const X: StoryType = {
  args: {
    platformId: PlatformId.X,
  },
};
export const Linkedin: StoryType = {
  args: {
    platformId: PlatformId.LINKEDIN,
  },
};
export const Discord: StoryType = {
  args: {
    platformId: PlatformId.DISCORD,
  },
};
export const Slack: StoryType = {
  args: {
    platformId: PlatformId.SLACK,
  },
};
export const Whatsapp: StoryType = {
  args: {
    platformId: PlatformId.WHATSAPP,
  },
};
export const Telegram: StoryType = {
  args: {
    platformId: PlatformId.TELEGRAM,
  },
};
export const Imessage: StoryType = {
  args: {
    platformId: PlatformId.IMESSAGE,
  },
};
export const Signal: StoryType = {
  args: {
    platformId: PlatformId.SIGNAL,
  },
};
export const Teams: StoryType = {
  args: {
    platformId: PlatformId.TEAMS,
  },
};
export const Bluesky: StoryType = {
  args: {
    platformId: PlatformId.BLUESKY,
  },
};
export const Mastodon: StoryType = {
  args: {
    platformId: PlatformId.MASTODON,
  },
};
export const Threads: StoryType = {
  args: {
    platformId: PlatformId.THREADS,
  },
};
export const Reddit: StoryType = {
  args: {
    platformId: PlatformId.REDDIT,
  },
};
export const Google: StoryType = {
  args: {
    platformId: PlatformId.GOOGLE,
  },
};
export const WithoutCard: StoryType = {
  args: {
    metadata: BARE_METADATA,
    platformId: PlatformId.X,
  },
};

export default meta;
