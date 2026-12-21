import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { resolve } from 'node:path';

const FIXTURES = resolve(import.meta.dirname, '../fixtures');
const CRAWLER = /facebookexternalhit/;

const COMPLETE_TAGS = `
  <meta name="description" content="A plain description for search results.">
  <meta name="theme-color" content="#2f6f73">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Ridgeline">
  <meta property="og:title" content="Field notes from the ridge">
  <meta property="og:description" content="Three days above the tree line: the route, the gear that held up, and what we would leave at home next time.">
  <meta property="og:image" content="/cover.png">
  <meta property="og:image:alt" content="A sunrise over mountains">
  <meta name="twitter:card" content="summary_large_image">`;

const PAGES: Record<string, (isCrawler: boolean) => string> = {
  '/bare': () => '<title>Bare page</title>',
  '/complete': (isCrawler) => `<title>${isCrawler ? 'Served to crawlers' : 'Served to people'}</title>${COMPLETE_TAGS}`,
  '/video': () => `<title>Video</title>${COMPLETE_TAGS}
    <meta property="og:video" content="/film.mp4">
    <link rel="alternate" type="application/json+oembed" href="/oembed.json">`.replace('summary_large_image', 'player'),
  '/scripted': () => `<title>Scripted page</title><script>
    const tag = document.createElement('meta');
    tag.setAttribute('property', 'og:title');
    tag.content = 'Added by JavaScript';
    document.head.append(tag);
  </script>`,
};

export const startSite = async () => {
  const server = createServer((request, response) => {
    const {
      pathname,
    } = new URL(request.url ?? '/', 'http://localhost');
    const isCrawler = CRAWLER.test(request.headers['user-agent'] ?? '');
    const page = PAGES[pathname];

    if (pathname.endsWith('.png')) {
      void readFile(resolve(FIXTURES, pathname.slice(1))).then((image) => {
        response.writeHead(200, {
          'content-type': 'image/png',
        }).end(image);
      }, () => response.writeHead(404).end());
    } else if (pathname === '/oembed.json') {
      response.writeHead(200, {
        'content-type': 'application/json',
      })
        .end(JSON.stringify({
          author_name: 'The author',
          provider_name: 'The provider',
        }));
    } else if (pathname === '/blocked' && isCrawler) {
      response.writeHead(403).end();
    } else if (page ?? pathname === '/blocked') {
      const head = page?.(isCrawler) ?? COMPLETE_TAGS;

      response.writeHead(200, {
        'content-type': 'text/html',
      }).end(`<!doctype html><html><head>${head}</head><body>Page</body></html>`);
    } else {
      response.writeHead(404).end();
    }
  });

  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));

  return {
    close: () => {
      server.close();
      server.closeAllConnections();
    },
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
  };
};
