import type { Meta, StoryObj } from '@storybook/react-vite';

import { CrawlStatus } from '$features/inspection/inspection.types';
import { BARE_METADATA, SAMPLE_METADATA } from '$features/metadata/metadata.fixtures';

import {
  auditCrawl,
  auditMetadata,
  sortIssues,
} from '../audit.utils';
import AuditPanel from './AuditPanel';

const meta = {
  args: {
    isComplete: true,
    issues: [],
    url: SAMPLE_METADATA.url,
  },
  component: AuditPanel,
  title: 'Issues/Panel',
} satisfies Meta<typeof AuditPanel>;

type StoryType = StoryObj<typeof meta>;

const HTTP_FORBIDDEN = 403;

const BARE_CRAWL = {
  isIdentified: true,
  metadata: BARE_METADATA,
  status: CrawlStatus.OK,
} as const;

export const WithIssues: StoryType = {
  args: {
    crawl: BARE_CRAWL,
    issues: sortIssues([
      ...auditCrawl(SAMPLE_METADATA, BARE_CRAWL),
      ...auditMetadata({
        metadata: BARE_METADATA,
        probes: {},
      }),
    ]),
  },
};

export const Clean: StoryType = {
  args: {
    crawl: {
      isIdentified: true,
      metadata: SAMPLE_METADATA,
      status: CrawlStatus.OK,
    },
  },
};

export const RegularBrowser: StoryType = {
  args: {
    crawl: {
      isIdentified: false,
      metadata: SAMPLE_METADATA,
      status: CrawlStatus.OK,
    },
  },
};

export const Checking: StoryType = {
  args: {
    crawl: null,
  },
};
export const NeedsAccess: StoryType = {
  args: {
    crawl: {
      status: CrawlStatus.NEEDS_ACCESS,
    },
  },
};
export const Blocked: StoryType = {
  args: {
    crawl: {
      httpStatus: HTTP_FORBIDDEN,
      status: CrawlStatus.HTTP_ERROR,
    },
  },
};
export const Unreachable: StoryType = {
  args: {
    crawl: {
      canExtendAccess: true,
      status: CrawlStatus.UNREACHABLE,
    },
  },
};
export const NotHtml: StoryType = {
  args: {
    crawl: {
      status: CrawlStatus.NOT_HTML,
    },
  },
};

export default meta;
