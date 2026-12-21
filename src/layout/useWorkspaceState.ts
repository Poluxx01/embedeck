import { useState } from 'react';

import { draftItem } from '$features/editor/draft.constants';
import { preferencesItem } from '$features/preferences/preferences.constants';
import { useStorageItem } from '$hooks/useStorageItem';

import { WorkspaceView } from './workspace-view.constants';

export const useWorkspaceState = () => {
  const [
    preferences,
    setPreferences,
  ] = useStorageItem(preferencesItem);
  const [
    draft,
    setDraft,
  ] = useStorageItem(draftItem);
  const [
    view,
    setView,
  ] = useState(WorkspaceView.PREVIEWS);

  return preferences && draft
    ? {
        draft,
        preferences,
        setDraft,
        setPreferences,
        setView,
        view,
      }
    : null;
};

export type WorkspaceStateType = NonNullable<ReturnType<typeof useWorkspaceState>>;
