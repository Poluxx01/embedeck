export const readUpTo = async (body: ReadableStream<Uint8Array>, maxBytes: number) => {
  const reader = body.getReader();
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let size = 0;
  let isComplete = false;

  while (!isComplete && size <= maxBytes) {
    const {
      done,
      value,
    } = await reader.read();

    isComplete = done;

    if (value) {
      chunks.push(new Uint8Array(value));
      size += value.byteLength;
    }
  }

  await reader.cancel();

  return {
    chunks,
    isComplete,
    size,
  };
};
