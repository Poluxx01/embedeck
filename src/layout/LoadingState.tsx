import { i18n } from '$i18n/i18n';

const LoadingState = () => (
  <div aria-busy={true} aria-label={i18n.t('loading')} className="animate-pulse space-y-3 py-4" role="status">
    <div className="h-5 w-32 rounded-inset bg-secondary" />
    <div className="h-72 max-w-lg rounded-surface bg-secondary" />
    <div className="h-5 w-24 rounded-inset bg-secondary" />
    <div className="h-40 max-w-lg rounded-surface bg-secondary" />
  </div>
);

export default LoadingState;
