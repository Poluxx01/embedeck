import { parseMetadata } from './metadata.utils';

export const SAMPLE_IMAGE_URL = new URL('/cover.png', location.origin).href;

export const SAMPLE_METADATA = parseMetadata(`
  <title>Field notes from the ridge | Ridgeline</title>
  <meta name="description" content="A three-day hike above the tree line, with the route and a packing list.">
  <meta name="theme-color" content="#2f6f73">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Ridgeline">
  <meta property="og:title" content="Field notes from the ridge">
  <meta property="og:description" content="Three days above the tree line: the route, the gear that held up, and what we would leave at home next time.">
  <meta property="og:image" content="${SAMPLE_IMAGE_URL}">
  <meta name="twitter:card" content="summary_large_image">
`, 'https://ridgeline.example/notes/ridge');

export const BARE_METADATA = parseMetadata('<title>Field notes</title>', 'https://ridgeline.example/notes');
