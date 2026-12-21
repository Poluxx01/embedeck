import { storage } from 'wxt/utils/storage';

import type { MetadataOverridesType } from '$features/metadata/metadata.types';

export type DraftType = {
  overrides: MetadataOverridesType;
  url: string;
};

export const draftItem = storage.defineItem<DraftType>('session:draft', {
  fallback: {
    overrides: {},
    url: '',
  },
});
