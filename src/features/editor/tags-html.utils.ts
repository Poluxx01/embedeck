import {
  IMAGE_KEYS,
  MetaKey,
  OG_IMAGE_KEYS,
  TWITTER_IMAGE_KEYS,
} from '$features/metadata/metadata.constants';
import type { PageMetadataType } from '$features/metadata/metadata.types';
import { readImageUrl, readTag } from '$features/metadata/metadata.utils';

const OPEN_GRAPH_PREFIX = 'og:';

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

const buildTag = (key: MetaKey, content: string | null) => {
  const attribute = key.startsWith(OPEN_GRAPH_PREFIX) ? 'property' : 'name';

  return content
    ? [
        `<meta ${attribute}="${key}" content="${escapeHtml(content)}">`,
      ]
    : [];
};

const omitRepeated = (content: string | null, reference: string | null) => content === reference ? null : content;

export const buildTagsHtml = (metadata: PageMetadataType) => {
  const read = (...keys: MetaKey[]) => readTag(metadata, ...keys);
  const title = read(MetaKey.OG_TITLE, MetaKey.TWITTER_TITLE, MetaKey.HTML_TITLE);
  const description = read(MetaKey.OG_DESCRIPTION, MetaKey.TWITTER_DESCRIPTION, MetaKey.DESCRIPTION);
  const image = readImageUrl(metadata, ...OG_IMAGE_KEYS) ?? readImageUrl(metadata, ...IMAGE_KEYS);
  const pageTitle = read(MetaKey.HTML_TITLE) ?? title;

  return [
    ...(pageTitle
      ? [
          `<title>${escapeHtml(pageTitle)}</title>`,
        ]
      : []),
    ...buildTag(MetaKey.DESCRIPTION, read(MetaKey.DESCRIPTION) ?? description),
    ...buildTag(MetaKey.THEME_COLOR, read(MetaKey.THEME_COLOR)),
    ...buildTag(MetaKey.OG_TYPE, read(MetaKey.OG_TYPE)),
    ...buildTag(MetaKey.OG_URL, read(MetaKey.OG_URL) ?? metadata.url),
    ...buildTag(MetaKey.OG_SITE_NAME, read(MetaKey.OG_SITE_NAME)),
    ...buildTag(MetaKey.OG_TITLE, title),
    ...buildTag(MetaKey.OG_DESCRIPTION, description),
    ...buildTag(MetaKey.OG_IMAGE, image),
    ...buildTag(MetaKey.OG_IMAGE_WIDTH, read(MetaKey.OG_IMAGE_WIDTH)),
    ...buildTag(MetaKey.OG_IMAGE_HEIGHT, read(MetaKey.OG_IMAGE_HEIGHT)),
    ...buildTag(MetaKey.OG_IMAGE_ALT, read(MetaKey.OG_IMAGE_ALT)),
    ...buildTag(MetaKey.TWITTER_CARD, read(MetaKey.TWITTER_CARD)),
    ...buildTag(MetaKey.TWITTER_TITLE, omitRepeated(read(MetaKey.TWITTER_TITLE), title)),
    ...buildTag(MetaKey.TWITTER_DESCRIPTION, omitRepeated(read(MetaKey.TWITTER_DESCRIPTION), description)),
    ...buildTag(MetaKey.TWITTER_IMAGE, omitRepeated(readImageUrl(metadata, ...TWITTER_IMAGE_KEYS), image)),
  ].join('\n');
};
