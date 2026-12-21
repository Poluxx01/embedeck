import { KILOBYTE, MEGABYTE } from '$constants/size.constants';

export const formatBytes = (bytes: number) => {
  const isLarge = bytes >= MEGABYTE;

  return new Intl.NumberFormat(document.documentElement.lang || undefined, {
    maximumFractionDigits: isLarge ? 1 : 0,
    style: 'unit',
    unit: isLarge ? 'megabyte' : 'kilobyte',
  }).format(bytes / (isLarge ? MEGABYTE : KILOBYTE));
};
