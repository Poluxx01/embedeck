import App from '$layout/App';
import { mount } from '$layout/mount';
import { readWorkspaceTarget } from '$layout/workspace-url.utils';

const {
  address,
  tabId,
} = readWorkspaceTarget(location.search);

void mount(() => <App canExpand={false} initialAddress={address} tabId={tabId} />);
