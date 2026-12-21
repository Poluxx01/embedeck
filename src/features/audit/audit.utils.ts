import { type ImageProbeType, ProbeStatus } from '$features/inspection/image-probe.utils';
import { type CrawlResultType, CrawlStatus } from '$features/inspection/inspection.types';
import {
  IMAGE_KEYS,
  MetaKey,
  OG_IMAGE_KEYS,
  TwitterCard,
} from '$features/metadata/metadata.constants';
import type { MetaKeyListType, PageMetadataType } from '$features/metadata/metadata.types';
import {
  applyOverrides,
  listImageUrls,
  readImageUrl,
  readTag,
} from '$features/metadata/metadata.utils';
import { buildLinkPreview, type ImageProbesType } from '$features/platforms/link-preview.utils';
import { LARGE_CARD_IMAGE, PLATFORMS } from '$features/platforms/platforms.constants';
import type { PlatformType } from '$features/platforms/platforms.types';
import { getDisplayHost, parseHttpUrl } from '$utils/url.utils';

import {
  AuditCheck,
  type AuditIssueType,
  AuditSeverity,
} from './audit.types';

export const MAX_TITLE_LENGTH = 70;
export const MAX_DESCRIPTION_LENGTH = 200;
export const RECOMMENDED_IMAGE = {
  height: 630,
  width: 1200,
};

const RECOMMENDED_RATIO = RECOMMENDED_IMAGE.width / RECOMMENDED_IMAGE.height;
const RATIO_TOLERANCE = 0.15;
const RELIABLE_FORMATS = [
  'image/gif',
  'image/jpeg',
  'image/png',
  'image/webp',
];

const PAGE_KEYS = [
  MetaKey.DESCRIPTION,
  MetaKey.HTML_TITLE,
];

const SHARED_KEYS = [
  MetaKey.OG_TITLE,
  MetaKey.OG_DESCRIPTION,
  MetaKey.OG_IMAGE,
  MetaKey.OG_SITE_NAME,
  MetaKey.TWITTER_CARD,
  MetaKey.TWITTER_TITLE,
  MetaKey.TWITTER_DESCRIPTION,
  MetaKey.TWITTER_IMAGE,
];

export type AuditInputType = {
  metadata: PageMetadataType;
  probes: ImageProbesType;
};

type ReadyProbeType = Extract<ImageProbeType, {
  status: ProbeStatus.READY;
}>;

const listWithoutTag = (metadata: PageMetadataType, keysOf: (platform: PlatformType) => MetaKeyListType) =>
  PLATFORMS.filter((platform) => {
    const keys = keysOf(platform);
    const sharingKeys = keys.filter((key) => !PAGE_KEYS.includes(key));

    return keys[0] === sharingKeys[0] && !readTag(metadata, ...sharingKeys);
  });

const auditTexts = ({
  metadata,
}: AuditInputType): AuditIssueType[] => {
  const issues: AuditIssueType[] = [];
  const title = readTag(metadata, MetaKey.OG_TITLE);
  const description = readTag(metadata, MetaKey.OG_DESCRIPTION);

  if (!title) {
    issues.push({
      check: AuditCheck.TITLE_MISSING,
      platforms: listWithoutTag(metadata, ({
        titleKeys,
      }) => titleKeys),
      severity: AuditSeverity.ERROR,
      value: null,
    });
  } else if (title.length > MAX_TITLE_LENGTH) {
    issues.push({
      check: AuditCheck.TITLE_LONG,
      platforms: [],
      severity: AuditSeverity.WARNING,
      value: `${title.length} / ${MAX_TITLE_LENGTH}`,
    });
  }

  if (!description) {
    issues.push({
      check: AuditCheck.DESCRIPTION_MISSING,
      platforms: listWithoutTag(metadata, ({
        descriptionKeys,
      }) => descriptionKeys),
      severity: AuditSeverity.WARNING,
      value: null,
    });
  } else if (description.length > MAX_DESCRIPTION_LENGTH) {
    issues.push({
      check: AuditCheck.DESCRIPTION_LONG,
      platforms: [],
      severity: AuditSeverity.WARNING,
      value: `${description.length} / ${MAX_DESCRIPTION_LENGTH}`,
    });
  }

  return issues;
};

