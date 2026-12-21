import { storage } from 'wxt/utils/storage';

import {
  ColorScheme,
  Device,
  type PlatformId,
} from '$features/platforms/platforms.types';

export type PreferencesType = {
  devices: Device[];
  platforms: PlatformId[];
  schemes: ColorScheme[];
};

export const preferencesItem = storage.defineItem<PreferencesType>('local:preferences', {
  fallback: {
    devices: [
      Device.PHONE,
      Device.DESKTOP,
    ],
    platforms: [],
    schemes: [
      ColorScheme.LIGHT,
    ],
  },
});
