import type { ViewStyle } from 'react-native';

import type { SafeAreaEdge } from '../../../types/layout.js';
import { resolveSafeAreaEdges } from './resolveSafeAreaEdges.js';

interface ResolveSafeAreaInsetsInput {
  inheritedEdges: readonly SafeAreaEdge[];
  safeArea: boolean | readonly SafeAreaEdge[] | undefined;
  style: ViewStyle;
}

/*** Adds browser safe-area environment variables to unconsumed View padding edges. */
export function resolveSafeAreaInsets({
  inheritedEdges,
  safeArea,
  style,
}: ResolveSafeAreaInsetsInput): {
  consumedEdges: readonly SafeAreaEdge[];
  style: ViewStyle | undefined;
} {
  const { appliedEdges, consumedEdges } = resolveSafeAreaEdges({ inheritedEdges, safeArea });
  return { consumedEdges, style: resolveInsetPadding(style, appliedEdges) };
}

/*** Adds the CSS environment inset to every newly consumed padding edge. */
function resolveInsetPadding(
  style: ViewStyle,
  edges: readonly SafeAreaEdge[],
): ViewStyle | undefined {
  const resolved = {
    ...resolveEdgePadding(style, 'top', edges),
    ...resolveEdgePadding(style, 'right', edges),
    ...resolveEdgePadding(style, 'bottom', edges),
    ...resolveEdgePadding(style, 'left', edges),
  };
  return Object.keys(resolved).length === 0 ? undefined : resolved;
}

/*** Resolves one selected edge to additive browser-safe padding. */
function resolveEdgePadding(
  style: ViewStyle,
  edge: SafeAreaEdge,
  edges: readonly SafeAreaEdge[],
): ViewStyle {
  return edges.includes(edge)
    ? resolveEdgeStyle(edge, resolveSafeAreaPadding(resolvePadding(style, edge), edge))
    : {};
}

/*** Writes the computed browser safe-area padding to its corresponding View edge. */
function resolveEdgeStyle(edge: SafeAreaEdge, padding: string): ViewStyle {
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

/*** Combines authored padding with the browser's zero-fallback safe-area environment variable. */
function resolveSafeAreaPadding(padding: ViewStyle['padding'], edge: SafeAreaEdge): string {
  return `calc(${resolveCssLength(padding)} + env(safe-area-inset-${edge}, 0px))`;
}

/*** Converts numeric React Native padding to a CSS length while preserving CSS-authored values. */
function resolveCssLength(padding: ViewStyle['padding']): string {
  if (typeof padding === 'number') return `${padding}px`;
  return typeof padding === 'string' ? padding : '0px';
}

/*** Reads the most specific React Native padding value for one safe-area edge. */
function resolvePadding(style: ViewStyle, edge: SafeAreaEdge): ViewStyle['padding'] {
  const directionalPadding = resolveDirectionalPadding(style, edge);
  const axisPadding =
    edge === 'top' || edge === 'bottom' ? style.paddingVertical : style.paddingHorizontal;
  return directionalPadding ?? axisPadding ?? style.padding;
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
