import { useEffect, useState } from 'react';

export const useDebouncedValue = <Value>(value: Value, delay: number) => {
  const [
    debounced,
    setDebounced,
  ] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [
    delay,
    value,
  ]);

  return debounced;
};
