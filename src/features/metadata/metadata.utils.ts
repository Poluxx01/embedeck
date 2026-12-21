import { parseHttpUrl, removeFragment } from '$utils/url.utils';

import { IMAGE_KEYS, MetaKey } from './metadata.constants';
import type {
  MetadataOverridesType,
  MetaKeyListType,
  MetaTagType,
  PageMetadataType,
} from './metadata.types';

const KEY_ATTRIBUTES = [
  'property',
  'name',
];
const MAX_CONTENT_LENGTH = 10_000;

const normalizeText = (value: string) => value.replace(/\s+/g, ' ').trim().slice(0, MAX_CONTENT_LENGTH);

const parseMetaTags = (page: Document): MetaTagType[] => {
  const tags = [
    ...page.querySelectorAll('meta[content]'),
  ].flatMap((element) => {
    const content = normalizeText(element.getAttribute('content') ?? '');

    return KEY_ATTRIBUTES.flatMap((attribute) => {
      const key = element.getAttribute(attribute)?.trim().toLowerCase();

      return key && key !== MetaKey.HTML_TITLE && content
        ? [
            {
              content,
              key,
            },
          ]
        : [];
    });
  });

  const title = normalizeText([
    ...page.querySelectorAll('title'),
  ].find((element) => !element.closest('svg'))?.textContent ?? '');

  return title
    ? [
        {
          content: title,
          key: MetaKey.HTML_TITLE,
        },
        ...tags,
      ]
    : tags;
};

export const parseMetadata = (html: string, pageUrl: string): PageMetadataType => {
  const page = new DOMParser().parseFromString(html, 'text/html');
  const baseHref = page.querySelector('base[href]')?.getAttribute('href');
  const baseUrl = (baseHref && parseHttpUrl(baseHref, pageUrl)?.href) || pageUrl;

  const findIcon = (selector: string) => {
    const href = page.querySelector(selector)?.getAttribute('href');

    const icon = href ? URL.parse(href, baseUrl) : null;

    return icon && /^(?:https?|data):$/.test(icon.protocol) ? icon.href : null;
  };

  const oembedHref = page.querySelector('link[type="application/json+oembed" i]')?.getAttribute('href');

  return {
    appleTouchIcon: findIcon('link[rel~="apple-touch-icon" i]'),
    baseUrl,
    favicon: findIcon('link[rel~="icon" i]') ?? new URL('/favicon.ico', pageUrl).href,
    oembed: null,
    oembedUrl: oembedHref ? (parseHttpUrl(oembedHref, baseUrl)?.href ?? null) : null,
    tags: parseMetaTags(page),
    url: removeFragment(pageUrl),
  };
};

export const readTag = (metadata: PageMetadataType, ...keys: MetaKeyListType) => {
  for (const key of keys) {
    const tag = metadata.tags.find((candidate) => candidate.key === key && candidate.content);

    if (tag) {
      return tag.content;
    }
  }

  return null;
};

export const readImageUrl = (metadata: PageMetadataType, ...keys: MetaKeyListType) => {
  const value = readTag(metadata, ...keys);

  return value ? (parseHttpUrl(value, metadata.baseUrl)?.href ?? null) : null;
};

export const listImageUrls = (metadata: PageMetadataType) => [
  ...new Set(IMAGE_KEYS.flatMap((key) => readImageUrl(metadata, key) ?? [])),
];

const OVERRIDDEN_KEYS: Record<keyof MetadataOverridesType, MetaKeyListType> = {
  card: [
    MetaKey.TWITTER_CARD,
  ],
  description: [
    MetaKey.DESCRIPTION,
    MetaKey.OG_DESCRIPTION,
    MetaKey.TWITTER_DESCRIPTION,
  ],
  image: [
    MetaKey.OG_IMAGE,
    MetaKey.TWITTER_IMAGE,
  ],
  siteName: [
    MetaKey.OG_SITE_NAME,
  ],
  themeColor: [
    MetaKey.THEME_COLOR,
  ],
  title: [
    MetaKey.HTML_TITLE,
    MetaKey.OG_TITLE,
    MetaKey.TWITTER_TITLE,
  ],
};

const STALE_IMAGE_KEYS: MetaKeyListType = [
  ...IMAGE_KEYS,
  MetaKey.OG_IMAGE_ALT,
  MetaKey.OG_IMAGE_HEIGHT,
  MetaKey.OG_IMAGE_WIDTH,
];

const isOverrideField = (field: string): field is keyof MetadataOverridesType => field in OVERRIDDEN_KEYS;

export const applyOverrides = (
  metadata: PageMetadataType,
  overrides: MetadataOverridesType,
): PageMetadataType => {
  const replacements = Object.keys(overrides).filter(isOverrideField).flatMap((field) => {
    const content = overrides[field];

    return content === undefined
      ? []
      : OVERRIDDEN_KEYS[field].map((key) => ({
          content: normalizeText(content),
          key,
        }));
  });

  const staleKeys = new Set<string>([
    ...replacements.map(({
      key,
    }) => key),
    ...(overrides.image === undefined ? [] : STALE_IMAGE_KEYS),
  ]);

  return {
    ...metadata,
    tags: [
      ...replacements,
      ...metadata.tags.filter(({
        key,
      }) => !staleKeys.has(key)),
    ],
  };
};
