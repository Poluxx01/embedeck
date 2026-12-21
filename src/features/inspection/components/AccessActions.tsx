import { GlobeIcon, GlobeLockIcon } from 'lucide-react';

import { i18n } from '$i18n/i18n';
import Button, { ButtonVariant } from '$components/Button';
import { ALL_SITES_ORIGINS } from '$constants/access.constants';
import { logError } from '$utils/error.utils';

import { getSiteOrigins, requestAccess } from '../site-access.utils';

type AccessActionsPropsType = {
  url: string | null;
};

const askForAccess = async (origins: string[]) => {
  try {
    await requestAccess(origins);
  } catch (e: unknown) {
    logError('Site access could not be requested', e);
  }
};

const AccessActions = ({
  url,
}: AccessActionsPropsType) => (
  <>
    {url && (
      <Button
        Icon={GlobeLockIcon}
        label={i18n.t('access.allowSite')}
        onClick={() => void askForAccess(getSiteOrigins(url))}
        variant={ButtonVariant.PRIMARY}
      />
    )}
    <Button
      Icon={GlobeIcon}
      label={i18n.t('access.allowAll')}
      onClick={() => void askForAccess(ALL_SITES_ORIGINS)}
      variant={url ? ButtonVariant.OUTLINE : ButtonVariant.PRIMARY}
    />
  </>
);

export default AccessActions;
