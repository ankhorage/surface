import React from 'react';

import type { BottomSheetContentMode } from '../../types/bottomSheet.js';

import { BottomSheetView } from './BottomSheetView.web.js';

/*** Shares the content slot between modal and embedded browser sheets. */
export function BottomSheetContent({
  children,
  contentMode,
}: {
  children: React.ReactNode;
  contentMode?: BottomSheetContentMode;
}) {
  return contentMode === 'direct' ? children : <BottomSheetView>{children}</BottomSheetView>;
}
