import type { ViewStyle } from 'react-native';

import type { SafeAreaEdge } from '../../../types/layout.js';

type SafeAreaInsets = Readonly<Record<SafeAreaEdge, number>>;

interface ResolveSafeAreaInsetsInput {
  inheritedEdges: readonly SafeAreaEdge[];
  insets: SafeAreaInsets;
  safeArea: boolean | readonly SafeAreaEdge[] | undefined;
  style: ViewStyle;
}

interface ResolvedSafeAreaInsets {
  consumedEdges: readonly SafeAreaEdge[];
  style: ViewStyle | undefined;
}

const allEdges: readonly SafeAreaEdge[] = ['top', 'right', 'bottom', 'left'];

/*** Adds unconsumed system insets to the effective padding for selected View edges. */
export function resolveSafeAreaInsets({
  inheritedEdges,
  insets,
  safeArea,
  style,
}: ResolveSafeAreaInsetsInput): ResolvedSafeAreaInsets {
  const requestedEdges = resolveRequestedEdges(safeArea);
  const appliedEdges = requestedEdges.filter((edge) => !inheritedEdges.includes(edge));

  return {
    consumedEdges:
      requestedEdges.length === 0
        ? inheritedEdges
        : [...new Set([...inheritedEdges, ...requestedEdges])],
    style: resolveInsetPadding(style, insets, appliedEdges),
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

/*** Resolves only newly consumed inset edges so nested Views do not double-pad. */
function resolveInsetPadding(
  style: ViewStyle,
  insets: SafeAreaInsets,
  edges: readonly SafeAreaEdge[],
): ViewStyle | undefined {
  const resolved = {
    ...resolveEdgePadding(style, 'top', insets.top, edges),
    ...resolveEdgePadding(style, 'right', insets.right, edges),
    ...resolveEdgePadding(style, 'bottom', insets.bottom, edges),
    ...resolveEdgePadding(style, 'left', insets.left, edges),
  };
  return Object.keys(resolved).length === 0 ? undefined : resolved;
}

/*** Adds an inset to the most specific numeric padding value for one edge. */
function resolveEdgePadding(
  style: ViewStyle,
  edge: SafeAreaEdge,
  inset: number,
  edges: readonly SafeAreaEdge[],
): ViewStyle {
  if (!edges.includes(edge) || inset === 0) return {};
  return resolveEdgeStyle(edge, resolvePadding(style, edge) + inset);
}

/*** Assigns padding only to the edge changed by safe-area resolution. */
function resolveEdgeStyle(edge: SafeAreaEdge, padding: number): ViewStyle {
  switch (edge) {
    case 'top':
      return { paddingTop: padding };
    case 'right':
      return { paddingRight: padding };
    case 'bottom':
      return { paddingBottom: padding };
    case 'left':
      return { paddingLeft: padding };
  }
}

/*** Reads the numeric padding value React Native applies to one edge. */
function resolvePadding(style: ViewStyle, edge: SafeAreaEdge): number {
  const directionalPadding = resolveDirectionalPadding(style, edge);
  const axisPadding =
    edge === 'top' || edge === 'bottom' ? style.paddingVertical : style.paddingHorizontal;
  const value = directionalPadding ?? axisPadding ?? style.padding;
  return typeof value === 'number' ? value : 0;
}

/*** Selects the edge-specific padding without indexing styles dynamically. */
function resolveDirectionalPadding(style: ViewStyle, edge: SafeAreaEdge) {
  switch (edge) {
    case 'top':
      return style.paddingTop;
    case 'right':
      return style.paddingRight;
    case 'bottom':
      return style.paddingBottom;
    case 'left':
      return style.paddingLeft;
  }
}
