import type { PageMetadataType } from '$features/metadata/metadata.types';

export enum TargetKind {
  ADDRESS = 'address',
  TAB = 'tab',
}

export type InspectionTargetType =
  | {
    kind: TargetKind.ADDRESS;
    url: string;
  } |
  {
    kind: TargetKind.TAB;
    tabId: number;
  };

export enum CrawlStatus {
  HTTP_ERROR = 'http_error',
  NEEDS_ACCESS = 'needs_access',
  NOT_HTML = 'not_html',
  NOT_WEB = 'not_web',
  OK = 'ok',
  UNREACHABLE = 'unreachable',
}

export type CrawlProblemType =
  | {
    canExtendAccess: boolean;
    status: CrawlStatus.UNREACHABLE;
  } |
  {
    httpStatus: number;
    status: CrawlStatus.HTTP_ERROR;
  } |
  {
    status: CrawlStatus.NEEDS_ACCESS | CrawlStatus.NOT_HTML | CrawlStatus.NOT_WEB;
  };

export type CrawlResultType =
  | CrawlProblemType |
  {
    // ! The browser only lets the request identify as a crawler on sites the user has granted.
    isIdentified: boolean;
    metadata: PageMetadataType;
    status: CrawlStatus.OK;
  };

export enum InspectionStatus {
  LOADING = 'loading',
  READY = 'ready',
  UNREADABLE = 'unreadable',
}

export type InspectionType =
  | {
    canExtendAccess: boolean;
    status: InspectionStatus.UNREADABLE;
  } |
  {
    crawl: CrawlResultType | null;
    page: PageMetadataType | null;
    status: InspectionStatus.READY;
    url: string;
  } |
  {
    status: InspectionStatus.LOADING;
  };
