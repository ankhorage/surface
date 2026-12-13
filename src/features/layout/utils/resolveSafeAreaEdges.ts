import type { SafeAreaEdge } from '../../../types/layout.js';

interface ResolveSafeAreaEdgesInput {
  inheritedEdges: readonly SafeAreaEdge[];
  safeArea: readonly SafeAreaEdge[];
}

/*** Resolves requested, newly applied, and descendant-consumed safe-area edges. */
export function resolveSafeAreaEdges({ inheritedEdges, safeArea }: ResolveSafeAreaEdgesInput) {
  return {
    appliedEdges: safeArea.filter((edge) => !inheritedEdges.includes(edge)),
    consumedEdges:
      safeArea.length === 0 ? inheritedEdges : [...new Set([...inheritedEdges, ...safeArea])],
  };
}
