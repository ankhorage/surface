import type { ViewProps } from '../../../types/layout.js';

/*** Preserves AppBar top inset defaults through View's nesting-safe safe-area boundary. */
export function resolveAppBarSafeArea(
  safeArea: ViewProps['safeArea'],
  safeAreaTop: boolean,
): ViewProps['safeArea'] {
  if (!safeAreaTop || safeArea === true) return safeArea;
  if (safeArea === false || safeArea === undefined) return ['top'];
  return safeArea.includes('top') ? safeArea : ['top', ...safeArea];
}
