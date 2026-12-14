import React from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { Portal } from '../../../../internal/overlay/Portal.js';
import type { PopoverPlacement } from '../../../../types/popover.js';

import { usePopoverLayout } from './usePopoverLayout.js';

/*** Renders and positions one mounted popover overlay for an open anchor. */
export function PopoverOverlay({
  anchorRef,
  children,
  closeOnOutsidePress,
  offset,
  onClose,
  passive,
  placement,
  testID,
}: PopoverOverlayProps) {
  const { onContentLayout, position, ready } = usePopoverLayout({
    anchorRef,
    offset,
    open: true,
    placement,
  });

  return (
    <Portal layer="popover" visible={ready} onDismiss={passive ? undefined : onClose}>
      <View pointerEvents="box-none" style={styles.overlay}>
        {closeOnOutsidePress ? (
          <Pressable
            accessibilityLabel="Close popover"
            style={styles.backdrop}
            testID={testID ? `${testID}-backdrop` : undefined}
            onPress={passive ? undefined : onClose}
          />
        ) : null}
        <View
          style={[styles.content, position]}
          testID={testID ? `${testID}-content` : undefined}
          onLayout={onContentLayout}
        >
          {children}
        </View>
      </View>
    </Portal>
  );
}

interface PopoverOverlayProps {
  anchorRef: React.RefObject<null | React.ElementRef<typeof View>>;
  closeOnOutsidePress: boolean;
  offset: number;
  passive: boolean;
  placement: PopoverPlacement;
  children?: React.ReactNode;
  testID?: string;
  onClose: () => void;
}

const absoluteFill: ViewStyle = {
  bottom: 0,
  left: 0,
  position: 'absolute',
  right: 0,
  top: 0,
};

const styles = StyleSheet.create({
  backdrop: absoluteFill,
  content: { position: 'absolute' },
  overlay: absoluteFill,
});
