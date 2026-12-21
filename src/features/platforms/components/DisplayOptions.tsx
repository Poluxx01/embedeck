import { i18n } from '$i18n/i18n';
import ToggleGroup from '$components/ToggleGroup';
import type { PreferencesType } from '$features/preferences/preferences.constants';
import { toggleKeepingOne } from '$features/preferences/selection.utils';

import { COLOR_SCHEMES, DEVICES } from '../platforms.constants';
import { DEVICE_ICONS, SCHEME_ICONS } from './display-options.constants';

type DisplayOptionsPropsType = {
  onChange: (preferences: PreferencesType) => void;
  preferences: PreferencesType;
};

const DisplayOptions = ({
  onChange,
  preferences,
}: DisplayOptionsPropsType) => (
  <div className="flex gap-2">
    <ToggleGroup
      hasVisibleLabels={false}
      label={i18n.t('filter.devices')}
      onToggle={(device) => {
        onChange({
          ...preferences,
          devices: toggleKeepingOne(preferences.devices, device),
        });
      }}
      options={DEVICES.map((device) => ({
        Icon: DEVICE_ICONS[device],
        label: i18n.t(`device.${device}`),
        value: device,
      }))}
      selected={preferences.devices}
    />
    <ToggleGroup
      hasVisibleLabels={false}
      label={i18n.t('filter.schemes')}
      onToggle={(scheme) => {
        onChange({
          ...preferences,
          schemes: toggleKeepingOne(preferences.schemes, scheme),
        });
      }}
      options={COLOR_SCHEMES.map((scheme) => ({
        Icon: SCHEME_ICONS[scheme],
        label: i18n.t(`scheme.${scheme}`),
        value: scheme,
      }))}
      selected={preferences.schemes}
    />
  </div>
);

export default DisplayOptions;
