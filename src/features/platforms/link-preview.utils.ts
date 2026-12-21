import { type ImageProbeType, ProbeStatus } from '$features/inspection/image-probe.utils';
import { MetaKey } from '$features/metadata/metadata.constants';
import type { PageMetadataType } from '$features/metadata/metadata.types';
import { readImageUrl, readTag } from '$features/metadata/metadata.utils';
import { trimToBytes } from '$utils/text.utils';
import { getDisplayHost } from '$utils/url.utils';

import {
  type LinkPreviewType,
  type PlatformType,
  type PreviewImageType,
  PreviewLayout,
} from './platforms.types';
import { readDiscordPlayerColor } from './video.utils';

export type ImageProbesType = Readonly<Record<string, ImageProbeType>>;

const findImage = (
  platform: PlatformType,
  metadata: PageMetadataType,
  probes: ImageProbesType,
): PreviewImageType | null => {
  const url = readImageUrl(metadata, ...platform.imageKeys);
  const probe = url ? probes[url] : undefined;

  if (!url || probe?.status === ProbeStatus.FAILED) {
    return null;
  }

  return probe ?? {
    bytes: null,
    height: null,
    src: url,
    width: null,
  };
};

const readThemeColor = (metadata: PageMetadataType) => {
  const color = readTag(metadata, MetaKey.THEME_COLOR);

  return color && /^#(?:[\da-f]{6}|[\da-f]{8})$/i.test(color) ? color : null;
};

export const buildLinkPreview = (
  platform: PlatformType,
  metadata: PageMetadataType,
  probes: ImageProbesType,
): LinkPreviewType => {
  const host = getDisplayHost(metadata.url);
  const title = readTag(metadata, ...platform.titleKeys);
  const image = findImage(platform, metadata, probes);
  const isShown = title !== null || platform.isShownWithoutTitle;

  const description = readTag(metadata, ...platform.descriptionKeys);
  const {
    maxTextBytes,
  } = platform;

  return {
    author: metadata.oembed?.author ?? null,
    description: description && maxTextBytes ? trimToBytes(description, maxTextBytes.description) : description,
    favicon: metadata.favicon,
    host,
    icon: metadata.appleTouchIcon ?? metadata.favicon,
    image,
    isVideo: platform.isVideo(metadata),
    layout: isShown
      ? platform.resolveLayout({
          image,
          metadata,
        })
      : PreviewLayout.NONE,
    siteName: metadata.oembed?.provider ?? readTag(metadata, MetaKey.OG_SITE_NAME) ?? host,
    themeColor: readDiscordPlayerColor(metadata) ?? readThemeColor(metadata),
    title: title && maxTextBytes ? trimToBytes(title, maxTextBytes.title) : (title ?? host),
    url: metadata.url,
  };
};
