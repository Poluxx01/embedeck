import type { PlatformType } from '$features/platforms/platforms.types';

export enum AuditSeverity {
  ERROR = 'error',
  TIP = 'tip',
  WARNING = 'warning',
}

export enum AuditCheck {
  CARD_MISSING = 'cardMissing',
  CRAWLER_DIFFERENT = 'crawlerDifferent',
  DESCRIPTION_LONG = 'descriptionLong',
  DESCRIPTION_MISSING = 'descriptionMissing',
  HIDDEN_FROM_CRAWLERS = 'hiddenFromCrawlers',
  IMAGE_ALT_MISSING = 'imageAltMissing',
  IMAGE_BROKEN = 'imageBroken',
  IMAGE_CROPPED = 'imageCropped',
  IMAGE_FORMAT = 'imageFormat',
  IMAGE_HEAVY = 'imageHeavy',
  IMAGE_INSECURE = 'imageInsecure',
  IMAGE_MISSING = 'imageMissing',
  IMAGE_RELATIVE = 'imageRelative',
  IMAGE_SIZE_MISMATCH = 'imageSizeMismatch',
  IMAGE_SMALL = 'imageSmall',
  SITE_NAME_MISSING = 'siteNameMissing',
  TITLE_LONG = 'titleLong',
  TITLE_MISSING = 'titleMissing',
  URL_MISMATCH = 'urlMismatch',
}

export type AuditIssueType = {
  check: AuditCheck;
  platforms: PlatformType[];
  severity: AuditSeverity;
  source?: string;
  value: number | string | null;
};
