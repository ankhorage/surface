import React from 'react';
import type { ViewStyle } from 'react-native';

import type { SafeAreaEdge } from '../../../../types/layout.js';
import { resolveSafeAreaInsets } from '../../utils/resolveSafeAreaInsets.js';
import { SafeAreaInsetsContext } from './SafeAreaInsetsContext.js';

const zeroInsets = { bottom: 0, left: 0, right: 0, top: 0 };

/*** Resolves native host-provider safe-area padding while preserving zero fallback behavior. */
export function useSafeAreaPadding({
  inheritedEdges,
  safeArea,
  style,
}: {
  inheritedEdges: readonly SafeAreaEdge[];
  safeArea: boolean | readonly SafeAreaEdge[];
  style: ViewStyle;
}): { consumedEdges: readonly SafeAreaEdge[]; style: ViewStyle | undefined } {
  const insets = React.use(SafeAreaInsetsContext);
  return resolveSafeAreaInsets({
    inheritedEdges,
    insets: insets ?? zeroInsets,
    safeArea,
    style,
  });
}
