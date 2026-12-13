import type { SafeAreaEdge, ViewProps } from '../../../types/layout.js';

/*** Preserves AppBar top inset defaults through View's nesting-safe safe-area boundary. */
export function resolveAppBarSafeArea(
  safeArea: ViewProps['safeArea'],
  safeAreaTop: boolean,
): readonly SafeAreaEdge[] {
  const requestedEdges = safeArea ?? [];
  return safeAreaTop && !requestedEdges.includes('top')
    ? ['top', ...requestedEdges]
    : requestedEdges;
}
