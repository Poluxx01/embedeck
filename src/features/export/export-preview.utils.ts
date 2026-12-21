import { domToBlob } from 'modern-screenshot';

import { getSiteOrigins, requestAccess } from '$features/inspection/site-access.utils';
import { parseHttpUrl } from '$utils/url.utils';

const EXPORT_SCALE = 2;

export class ImageAccessDeniedError extends Error {
  override name = 'ImageAccessDeniedError';
}

const listRemoteOrigins = (element: HTMLElement) => [
  ...new Set([
    ...element.querySelectorAll('img'),
  ].flatMap(({
    src,
  }) => parseHttpUrl(src) ? getSiteOrigins(src) : [])),
];

export const renderPreview = async (element: HTMLElement) => {
  const origins = listRemoteOrigins(element);

  if (origins.length > 0 && !await requestAccess(origins)) {
    throw new ImageAccessDeniedError();
  }

  // ! Without these, the library measures the box after `zoom` and lays the preview out again at that width.
  const size = {
    height: element.offsetHeight,
    width: element.offsetWidth,
  };

  return domToBlob(element, {
    ...size,
    scale: EXPORT_SCALE,
    type: 'image/png',
  });
};

export const downloadBlob = (blob: Blob, fileName: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};

export const copyImage = (image: Promise<Blob>) =>
  navigator.clipboard.write([
    new ClipboardItem({
      'image/png': image,
    }),
  ]);
