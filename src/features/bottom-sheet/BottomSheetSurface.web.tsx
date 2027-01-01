import React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { Surface } from '../surface/public.js';

/*** Renders the shared browser sheet surface and visible handle. */
export function BottomSheetSurface({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  return (
    <Surface radius="l" style={[styles.sheet, style]} variant="raised">
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.handleArea}
      >
        <View style={styles.handle} />
      </View>
      {children}
    </Surface>
  );
}

const styles = StyleSheet.create({
  handle: {
    backgroundColor: '#999',
    borderRadius: 3,
    height: 4,
    width: 36,
  },
  handleArea: {
    alignItems: 'center',
    paddingBottom: 8,
    paddingTop: 8,
  },
  sheet: {
    maxHeight: '100%',
    minHeight: 1,
    overflow: 'hidden',
    width: '100%',
  },
});
