export const describeError = (error: unknown) => error instanceof Error ? error.message : String(error);

export const logError = (context: string, error: unknown) => {
  console.error(`[embedeck] ${context}: ${describeError(error)}`);
};

export const isAbortError = (error: unknown) => error instanceof DOMException && error.name === 'AbortError';
