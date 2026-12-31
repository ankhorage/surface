import React from 'react';
import { type StyleProp, StyleSheet, type ViewStyle } from 'react-native';

import { Surface } from '../surface/public.js';

/*** Renders the shared web sheet surface in either host. */
export function BottomSheetSurface({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Surface radius="l" style={[styles.sheet, style]} variant="raised">
      {children}
    </Surface>
  );
}

const styles = StyleSheet.create({
  sheet: { maxHeight: '100%', minHeight: 1, overflow: 'hidden', width: '100%' },
});
