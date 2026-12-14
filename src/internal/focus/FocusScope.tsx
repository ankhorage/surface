import React from 'react';
import { View } from 'react-native';

import { useOverlayEntry, useOverlayStackActions } from '../overlay/useOverlayStack.js';

import { useFocusManager } from './useFocusManager.js';

export interface FocusScopeProps {
  active: boolean;
  children?: React.ReactNode;
  onEscape?: (() => void) | undefined;
  testID?: string;
}

export function FocusScope({ active, children, onEscape, testID }: FocusScopeProps) {
  const containerRef = React.useRef<null | React.ElementRef<typeof View>>(null);
  const overlay = useOverlayEntry();
  const overlayActions = useOverlayStackActions();
  const { bindKeydown, capturePreviousFocus, cycleFocus, focusFirst, restorePreviousFocus } =
    useFocusManager();

  React.useEffect(() => {
    if (!active) {
      return undefined;
    }

    capturePreviousFocus();
    const timeoutId = setTimeout(() => {
      focusFirst(containerRef.current);
    }, 0);

    const unbind = bindKeydown((event) => {
      if (event.key === 'Tab') {
        event.preventDefault();
        cycleFocus(containerRef.current, Boolean(event.shiftKey));
      }

      if (event.key === 'Escape') {
        if (overlay === null || overlayActions === null || overlayActions.isTopmost(overlay.id))
          onEscape?.();
      }
    });

    return () => {
      clearTimeout(timeoutId);
      unbind();
      restorePreviousFocus();
    };
  }, [
    active,
    bindKeydown,
    capturePreviousFocus,
    cycleFocus,
    focusFirst,
    onEscape,
    overlay,
    overlayActions,
    restorePreviousFocus,
  ]);

  return (
    <View collapsable={false} ref={containerRef} style={styles.fill} testID={testID}>
      {children}
    </View>
  );
}

const styles = { fill: { flex: 1 } };
