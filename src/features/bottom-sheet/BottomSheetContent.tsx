import { BottomSheetView } from '@gorhom/bottom-sheet';
import React from 'react';

import type { BottomSheetContentMode } from '../../types/bottomSheet.js';

/*** Supplies the standard native content wrapper unless content already owns its sheet layout. */
export function BottomSheetContent({
  children,
  mode,
}: {
  children: React.ReactNode;
  mode?: BottomSheetContentMode;
}) {
  return mode === 'direct' ? children : <BottomSheetView>{children}</BottomSheetView>;
}
