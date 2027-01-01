import React from 'react';

import type { BottomSheetEmbeddedProps } from '../../types/bottomSheet.js';

import { BottomSheetContent } from './BottomSheetContent.web.js';
import { resolveInitialIndex, resolveSheetSize } from './bottomSheetSizing.web.js';
import { BottomSheetSurface } from './BottomSheetSurface.web.js';

/*** Renders the shared web sheet surface in its parent without a modal or backdrop. */
export function BottomSheetEmbedded({
  children,
  contentMode,
  initialIndex = 0,
  maxDynamicContentSize,
  onIndexChange,
  snapPoints,
  style,
}: BottomSheetEmbeddedProps) {
  React.useEffect(() => {
    onIndexChange?.(resolveInitialIndex({ initialIndex, snapPoints }));
  }, [initialIndex, onIndexChange, snapPoints]);

  return (
    <BottomSheetSurface
      style={[resolveSheetSize({ initialIndex, maxDynamicContentSize, snapPoints }), style]}
    >
      <BottomSheetContent mode={contentMode}>{children}</BottomSheetContent>
    </BottomSheetSurface>
  );
}
