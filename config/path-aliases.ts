import { resolve } from 'node:path';

const fromSource = (path: string) => resolve(import.meta.dirname, '../src', path);

export const PATH_ALIASES = {
  $components: fromSource('components/common'),
  $constants: fromSource('shared/constants'),
  $features: fromSource('features'),
  $hooks: fromSource('shared/hooks'),
  $i18n: fromSource('shared/i18n'),
  $layout: fromSource('layout'),
  $styles: fromSource('styles'),
  $utils: fromSource('shared/utils'),
};
