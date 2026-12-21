export enum MetaKey {
  DESCRIPTION = 'description',
  HTML_TITLE = 'title',
  OG_DESCRIPTION = 'og:description',
  OG_IMAGE = 'og:image',
  OG_IMAGE_ALT = 'og:image:alt',
  OG_IMAGE_HEIGHT = 'og:image:height',
  OG_IMAGE_SECURE_URL = 'og:image:secure_url',
  OG_IMAGE_URL = 'og:image:url',
  OG_IMAGE_WIDTH = 'og:image:width',
  OG_SITE_NAME = 'og:site_name',
  OG_TITLE = 'og:title',
  OG_TYPE = 'og:type',
  OG_URL = 'og:url',
  OG_VIDEO = 'og:video',
  OG_VIDEO_SECURE_URL = 'og:video:secure_url',
  OG_VIDEO_URL = 'og:video:url',
  THEME_COLOR = 'theme-color',
  TWITTER_CARD = 'twitter:card',
  TWITTER_DESCRIPTION = 'twitter:description',
  TWITTER_IMAGE = 'twitter:image',
  TWITTER_IMAGE_SRC = 'twitter:image:src',
  TWITTER_PLAYER_STREAM = 'twitter:player:stream',
  TWITTER_TITLE = 'twitter:title',
}

export enum TwitterCard {
  PLAYER = 'player',
  SUMMARY = 'summary',
  SUMMARY_LARGE_IMAGE = 'summary_large_image',
}

export const OG_IMAGE_KEYS = [
  MetaKey.OG_IMAGE,
  MetaKey.OG_IMAGE_URL,
  MetaKey.OG_IMAGE_SECURE_URL,
];

export const TWITTER_IMAGE_KEYS = [
  MetaKey.TWITTER_IMAGE,
  MetaKey.TWITTER_IMAGE_SRC,
];

export const IMAGE_KEYS = [
  ...OG_IMAGE_KEYS,
  ...TWITTER_IMAGE_KEYS,
];
