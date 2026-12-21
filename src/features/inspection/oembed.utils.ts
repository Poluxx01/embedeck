import { KILOBYTE } from '$constants/size.constants';
import type { OembedType, PageMetadataType } from '$features/metadata/metadata.types';
import { isAbortError, logError } from '$utils/error.utils';
import { readUpTo } from '$utils/stream.utils';

const MAX_OEMBED_BYTES = 100 * KILOBYTE;

const readText = (source: object, field: string) => {
  const value: unknown = Reflect.get(source, field);

  return typeof value === 'string' && value.trim() ? value.trim() : null;
};

export const parseOembed = (json: string): OembedType | null => {
  const document: unknown = JSON.parse(json);

  return typeof document === 'object' && document !== null
    ? {
        author: readText(document, 'author_name'),
        provider: readText(document, 'provider_name'),
      }
    : null;
};

const fetchOembed = async (url: string, signal: AbortSignal) => {
  try {
    const response = await fetch(url, {
      credentials: 'omit',
      signal,
    });

    if (!response.ok || !response.body) {
      return null;
    }

    const {
      chunks,
    } = await readUpTo(response.body, MAX_OEMBED_BYTES);

    return parseOembed(await new Blob(chunks).text());
  } catch (e: unknown) {
    if (isAbortError(e)) {
      throw e;
    }

    logError('The oEmbed document could not be read', e);

    return null;
  }
};

export const completeWithOembed = async (
  metadata: PageMetadataType,
  signal: AbortSignal,
): Promise<PageMetadataType> => metadata.oembedUrl
  ? {
      ...metadata,
      oembed: await fetchOembed(metadata.oembedUrl, signal),
    }
  : metadata;
