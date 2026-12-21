import {
  describe,
  expect,
  it,
} from 'vitest';

import { AuditCheck } from '$features/audit/audit.types';
import { auditCrawl, auditMetadata } from '$features/audit/audit.utils';
import { type ImageProbeType, ProbeStatus } from '$features/inspection/image-probe.utils';
import { CrawlStatus } from '$features/inspection/inspection.types';
import { getSiteOrigins } from '$features/inspection/site-access.utils';
import { parseMetadata } from '$features/metadata/metadata.utils';
import { buildLinkPreview } from '$features/platforms/link-preview.utils';
import { PLATFORMS } from '$features/platforms/platforms.constants';
import { PlatformId, PreviewLayout } from '$features/platforms/platforms.types';
import { toggleKeepingOne } from '$features/preferences/selection.utils';
import { parseAddress } from '$utils/url.utils';

const PAGE = 'https://example.com/';
const IMAGE = 'https://example.com/cover.png';
const {
  LARGE,
  NONE,
  TEXT,
  THUMBNAIL,
} = PreviewLayout;

const TITLE = '<meta property="og:title" content="Title">';
const TEXTS = `<title>Page</title>${TITLE}<meta property="og:description" content="Text"><meta property="og:type" content="website">`;
const COVER = `<meta property="og:image" content="${IMAGE}">`;
const LARGE_CARD = '<meta name="twitter:card" content="summary_large_image">';

const image = (width: number, height: number, bytes = 1000): ImageProbeType =>
  ({
    bytes,
    height,
    mimeType: 'image/png',
    src: IMAGE,
    status: ProbeStatus.READY,
    width,
  });

const layoutOf = (id: PlatformId, html: string, probe?: ImageProbeType) =>
  buildLinkPreview(PLATFORMS.find((platform) => platform.id === id)!, parseMetadata(html, PAGE), probe
    ? {
        [IMAGE]: probe,
      }
    : {}).layout;

