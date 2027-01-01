import React from 'react';

import type { BottomSheetContentMode } from '../../types/bottomSheet.js';

import { BottomSheetView } from './BottomSheetView.js';

/*** Shares the content slot between modal and embedded native sheets. */
export function BottomSheetContent({
  children,
  contentMode,
}: {
  children: React.ReactNode;
  contentMode?: BottomSheetContentMode;
}) {
  return contentMode === 'direct' ? children : <BottomSheetView>{children}</BottomSheetView>;
}
