import { browser } from 'wxt/browser';

import { parseMetadata } from '$features/metadata/metadata.utils';

const MAX_TAGS = 500;
const MAX_TAG_LENGTH = 100_000;

// ! Serialized and run inside the page: it cannot use anything declared outside its body.
const collectPageTags = (maxTags: number, maxTagLength: number) => ({
  html: [
    ...document.querySelectorAll('base[href], head > title, link[rel*="icon" i], link[type="application/json+oembed" i], meta[content]'),
  ]
    .slice(0, maxTags)
    .map((element) => element.outerHTML)
    .filter((tag) => tag.length <= maxTagLength)
    .join('\n'),
  url: location.href,
});

export const readTabMetadata = async (tabId: number) => {
  const [
    injection,
  ] = await browser.scripting.executeScript({
    args: [
      MAX_TAGS,
      MAX_TAG_LENGTH,
    ],
    func: collectPageTags,
    target: {
      tabId,
    },
  });

  if (!injection?.result) {
    throw new Error('The page returned no result');
  }

  return parseMetadata(injection.result.html, injection.result.url);
};
