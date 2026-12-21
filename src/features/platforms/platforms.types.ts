import type { ComponentType, SVGProps } from 'react';

import type { MetaKeyListType, PageMetadataType } from '$features/metadata/metadata.types';

export enum PlatformId {
  BLUESKY = 'bluesky',
  DISCORD = 'discord',
  FACEBOOK = 'facebook',
  GOOGLE = 'google',
  IMESSAGE = 'imessage',
  LINKEDIN = 'linkedin',
  MASTODON = 'mastodon',
  REDDIT = 'reddit',
  SIGNAL = 'signal',
  SLACK = 'slack',
  TEAMS = 'teams',
  TELEGRAM = 'telegram',
  THREADS = 'threads',
  WHATSAPP = 'whatsapp',
  X = 'x',
}

export enum Device {
  DESKTOP = 'desktop',
  PHONE = 'phone',
  TABLET = 'tablet',
}

export enum ColorScheme {
  DARK = 'dark',
  LIGHT = 'light',
}

export enum PreviewLayout {
  LARGE = 'large',
  NONE = 'none',
  TEXT = 'text',
  THUMBNAIL = 'thumbnail',
}

export type PreviewImageType = {
  bytes: number | null;
  height: number | null;
  src: string;
  width: number | null;
};

export type LinkPreviewType = {
  author: string | null;
  description: string | null;
  favicon: string | null;
  host: string;
  icon: string | null;
  image: PreviewImageType | null;
  isVideo: boolean;
  layout: PreviewLayout;
  siteName: string;
  themeColor: string | null;
  title: string;
  url: string;
};

export type LayoutContextType = {
  image: PreviewImageType | null;
  metadata: PageMetadataType;
};

export type PlatformCardPropsType = {
  device: Device;
  preview: LinkPreviewType;
};

export type PlatformType = {
  Card: ComponentType<PlatformCardPropsType>;
  cropsImage: boolean;
  descriptionKeys: MetaKeyListType;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconClassName?: string;
  id: PlatformId;
  imageKeys: MetaKeyListType;
  isShownWithoutTitle: boolean;
  isVideo: (metadata: PageMetadataType) => boolean;
  maxImageBytes: number | null;
  maxTextBytes: {
    description: number;
    title: number;
  } | null;
  name: string;
  resolveLayout: (context: LayoutContextType) => PreviewLayout;
  titleKeys: MetaKeyListType;
};
