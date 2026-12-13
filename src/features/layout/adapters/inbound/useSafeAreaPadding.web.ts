import type { ViewStyle } from 'react-native';

import type { SafeAreaEdge } from '../../../../types/layout.js';
import { resolveSafeAreaInsets } from '../../utils/resolveSafeAreaInsets.web.js';

/*** Resolves browser safe-area padding from CSS environment variables without a host provider. */
export function useSafeAreaPadding({
  inheritedEdges,
  safeArea,
  style,
}: {
  inheritedEdges: readonly SafeAreaEdge[];
  safeArea: boolean | readonly SafeAreaEdge[];
  style: ViewStyle;
}): { consumedEdges: readonly SafeAreaEdge[]; style: ViewStyle | undefined } {
  return resolveSafeAreaInsets({
    inheritedEdges,
    safeArea,
    style,
  });
}
