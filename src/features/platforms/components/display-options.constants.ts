import {
  MonitorIcon,
  MoonIcon,
  SmartphoneIcon,
  SunIcon,
  TabletIcon,
} from 'lucide-react';

import { ColorScheme, Device } from '../platforms.types';

export const DEVICE_ICONS = {
  [Device.DESKTOP]: MonitorIcon,
  [Device.PHONE]: SmartphoneIcon,
  [Device.TABLET]: TabletIcon,
};

export const SCHEME_ICONS = {
  [ColorScheme.DARK]: MoonIcon,
  [ColorScheme.LIGHT]: SunIcon,
};