const auditCard = ({
  metadata,
  probes,
}: AuditInputType): AuditIssueType[] => {
  if (readTag(metadata, MetaKey.TWITTER_CARD)) {
    return [];
  }

  const withLargeCard = applyOverrides(metadata, {
    card: TwitterCard.SUMMARY_LARGE_IMAGE,
  });

  const platforms = PLATFORMS.filter((platform) =>
    buildLinkPreview(platform, metadata, probes).layout !== buildLinkPreview(platform, withLargeCard, probes).layout);

  return platforms.length > 0
    ? [
        {
          check: AuditCheck.CARD_MISSING,
          platforms,
          severity: AuditSeverity.WARNING,
          value: null,
        },
      ]
    : [];
};

const auditDetails = ({
  metadata,
}: AuditInputType): AuditIssueType[] => {
  const issues: AuditIssueType[] = [];
  const declaredUrl = parseHttpUrl(readTag(metadata, MetaKey.OG_URL) ?? '', metadata.baseUrl);

  if (declaredUrl && getDisplayHost(declaredUrl.href) !== getDisplayHost(metadata.url)) {
    issues.push({
      check: AuditCheck.URL_MISMATCH,
      platforms: [],
      severity: AuditSeverity.WARNING,
      value: declaredUrl.host,
    });
  }

  if (!readTag(metadata, MetaKey.OG_SITE_NAME)) {
    issues.push({
      check: AuditCheck.SITE_NAME_MISSING,
      platforms: [],
      severity: AuditSeverity.TIP,
      value: null,
    });
  }

  if (readImageUrl(metadata, ...OG_IMAGE_KEYS) && !readTag(metadata, MetaKey.OG_IMAGE_ALT)) {
    issues.push({
      check: AuditCheck.IMAGE_ALT_MISSING,
      platforms: [],
      severity: AuditSeverity.TIP,
      value: null,
    });
  }

  return issues;
};

const usesImage = (metadata: PageMetadataType, url: string) => ({
  imageKeys,
}: PlatformType) =>
  readImageUrl(metadata, ...imageKeys) === url;

const auditImageSize = ({
  metadata,
  probes,
}: AuditInputType, url: string, probe: ReadyProbeType): AuditIssueType[] => {
  const value = `${probe.width} × ${probe.height}`;

  if (probe.width < LARGE_CARD_IMAGE.width || probe.height < LARGE_CARD_IMAGE.height) {
    const recommendedProbes = {
      ...probes,
      [url]: {
        ...probe,
        ...RECOMMENDED_IMAGE,
      },
    };

    const platforms = PLATFORMS.filter((platform) => {
      const {
        layout,
      } = buildLinkPreview(platform, metadata, probes);

      return layout !== buildLinkPreview(platform, metadata, recommendedProbes).layout;
    });

    return platforms.length > 0
      ? [
          {
            check: AuditCheck.IMAGE_SMALL,
            platforms,
            severity: AuditSeverity.ERROR,
            value,
          },
        ]
      : [];
  }

  const isCropped = Math.abs(probe.width / probe.height - RECOMMENDED_RATIO) > RATIO_TOLERANCE;
  const platforms = PLATFORMS.filter(({
    cropsImage,
  }) => cropsImage).filter(usesImage(metadata, url));

  return isCropped && platforms.length > 0
    ? [
        {
          check: AuditCheck.IMAGE_CROPPED,
          platforms,
          severity: AuditSeverity.WARNING,
          value,
        },
      ]
    : [];
};

const auditImageFile = (
  metadata: PageMetadataType,
  url: string,
  {
    bytes,
    mimeType,
  }: ReadyProbeType,
): AuditIssueType[] => {
  const issues: AuditIssueType[] = [];

  const tooHeavyFor = PLATFORMS
    .filter(({
      maxImageBytes,
    }) => maxImageBytes !== null && bytes !== null && bytes > maxImageBytes)
    .filter(usesImage(metadata, url));

  if (bytes !== null && tooHeavyFor.length > 0) {
    issues.push({
      check: AuditCheck.IMAGE_HEAVY,
      platforms: tooHeavyFor,
      severity: AuditSeverity.ERROR,
      value: bytes,
    });
  }

  if (mimeType?.startsWith('image/') && !RELIABLE_FORMATS.includes(mimeType)) {
    issues.push({
      check: AuditCheck.IMAGE_FORMAT,
      platforms: [],
      severity: AuditSeverity.ERROR,
      value: mimeType,
    });
  }

  return issues;
};