describe('card layout per app', () => {
  it.each([
    [
      PlatformId.FACEBOOK,
      TEXTS + COVER,
      image(1200, 630),
      LARGE,
    ],
    [
      PlatformId.FACEBOOK,
      TEXTS + COVER,
      image(400, 400),
      THUMBNAIL,
    ],
    [
      PlatformId.FACEBOOK,
      TEXTS + COVER,
      image(100, 100),
      TEXT,
    ],
    [
      PlatformId.X,
      TEXTS + COVER + LARGE_CARD,
      image(1200, 630),
      LARGE,
    ],
    [
      PlatformId.X,
      TEXTS + COVER,
      image(1200, 630),
      THUMBNAIL,
    ],
    [
      PlatformId.X,
      TITLE + COVER,
      image(1200, 630),
      NONE,
    ],
    [
      PlatformId.LINKEDIN,
      TEXTS + COVER,
      image(1200, 630),
      THUMBNAIL,
    ],
    [
      PlatformId.DISCORD,
      TEXTS + COVER,
      image(1200, 630),
      THUMBNAIL,
    ],
    [
      PlatformId.DISCORD,
      TEXTS + COVER + LARGE_CARD,
      image(1200, 630),
      LARGE,
    ],
    [
      PlatformId.WHATSAPP,
      TEXTS + COVER,
      image(1200, 630),
      LARGE,
    ],
    [
      PlatformId.WHATSAPP,
      TEXTS + COVER,
      image(1200, 630, 700 * 1024),
      THUMBNAIL,
    ],
    [
      PlatformId.WHATSAPP,
      TEXTS + COVER,
      image(2000, 400),
      THUMBNAIL,
    ],
    [
      PlatformId.TELEGRAM,
      TEXTS + COVER,
      image(500, 500),
      THUMBNAIL,
    ],
    [
      PlatformId.TELEGRAM,
      TEXTS + COVER + LARGE_CARD,
      image(500, 500),
      LARGE,
    ],
    [
      PlatformId.SIGNAL,
      TEXTS + COVER,
      image(600, 590),
      THUMBNAIL,
    ],
    [
      PlatformId.SIGNAL,
      TEXTS + COVER,
      image(1200, 630),
      LARGE,
    ],
    [
      PlatformId.MASTODON,
      TEXTS + COVER,
      image(600, 900),
      THUMBNAIL,
    ],
    [
      PlatformId.THREADS,
      TEXTS + COVER,
      image(150, 150),
      TEXT,
    ],
    [
      PlatformId.GOOGLE,
      TEXTS + COVER,
      image(1200, 630),
      TEXT,
    ],
  ])('%s', (id, html, probe, layout) => {
    expect(layoutOf(id, html, probe)).toBe(layout);
  });

  it('starts large while the image is being measured, and drops an image that failed to load', () => {
    expect(layoutOf(PlatformId.FACEBOOK, TEXTS + COVER)).toBe(LARGE);
    expect(layoutOf(PlatformId.FACEBOOK, TEXTS + COVER, {
      status: ProbeStatus.FAILED,
    })).toBe(TEXT);
  });

  it.each([
    [
      'a video page plays on YouTube',
      'https://www.youtube.com/watch?v=1',
      'https://www.youtube.com/embed/1',
      LARGE,
      '#ff0000',
    ],
    [
      'a video file plays on any site',
      PAGE,
      '/film.mp4?v=2',
      LARGE,
      null,
    ],
    [
      'another player stays a small card',
      PAGE,
      'https://example.com/embed/1',
      THUMBNAIL,
      null,
    ],
  ])('Discord: %s', (_, url, video, layout, color) => {
    const discord = PLATFORMS.find((platform) => platform.id === PlatformId.DISCORD)!;
    const html = `${TEXTS.replace('website', 'video.other')}${COVER}<meta property="og:video" content="${video}">`;

    expect(buildLinkPreview(discord, parseMetadata(html, url), {})).toMatchObject({
      isVideo: layout === LARGE,
      layout,
      themeColor: color,
    });
  });

  it('X keeps a player card small, and WhatsApp only plays the sites it knows', () => {
    const html = `${TEXTS}${COVER}<meta name="twitter:card" content="player">`;
    const previewOf = (id: PlatformId, url: string) =>
      buildLinkPreview(PLATFORMS.find((platform) => platform.id === id)!, parseMetadata(html, url), {});

    expect(previewOf(PlatformId.X, PAGE)).toMatchObject({
      isVideo: true,
      layout: THUMBNAIL,
    });
    expect(previewOf(PlatformId.WHATSAPP, 'https://www.youtube.com/watch?v=1')).toMatchObject({
      isVideo: true,
      layout: LARGE,
    });
    expect(previewOf(PlatformId.WHATSAPP, PAGE).isVideo).toBe(false);
  });

  it('cuts a Discord title exactly where Discord does', () => {
    const discord = PLATFORMS.find((platform) => platform.id === PlatformId.DISCORD)!;
    const title = '100 PERSONNES RÉPONDENT AUX PIRES DILEMMES (ft Inoxtag, Adèle, Amine, Gotaga & Nico)';

    expect(buildLinkPreview(discord, parseMetadata(`<title>${title}</title>`, PAGE), {}).title)
      .toBe('100 PERSONNES RÉPONDENT AUX PIRES DILEMMES (ft Inoxtag, Adèle, Am...');
  });

  it('shows only the link where an app needs a title', () => {
    expect(layoutOf(PlatformId.DISCORD, '')).toBe(NONE);
    expect(layoutOf(PlatformId.FACEBOOK, '')).toBe(TEXT);
  });

  it('keeps only hex colors, so a page cannot reach the styles of the extension', () => {
    const colorOf = (color: string) => buildLinkPreview(PLATFORMS[0]!, parseMetadata(`<meta name="theme-color" content="${color}">`, PAGE), {}).themeColor;

    expect([
      '#2f6f73',
      'var(--primary)',
      'red',
    ].map(colorOf)).toEqual([
      '#2f6f73',
      null,
      null,
    ]);
  });

  it('gives Google the page title and the other apps og:title', () => {
    const titles = PLATFORMS.map((platform) => [
      platform.id,
      buildLinkPreview(platform, parseMetadata(TEXTS, PAGE), {}).title,
    ]);

    expect(titles.filter(([
      ,
      title,
    ]) => title === 'Page')).toEqual([
      [
        PlatformId.GOOGLE,
        'Page',
      ],
    ]);
  });
});

