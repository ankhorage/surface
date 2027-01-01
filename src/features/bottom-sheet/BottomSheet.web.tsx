import React from 'react';
import { type ViewStyle } from 'react-native';

import type { BottomSheetProps } from '../../types/bottomSheet.js';

import { BottomSheetContent } from './BottomSheetContent.web.js';
import { BottomSheetSurface } from './BottomSheetSurface.web.js';

/*** Renders a browser sheet in its parent without modal focus or a backdrop. */
export function BottomSheet({
  children,
  contentMode,
  initialIndex = 0,
  maxDynamicContentSize,
  onIndexChange,
  snapPoints,
}: BottomSheetProps) {
  const resolvedIndex = Math.min(
    Math.max(initialIndex, 0),
    Math.max(0, (snapPoints?.length ?? 1) - 1),
  );

  React.useEffect(() => {
    onIndexChange?.(resolvedIndex);
  }, [onIndexChange, resolvedIndex]);

  const snapPoint = snapPoints?.at(resolvedIndex);
  const style: ViewStyle = {
    height: snapPoint,
    maxHeight: maxDynamicContentSize,
  };

  return (
    <BottomSheetSurface style={style}>
      <BottomSheetContent contentMode={contentMode}>{children}</BottomSheetContent>
    </BottomSheetSurface>
  );
}
