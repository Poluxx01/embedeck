import type { PageMetadataType } from '$features/metadata/metadata.types';
import type { PreferencesType } from '$features/preferences/preferences.constants';
import { useElementWidth } from '$hooks/useElementWidth';

import { buildLinkPreview, type ImageProbesType } from '../link-preview.utils';
import {
  COLOR_SCHEMES,
  DEVICES,
  PLATFORMS,
} from '../platforms.constants';
import PlatformName from './PlatformName';
import PreviewStage from './PreviewStage';

type PreviewListPropsType = {
  metadata: PageMetadataType;
  preferences: PreferencesType;
  probes: ImageProbesType;
};

const PreviewList = ({
  metadata,
  preferences,
  probes,
}: PreviewListPropsType) => {
  const [
    widthRef,
    availableWidth,
  ] = useElementWidth();
  const isShown = ({
    id,
  }: {
    id: typeof preferences.platforms[number];
  }) =>
    preferences.platforms.length === 0 || preferences.platforms.includes(id);

  const variants = DEVICES.filter((device) => preferences.devices.includes(device)).flatMap((device) =>
    COLOR_SCHEMES.filter((scheme) => preferences.schemes.includes(scheme)).map((scheme) => ({
      device,
      scheme,
    })));

  return (
    <div className="space-y-8" ref={widthRef}>
      {availableWidth !== null && PLATFORMS.filter(isShown).map((platform) => {
        const preview = buildLinkPreview(platform, metadata, probes);

        return (
          <section aria-labelledby={`platform-${platform.id}`} key={platform.id}>
            <h2 className="mb-2 text-base font-semibold" id={`platform-${platform.id}`}>
              <PlatformName className="gap-2" platform={platform} />
            </h2>
            <div className="flex flex-wrap items-start gap-x-5 gap-y-4">
              {variants.map(({
                device,
                scheme,
              }) => (
                <PreviewStage
                  availableWidth={availableWidth}
                  device={device}
                  key={`${device}-${scheme}`}
                  platform={platform}
                  preview={preview}
                  scheme={scheme}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default PreviewList;
