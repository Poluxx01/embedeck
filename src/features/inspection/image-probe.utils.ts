import { MEGABYTE } from '$constants/size.constants';
import { isAbortError, logError } from '$utils/error.utils';
import { readUpTo } from '$utils/stream.utils';

const MAX_IMAGE_BYTES = 20 * MEGABYTE;

export enum ProbeStatus {
  FAILED = 'failed',
  READY = 'ready',
}

export type ImageProbeType =
  | {
    bytes: number | null;
    height: number;
    mimeType: string | null;
    src: string;
    status: ProbeStatus.READY;
    width: number;
  } |
  {
    status: ProbeStatus.FAILED;
  };

const NO_FILE = {
  blob: null,
  bytes: null,
  mimeType: null,
};

const downloadImage = async (url: string, signal: AbortSignal) => {
  try {
    const response = await fetch(url, {
      cache: 'no-cache',
      credentials: 'omit',
      signal,
    });

    if (!response.ok || !response.body) {
      return NO_FILE;
    }

    const mimeType = response.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase() ?? '';
    const {
      chunks,
      isComplete,
      size,
    } = await readUpTo(response.body, MAX_IMAGE_BYTES);

    return {
      blob: isComplete
        ? new Blob(chunks, {
            type: mimeType,
          })
        : null,
      bytes: size,
      mimeType,
    };
  } catch (e: unknown) {
    if (isAbortError(e)) {
      throw e;
    }

    // ! Expected without access to the image's site: the browser still displays it, only its weight is unknown.
    return NO_FILE;
  }
};

const measureImage = async (src: string) => {
  const image = new Image();

  image.src = src;
  await image.decode();

  return {
    height: image.naturalHeight,
    width: image.naturalWidth,
  };
};

export const probeImage = async (url: string, signal: AbortSignal): Promise<ImageProbeType> => {
  const {
    blob,
    bytes,
    mimeType,
  } = await downloadImage(url, signal);
  const src = blob ? URL.createObjectURL(blob) : url;

  try {
    const size = await measureImage(src);

    return {
      ...size,
      bytes,
      mimeType,
      src,
      status: ProbeStatus.READY,
    };
  } catch (e: unknown) {
    logError('The image could not be loaded', e);
    releaseImage(src);

    return {
      status: ProbeStatus.FAILED,
    };
  }
};

export const releaseImage = (src: string | null) => {
  if (src?.startsWith('blob:')) {
    URL.revokeObjectURL(src);
  }
};
