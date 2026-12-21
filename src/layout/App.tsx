import { Tooltip } from '@base-ui/react/tooltip';
import { LockIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Toaster } from 'sonner';

import { i18n } from '$i18n/i18n';
import StateMessage from '$components/StateMessage';
import AccessActions from '$features/inspection/components/AccessActions';
import {
  InspectionStatus,
  type InspectionTargetType,
  TargetKind,
} from '$features/inspection/inspection.types';
import { useInspection } from '$features/inspection/useInspection';
import { logError } from '$utils/error.utils';

import Header from './Header';
import LoadingState from './LoadingState';
import { useWorkspaceState } from './useWorkspaceState';
import Workspace from './Workspace';
import { openWorkspace } from './workspace-url.utils';

type AppPropsType = {
  canExpand: boolean;
  initialAddress: string | null;
  tabId: number | null;
};

const expand = async (target: InspectionTargetType) => {
  try {
    await openWorkspace(target);
  } catch (e: unknown) {
    logError('The full view could not be opened', e);
  }
};

const App = ({
  canExpand,
  initialAddress,
  tabId,
}: AppPropsType) => {
  const [
    address,
    setAddress,
  ] = useState(initialAddress);

  const target = useMemo<InspectionTargetType | null>(() => {
    if (address) {
      return {
        kind: TargetKind.ADDRESS,
        url: address,
      };
    }

    return tabId === null
      ? null
      : {
          kind: TargetKind.TAB,
          tabId,
        };
  }, [
    address,
    tabId,
  ]);

  const {
    inspection,
    isRefreshing,
    refresh,
    revision,
  } = useInspection(target);

  const state = useWorkspaceState();
  const isReady = inspection.status === InspectionStatus.READY && state !== null;
  const isUnreadable = inspection.status === InspectionStatus.UNREADABLE;
  const hasNoTarget = target === null && !canExpand;

  return (
    <Tooltip.Provider delay={0}>
      <div className="flex h-dvh flex-col">
        <Header
          isRefreshing={isRefreshing}
          onAddress={setAddress}
          onExpand={canExpand && target ? () => void expand(target) : null}
          onLeaveAddress={address && tabId !== null
            ? () => {
                setAddress(null);
              }
            : null}
          onRefresh={refresh}
          url={inspection.status === InspectionStatus.READY ? inspection.url : (address ?? '')}
        />
        {isReady && <Workspace inspection={inspection} revision={revision} state={state} />}
        {!isReady && !isUnreadable && !hasNoTarget && <div className="px-4"><LoadingState /></div>}
        {(isUnreadable || hasNoTarget) && (
          <StateMessage description={i18n.t('access.help')} Icon={LockIcon} title={i18n.t('access.title')}>
            {isUnreadable && inspection.canExtendAccess && <AccessActions url={null} />}
          </StateMessage>
        )}
      </div>
      <Toaster containerAriaLabel={i18n.t('notifications')} position="bottom-center" theme="system" />
    </Tooltip.Provider>
  );
};

export default App;
