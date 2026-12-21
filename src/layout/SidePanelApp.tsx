import { useActiveTabId } from '$features/inspection/useActiveTabId';

import App from './App';

const SidePanelApp = () => {
  const tabId = useActiveTabId();

  return <App canExpand={true} initialAddress={null} tabId={tabId} />;
};

export default SidePanelApp;
