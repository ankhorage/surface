import React from 'react';
import type { ViewStyle } from 'react-native';

import type { AbsoluteViewPlacement, AbsoluteViewProps } from '../../../../types/layout.js';

import { View } from './View.js';

/*** Renders a parent-relative absolute layer for positioned presentation content. */
export function AbsoluteView({
  accessibilityLabel,
  blocking = false,
  children,
  interactionPolicy,
  padding = 0,
  placement = 'fill',
  testID,
}: AbsoluteViewProps) {
  return (
    <View
      {...(accessibilityLabel === undefined ? {} : { accessibilityLabel })}
      {...(testID === undefined ? {} : { testID })}
      pointerEvents={interactionPolicy === 'passive' ? 'none' : blocking ? 'auto' : 'box-none'}
      style={[styles.root, resolveAbsoluteViewPlacementStyle(placement), { padding }]}
    >
      {children}
    </View>
  );
}

/*** Resolves alignment within the parent-relative absolute layer. */
function resolveAbsoluteViewPlacementStyle(placement: AbsoluteViewPlacement): ViewStyle {
  switch (placement) {
    case 'center':
      return { alignItems: 'center', justifyContent: 'center' };
    case 'top':
      return { alignItems: 'center', justifyContent: 'flex-start' };
    case 'bottom':
      return { alignItems: 'center', justifyContent: 'flex-end' };
    case 'top-left':
      return { alignItems: 'flex-start', justifyContent: 'flex-start' };
    case 'top-right':
      return { alignItems: 'flex-end', justifyContent: 'flex-start' };
    case 'bottom-left':
      return { alignItems: 'flex-start', justifyContent: 'flex-end' };
    case 'bottom-right':
      return { alignItems: 'flex-end', justifyContent: 'flex-end' };
    case 'fill':
      return {};
  }
}

const styles = {
  root: { bottom: 0, left: 0, position: 'absolute', right: 0, top: 0 },
} satisfies Record<string, ViewStyle>;