const auditDeclaredSize = (metadata: PageMetadataType, url: string, probe: ReadyProbeType): AuditIssueType[] => {
  const declaredWidth = Number(readTag(metadata, MetaKey.OG_IMAGE_WIDTH) ?? probe.width);
  const declaredHeight = Number(readTag(metadata, MetaKey.OG_IMAGE_HEIGHT) ?? probe.height);
  const isExact = declaredWidth === probe.width && declaredHeight === probe.height;

  return isExact || readImageUrl(metadata, ...OG_IMAGE_KEYS) !== url
    ? []
    : [
        {
          check: AuditCheck.IMAGE_SIZE_MISMATCH,
          platforms: [],
          severity: AuditSeverity.TIP,
          value: `${declaredWidth} × ${declaredHeight} ≠ ${probe.width} × ${probe.height}`,
        },
      ];
};

const auditImage = (input: AuditInputType, url: string): AuditIssueType[] => {
  const probe = input.probes[url];

  const insecure: AuditIssueType[] = url.startsWith('http:') && input.metadata.url.startsWith('https:')
    ? [
        {
          check: AuditCheck.IMAGE_INSECURE,
          platforms: [],
          severity: AuditSeverity.WARNING,
          value: url,
        },
      ]
    : [];

  if (!probe) {
    return insecure;
  }

  if (probe.status === ProbeStatus.FAILED) {
    return [
      ...insecure,
      {
        check: AuditCheck.IMAGE_BROKEN,
        platforms: [],
        severity: AuditSeverity.ERROR,
        value: url,
      },
    ];
  }

  return [
    ...insecure,
    ...auditImageSize(input, url, probe),
    ...auditImageFile(input.metadata, url, probe),
    ...auditDeclaredSize(input.metadata, url, probe),
  ];
};

const auditImages = (input: AuditInputType): AuditIssueType[] => {
  const {
    metadata,
  } = input;

  const withoutImage = PLATFORMS.filter(({
    imageKeys,
  }) =>
    imageKeys.length > 0 && !readImageUrl(metadata, ...imageKeys));

  const relativePath = metadata.tags.find(({
    content,
    key,
  }) =>
    IMAGE_KEYS.some((imageKey) => imageKey === key) && !URL.canParse(content))?.content;

  return [
    ...(withoutImage.length > 0
      ? [
          {
            check: AuditCheck.IMAGE_MISSING,
            platforms: withoutImage,
            severity: AuditSeverity.ERROR,
            value: null,
          },
        ]
      : []),
    ...(relativePath
      ? [
          {
            check: AuditCheck.IMAGE_RELATIVE,
            platforms: [],
            severity: AuditSeverity.ERROR,
            value: relativePath,
          },
        ]
      : []),
    ...listImageUrls(metadata).flatMap((url) => auditImage(input, url).map((issue) => ({
      ...issue,
      source: url,
    }))),
  ];
};

export const auditCrawl = (page: PageMetadataType, crawl: CrawlResultType | null): AuditIssueType[] => {
  if (crawl?.status !== CrawlStatus.OK) {
    return [];
  }

  const {
    metadata,
  } = crawl;
  const hiddenKeys = SHARED_KEYS.filter((key) => readTag(page, key) && !readTag(metadata, key));

  const differentKeys = SHARED_KEYS.filter((key) =>
    readTag(page, key) && readTag(metadata, key) && readTag(page, key) !== readTag(metadata, key));

  const found = [
    {
      check: AuditCheck.HIDDEN_FROM_CRAWLERS,
      keys: hiddenKeys,
      severity: AuditSeverity.ERROR,
    },
    {
      check: AuditCheck.CRAWLER_DIFFERENT,
      keys: differentKeys,
      severity: AuditSeverity.TIP,
    },
  ];

  return found
    .filter(({
      keys,
    }) => keys.length > 0)
    .map(({
      check,
      keys,
      severity,
    }) => ({
      check,
      platforms: [],
      severity,
      value: keys.join(', '),
    }));
};

const SEVERITY_ORDER = [
  AuditSeverity.ERROR,
  AuditSeverity.WARNING,
  AuditSeverity.TIP,
];

export const sortIssues = (issues: AuditIssueType[]) =>
  issues.toSorted((first, second) => SEVERITY_ORDER.indexOf(first.severity) - SEVERITY_ORDER.indexOf(second.severity));

export const auditMetadata = (input: AuditInputType): AuditIssueType[] => [
  ...auditTexts(input),
  ...auditImages(input),
  ...auditCard(input),
  ...auditDetails(input),
];