describe('audit', () => {
  const audit = (html: string, probe?: ImageProbeType) =>
    auditMetadata({
      metadata: parseMetadata(html, PAGE),
      probes: probe
        ? {
            [IMAGE]: probe,
          }
        : {},
    });

  const checksOf = (html: string, probe?: ImageProbeType) => audit(html, probe).map(({
    check,
  }) => check);
  const COMPLETE = `${TEXTS}${COVER}${LARGE_CARD}<meta property="og:site_name" content="Site"><meta property="og:image:alt" content="Alt">`;

  it('finds nothing on a complete page', () => {
    expect(audit(COMPLETE, image(1200, 630))).toEqual([]);
  });

  it('lists what an empty page misses', () => {
    expect(checksOf('')).toEqual([
      AuditCheck.TITLE_MISSING,
      AuditCheck.DESCRIPTION_MISSING,
      AuditCheck.IMAGE_MISSING,
      AuditCheck.SITE_NAME_MISSING,
    ]);
  });

  it('names the apps that refuse a heavy image', () => {
    const [
      issue,
    ] = audit(COMPLETE, image(1200, 630, 700 * 1024));

    expect(issue?.check).toBe(AuditCheck.IMAGE_HEAVY);
    expect(issue?.platforms.map(({
      id,
    }) => id)).toEqual([
      PlatformId.WHATSAPP,
    ]);
  });

  it('names the apps whose card shrinks with a small image', () => {
    const [
      issue,
    ] = audit(COMPLETE, image(400, 210));

    expect(issue?.check).toBe(AuditCheck.IMAGE_SMALL);
    expect(issue?.platforms.map(({
      id,
    }) => id)).toEqual([
      PlatformId.FACEBOOK,
    ]);
  });

  it.each([
    [
      'a portrait image',
      COMPLETE,
      image(800, 1200),
      AuditCheck.IMAGE_CROPPED,
    ],
    [
      'a broken image',
      COMPLETE,
      {
        status: ProbeStatus.FAILED,
      } as const,
      AuditCheck.IMAGE_BROKEN,
    ],
    [
      'a missing twitter:card',
      COMPLETE.replace(LARGE_CARD, ''),
      image(1200, 630),
      AuditCheck.CARD_MISSING,
    ],
    [
      'a relative image',
      COMPLETE.replace(IMAGE, '/cover.png'),
      image(1200, 630),
      AuditCheck.IMAGE_RELATIVE,
    ],
    [
      'an SVG image',
      COMPLETE,
      {
        ...image(1200, 630),
        mimeType: 'image/svg+xml',
      } as ImageProbeType,
      AuditCheck.IMAGE_FORMAT,
    ],
    [
      'a wrong declared size',
      `${COMPLETE}<meta property="og:image:width" content="10">`,
      image(1200, 630),
      AuditCheck.IMAGE_SIZE_MISMATCH,
    ],
    [
      'og:url on another domain',
      `${COMPLETE}<meta property="og:url" content="https://other.test/">`,
      image(1200, 630),
      AuditCheck.URL_MISMATCH,
    ],
    [
      'a title of 71 characters',
      COMPLETE.replace('content="Title"', `content="${'a'.repeat(71)}"`),
      image(1200, 630),
      AuditCheck.TITLE_LONG,
    ],
  ])('reports %s', (_, html, probe, check) => {
    expect(checksOf(html, probe)).toEqual([
      check,
    ]);
  });

  it('accepts og:url with or without www', () => {
    expect(checksOf(`${COMPLETE}<meta property="og:url" content="https://www.example.com/">`, image(1200, 630))).toEqual([]);
  });

  it('never lists apps that do not read the tag or the image', () => {
    const twitterOnly = `${TEXTS}<meta name="twitter:image" content="${IMAGE}">`;
    const heavy = audit(twitterOnly, image(1200, 630, 700 * 1024));

    expect(heavy.map(({
      check,
    }) => check)).toContain(AuditCheck.IMAGE_MISSING);
    expect(heavy.map(({
      check,
    }) => check)).not.toContain(AuditCheck.IMAGE_HEAVY);
    expect(heavy.find(({
      check,
    }) => check === AuditCheck.IMAGE_MISSING)?.platforms.map(({
      id,
    }) => id)).toContain(PlatformId.WHATSAPP);
  });

  it('accepts a small image when no app shows a smaller card because of it', () => {
    const summary = `${TEXTS}<meta name="twitter:card" content="summary"><meta name="twitter:image" content="${IMAGE}">`;

    expect(checksOf(summary, image(400, 300))).not.toContain(AuditCheck.IMAGE_SMALL);
  });

  it('reports tags whose value differs for crawlers', () => {
    const crawl = {
      isIdentified: true,
      metadata: parseMetadata(TITLE.replace('Title', 'Generic'), PAGE),
      status: CrawlStatus.OK,
    } as const;

    expect(auditCrawl(parseMetadata(TITLE, PAGE), crawl)).toMatchObject([
      {
        check: AuditCheck.CRAWLER_DIFFERENT,
        value: 'og:title',
      },
    ]);
  });

  it('reports tags crawlers do not receive', () => {
    const crawl = {
      isIdentified: true,
      metadata: parseMetadata('<title>Page</title>', PAGE),
      status: CrawlStatus.OK,
    } as const;

    expect(auditCrawl(parseMetadata(TITLE, PAGE), crawl)[0]?.value).toBe('og:title');
    expect(auditCrawl(parseMetadata('<title>Page</title>', PAGE), crawl)).toEqual([]);
    expect(auditCrawl(parseMetadata(TITLE, PAGE), null)).toEqual([]);
  });
});

