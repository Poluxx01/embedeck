const ELLIPSIS = '...';

export const trimToBytes = (text: string, maxBytes: number) => {
  const encoder = new TextEncoder();

  if (encoder.encode(text).length <= maxBytes) {
    return text;
  }

  const {
    read,
  } = encoder.encodeInto(text, new Uint8Array(maxBytes - ELLIPSIS.length));

  return text.slice(0, read) + ELLIPSIS;
};
