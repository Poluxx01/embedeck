import {
  describe,
  expect,
  it,
} from 'vitest';

import { buildTagsHtml } from '$features/editor/tags-html.utils';
import { decodeHtml } from '$features/inspection/crawl-page.utils';
import { MetaKey } from '$features/metadata/metadata.constants';
import {
  applyOverrides,
  listImageUrls,
  parseMetadata,
  readImageUrl,
  readTag,
} from '$features/metadata/metadata.utils';

const PAGE = 'https://www.example.com/blog/post';

describe('parseMetadata', () => {
  it('reads property and name tags in any case, and skips empty ones', () => {
    const metadata = parseMetadata(`
      <meta property="og:title" content="  ">
      <meta property="OG:Title" content="Real &amp; ready">
      <meta name="twitter:card" content="summary">`, PAGE);

    expect(readTag(metadata, MetaKey.OG_TITLE)).toBe('Real & ready');
    expect(readTag(metadata, MetaKey.TWITTER_CARD)).toBe('summary');
  });

  it('uses the page title, never a meta tag named title nor an SVG title', () => {
    const metadata = parseMetadata('<title>Page\n title</title><meta name="title" content="Other"><svg><title>Icon</title></svg>', PAGE);

    expect(readTag(metadata, MetaKey.HTML_TITLE)).toBe('Page title');
  });

  it('resolves images and icons against the base address', () => {
    const metadata = parseMetadata('<base href="/assets/"><link rel="shortcut icon" href="icon.png"><meta property="og:image" content="cover.png">', PAGE);

    expect(readImageUrl(metadata, MetaKey.OG_IMAGE)).toBe('https://www.example.com/assets/cover.png');
    expect(metadata.favicon).toBe('https://www.example.com/assets/icon.png');
  });

  it('falls back to /favicon.ico and ignores images that are not web addresses', () => {
    const metadata = parseMetadata('<meta property="og:image" content="javascript:alert(1)">', PAGE);

    expect(metadata.favicon).toBe('https://www.example.com/favicon.ico');
    expect(listImageUrls(metadata)).toEqual([]);
  });
});

describe('parseMetadata on hostile or unusual pages', () => {
  it('reads both names of a tag that carries two', () => {
    const metadata = parseMetadata('<meta name="twitter:title" property="og:title" content="Both">', PAGE);

    expect(readTag(metadata, MetaKey.TWITTER_TITLE)).toBe('Both');
    expect(readTag(metadata, MetaKey.OG_TITLE)).toBe('Both');
  });

  it('ignores an SVG title when the page has none, and refuses script icons', () => {
    const metadata = parseMetadata('<link rel="icon" href="javascript:alert(1)"><body><svg><title>Menu icon</title></svg>', PAGE);

    expect(readTag(metadata, MetaKey.HTML_TITLE)).toBeNull();
    expect(metadata.favicon).toBe('https://www.example.com/favicon.ico');
  });

  it('cuts endless values and forgets the fragment', () => {
    const metadata = parseMetadata(`<meta property="og:title" content="${'a'.repeat(50_000)}">`, `${PAGE}#part`);

    expect(readTag(metadata, MetaKey.OG_TITLE)).toHaveLength(10_000);
    expect(metadata.url).toBe(PAGE);
  });
});

describe('applyOverrides', () => {
  const metadata = parseMetadata(`<title>Old</title>
    <meta property="og:title" content="Old">
    <meta property="og:image" content="https://a.test/old.png">
    <meta property="og:image:width" content="1200">
    <meta name="twitter:image" content="https://a.test/old-x.png">`, PAGE);

  it('replaces the title everywhere it is read', () => {
    const edited = applyOverrides(metadata, {
      title: 'New',
    });

    expect([
      MetaKey.HTML_TITLE,
      MetaKey.OG_TITLE,
      MetaKey.TWITTER_TITLE,
    ].map((key) => readTag(edited, key))).toEqual([
      'New',
      'New',
      'New',
    ]);
  });

  it('drops the size of a replaced image, and every image when the field is emptied', () => {
    expect(readTag(applyOverrides(metadata, {
      image: 'https://a.test/new.png',
    }), MetaKey.OG_IMAGE_WIDTH)).toBeNull();
    expect(listImageUrls(applyOverrides(metadata, {
      image: '',
    }))).toEqual([]);
  });

  it('keeps the page untouched for an undefined override', () => {
    expect(applyOverrides(metadata, {
      image: undefined,
      title: undefined,
    }).tags).toEqual(metadata.tags);
  });
});

describe('buildTagsHtml', () => {
  it('copies what the previews show, without changing the page title nor adding a card', () => {
    const html = buildTagsHtml(parseMetadata('<title>Page</title><meta property="og:title" content="Shared"><meta property="og:image:url" content="/a.png">', PAGE));

    expect(html).toContain('<title>Page</title>');
    expect(html).toContain('property="og:title" content="Shared"');
    expect(html).toContain('property="og:image" content="https://www.example.com/a.png"');
    expect(html).not.toContain('twitter:card');
  });

  it('escapes values so they cannot leave their attribute', () => {
    const metadata = applyOverrides(parseMetadata('', PAGE), {
      title: '"><script>alert(1)</script>',
    });

    expect(buildTagsHtml(metadata)).not.toContain('<script>');
    expect(readTag(parseMetadata(buildTagsHtml(metadata), PAGE), MetaKey.OG_TITLE)).toBe('"><script>alert(1)</script>');
  });
});

describe('decodeHtml', () => {
  const latin = Uint8Array.from([
    ...'<meta charset="iso-8859-1"><title>Caf\u00E9</title>',
  ].map((letter) => letter.charCodeAt(0)));

  it('follows the charset declared by the page, then by the server first', () => {
    expect(decodeHtml('text/html', latin)).toContain('Café');
    expect(decodeHtml('text/html; charset=utf-8', new TextEncoder().encode('Café'))).toBe('Café');
  });

  it('reads the page as UTF-8 when the charset does not exist', () => {
    expect(decodeHtml('text/html; charset=nope', new TextEncoder().encode('Café'))).toBe('Café');
  });
});