describe('addresses', () => {
  it.each([
    [
      'example.com',
      'https://example.com/',
    ],
    [
      ' http://example.com/a ',
      'http://example.com/a',
    ],
    [
      'localhost:3000/a',
      'http://localhost:3000/a',
    ],
    [
      'javascript:alert(1)',
      null,
    ],
    [
      'file:///etc/passwd',
      null,
    ],
    [
      'not a site',
      null,
    ],
    [
      '',
      null,
    ],
  ])('reads %s', (input, expected) => {
    expect(parseAddress(input)?.href ?? null).toBe(expected);
  });

  it('asks access to the whole site, or to one IP address', () => {
    expect(getSiteOrigins('https://www.example.com/a')).toEqual([
      '*://*.example.com/*',
    ]);
    expect(getSiteOrigins('http://127.0.0.1:3000/')).toEqual([
      '*://127.0.0.1/*',
    ]);
  });
});

describe('selection', () => {
  it('combines choices but never removes the last one', () => {
    expect(toggleKeepingOne([
      'phone',
    ], 'desktop')).toEqual([
      'phone',
      'desktop',
    ]);
    expect(toggleKeepingOne([
      'phone',
      'desktop',
    ], 'phone')).toEqual([
      'desktop',
    ]);
    expect(toggleKeepingOne([
      'desktop',
    ], 'desktop')).toEqual([
      'desktop',
    ]);
  });
});
