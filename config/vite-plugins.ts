import tailwindcss from '@tailwindcss/vite';
import icons from 'unplugin-icons/vite';

export const MINIMUM_VERSIONS = {
  chrome: 126,
  firefox: 142,
};

export const CSS_TARGET = Object.entries(MINIMUM_VERSIONS).map(([
  browser,
  version,
]) => `${browser}${version}`);

export const createVitePlugins = () => [
  tailwindcss(),
  icons({
    compiler: 'jsx',
    jsx: 'react',
  }),
];
