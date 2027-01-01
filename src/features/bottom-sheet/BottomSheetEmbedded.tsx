import BottomSheet from '@gorhom/bottom-sheet';
import React from 'react';

import type { BottomSheetEmbeddedProps } from '../../types/bottomSheet.js';

import { BottomSheetContent } from './BottomSheetContent.js';

/*** Renders a Gorhom sheet inside its parent without modal presentation or backdrop. */
export function BottomSheetEmbedded({
  children,
  contentMode,
  enableDynamicSizing = true,
  enablePanDownToClose = false,
  initialIndex = 0,
  keyboardBehavior = 'interactive',
  keyboardBlurBehavior = 'restore',
  maxDynamicContentSize,
  onIndexChange,
  snapPoints,
  style,
}: BottomSheetEmbeddedProps) {
  const points = React.useMemo(() => (snapPoints ? [...snapPoints] : undefined), [snapPoints]);

  return (
    <BottomSheet
      enableDynamicSizing={enableDynamicSizing}
      enablePanDownToClose={enablePanDownToClose}
      index={initialIndex}
      keyboardBehavior={keyboardBehavior}
      keyboardBlurBehavior={keyboardBlurBehavior}
      maxDynamicContentSize={maxDynamicContentSize}
      snapPoints={points}
      style={style}
      onChange={onIndexChange}
    >
      <BottomSheetContent mode={contentMode}>{children}</BottomSheetContent>
    </BottomSheet>
  );
}
