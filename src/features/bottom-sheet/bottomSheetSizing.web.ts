import type { DimensionValue, ViewStyle } from 'react-native';

import type { BottomSheetPresentOptions } from '../../types/bottomSheet.js';

/*** Clamps the selected snap point to the sheet's available points. */
export function resolveInitialIndex(
  options: Pick<BottomSheetPresentOptions, 'initialIndex' | 'snapPoints'>,
): number {
  const index = options.initialIndex ?? 0;
  const lastIndex = Math.max(0, (options.snapPoints?.length ?? 1) - 1);
  return Math.min(Math.max(index, 0), lastIndex);
}

/*** Resolves a snap point into the web sheet's height constraint. */
export function resolveSheetSize(
  options: Pick<BottomSheetPresentOptions, 'initialIndex' | 'maxDynamicContentSize' | 'snapPoints'>,
): undefined | ViewStyle {
  const snapPoint = options.snapPoints?.at(resolveInitialIndex(options));
  if (snapPoint === undefined) {
    return options.maxDynamicContentSize === undefined
      ? undefined
      : { maxHeight: options.maxDynamicContentSize };
  }

  return { height: snapPoint as DimensionValue, maxHeight: options.maxDynamicContentSize };
}
