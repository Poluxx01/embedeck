import {
  useEffect,
  useRef,
  useState,
} from 'react';

import type { ImageProbesType } from '$features/platforms/link-preview.utils';
import { isAbortError, logError } from '$utils/error.utils';

import {
  probeImage,
  ProbeStatus,
  releaseImage,
} from './image-probe.utils';

const NO_PROBES: ImageProbesType = {};

export const useImageProbes = (urls: string[], revision: number) => {
  const [
    state,
    setState,
  ] = useState({
    probes: NO_PROBES,
    urls,
  });
  const sources = useRef(new Map<string, string>());

  useEffect(() => {
    const controller = new AbortController();

    const load = async (url: string) => {
      try {
        const probe = await probeImage(url, controller.signal);
        const source = probe.status === ProbeStatus.READY ? probe.src : null;

        if (controller.signal.aborted) {
          releaseImage(source);

          return;
        }

        releaseImage(sources.current.get(url) ?? null);
        sources.current.delete(url);

        if (source) {
          sources.current.set(url, source);
        }

        setState((current) => ({
          probes: {
            ...(current.urls === urls ? current.probes : NO_PROBES),
            [url]: probe,
          },
          urls,
        }));
      } catch (e: unknown) {
        if (!isAbortError(e)) {
          logError('The image could not be measured', e);
        }
      }
    };

    urls.forEach((url) => void load(url));

    return () => {
      controller.abort();
    };
  }, [
    revision,
    urls,
  ]);

  useEffect(() => {
    const loaded = sources.current;

    return () => {
      loaded.forEach(releaseImage);
      loaded.clear();
    };
  }, [
    urls,
  ]);

  return state.urls === urls ? state.probes : NO_PROBES;
};
