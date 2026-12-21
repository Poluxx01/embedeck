import { Maximize2Icon, RefreshCwIcon } from 'lucide-react';

import { i18n } from '$i18n/i18n';
import IconButton from '$components/IconButton';
import AddressBar from '$features/inspection/components/AddressBar';

import logo from '../assets/icon.svg';
import LanguageMenu from './LanguageMenu';

type HeaderPropsType = {
  isRefreshing: boolean;
  onAddress: (url: string) => void;
  onExpand: (() => void) | null;
  onLeaveAddress: (() => void) | null;
  onRefresh: () => void;
  url: string;
};

const Header = ({
  isRefreshing,
  onAddress,
  onExpand,
  onLeaveAddress,
  onRefresh,
  url,
}: HeaderPropsType) => (
  <header className="flex items-center gap-1.5 border-b border-border bg-card px-3 py-2">
    <img alt={i18n.t('extName')} className="me-1 size-7" src={logo} />
    <AddressBar onLeave={onLeaveAddress} onSubmit={onAddress} url={url} />
    <IconButton Icon={RefreshCwIcon} isPending={isRefreshing} label={i18n.t('header.refresh')} onClick={onRefresh} />
    {onExpand && (
      <IconButton Icon={Maximize2Icon} isPending={false} label={i18n.t('header.expand')} onClick={onExpand} />
    )}
    <LanguageMenu />
  </header>
);

export default Header;
