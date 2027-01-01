import GorhomBottomSheet from '@gorhom/bottom-sheet';
import React from 'react';

import type { BottomSheetProps } from '../../types/bottomSheet.js';

import { BottomSheetContent } from './BottomSheetContent.js';

/*** Renders a sheet within its parent without a modal or backdrop. */
export function BottomSheet({
  children,
  contentMode,
  enableDynamicSizing = true,
  enablePanDownToClose = false,
  initialIndex = 0,
  maxDynamicContentSize,
  onIndexChange,
  snapPoints,
}: BottomSheetProps) {
  return (
    <GorhomBottomSheet
      enableDynamicSizing={enableDynamicSizing}
      enablePanDownToClose={enablePanDownToClose}
      index={initialIndex}
      maxDynamicContentSize={maxDynamicContentSize}
      snapPoints={snapPoints ? [...snapPoints] : undefined}
      onChange={onIndexChange}
    >
      <BottomSheetContent contentMode={contentMode}>{children}</BottomSheetContent>
    </GorhomBottomSheet>
  );
}
