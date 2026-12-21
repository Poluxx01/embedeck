import { useCallback, useState } from 'react';

export const useElementWidth = () => {
  const [
    width,
    setWidth,
  ] = useState<number | null>(null);

  const ref = useCallback((element: HTMLElement | null) => {
    if (!element) {
      return;
    }

    const observer = new ResizeObserver(([
      entry,
    ]) => {
      setWidth(entry?.contentRect.width ?? null);
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return [
    ref,
    width,
  ] as const;
};
