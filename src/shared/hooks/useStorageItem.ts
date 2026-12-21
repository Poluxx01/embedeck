import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { WxtStorageItem } from 'wxt/utils/storage';

import { logError } from '$utils/error.utils';

type StorageItemType<Value> = WxtStorageItem<Value, Record<string, unknown>>;

export const useStorageItem = <Value>(item: StorageItemType<Value>) => {
  const [
    value,
    setValue,
  ] = useState<Value | null>(null);
  // ! A read or an echo older than the last local write must not replace it, or fast typing would lose letters.
  const pendingWrites = useRef(0);

  useEffect(() => {
    let isMounted = true;

    const receive = (stored: Value) => {
      if (isMounted && pendingWrites.current === 0) {
        setValue(stored);
      }
    };

    const load = async () => {
      try {
        receive(await item.getValue());
      } catch (e: unknown) {
        logError('Stored value could not be read', e);
        receive(item.fallback);
      }
    };

    const unwatch = item.watch(receive);

    void load();

    return () => {
      isMounted = false;
      unwatch();
    };
  }, [
    item,
  ]);

  const saveValue = useCallback(async (next: Value) => {
    setValue(next);
    pendingWrites.current += 1;

    try {
      await item.setValue(next);
    } catch (e: unknown) {
      logError('Value could not be stored', e);
    } finally {
      pendingWrites.current -= 1;
    }
  }, [
    item,
  ]);

  return [
    value,
    saveValue,
  ] as const;
};
