import type { SafeAreaEdge } from '../../../types/layout.js';

interface ResolveSafeAreaEdgesInput {
  inheritedEdges: readonly SafeAreaEdge[];
  safeArea: boolean | readonly SafeAreaEdge[] | undefined;
}

const allEdges: readonly SafeAreaEdge[] = ['top', 'right', 'bottom', 'left'];

/*** Resolves requested, newly applied, and descendant-consumed safe-area edges. */
export function resolveSafeAreaEdges({ inheritedEdges, safeArea }: ResolveSafeAreaEdgesInput) {
  const requestedEdges = resolveRequestedEdges(safeArea);
  return {
    appliedEdges: requestedEdges.filter((edge) => !inheritedEdges.includes(edge)),
    consumedEdges:
      requestedEdges.length === 0
        ? inheritedEdges
        : [...new Set([...inheritedEdges, ...requestedEdges])],
  };
}

/*** Normalizes the public safe-area selection into a complete edge list. */
function resolveRequestedEdges(
  safeArea: boolean | readonly SafeAreaEdge[] | undefined,
): readonly SafeAreaEdge[] {
  if (safeArea === true) return allEdges;
  return Array.isArray(safeArea) ? safeArea.filter(isSafeAreaEdge) : [];
}

/*** Narrows dynamic edge selections to the public safe-area edge vocabulary. */
function isSafeAreaEdge(edge: unknown): edge is SafeAreaEdge {
  return edge === 'top' || edge === 'right' || edge === 'bottom' || edge === 'left';
}
