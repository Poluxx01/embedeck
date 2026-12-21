import type { MetaKey, TwitterCard } from './metadata.constants';

export type MetaTagType = {
  content: string;
  key: string;
};

export type OembedType = {
  author: string | null;
  provider: string | null;
};

export type PageMetadataType = {
  appleTouchIcon: string | null;
  baseUrl: string;
  favicon: string | null;
  oembed: OembedType | null;
  oembedUrl: string | null;
  tags: MetaTagType[];
  url: string;
};

export type MetadataOverridesType = {
  card?: TwitterCard;
  description?: string;
  image?: string;
  siteName?: string;
  themeColor?: string;
  title?: string;
};

export type MetaKeyListType = readonly MetaKey[];
