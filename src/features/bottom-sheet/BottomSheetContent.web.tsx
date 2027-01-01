import React from 'react';
import { View } from 'react-native';

import type { BottomSheetContentMode } from '../../types/bottomSheet.js';

/*** Supplies the standard web content wrapper unless content already owns its sheet layout. */
export function BottomSheetContent({
  children,
  mode,
}: {
  children: React.ReactNode;
  mode?: BottomSheetContentMode;
}) {
  return mode === 'direct' ? children : <View>{children}</View>;
}
