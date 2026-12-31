import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export type BottomSheetContentMode = 'direct' | 'view';

export interface BottomSheetPresentOptions {
  content: React.ReactNode;
  contentMode?: BottomSheetContentMode;
  dismissOnBackdropPress?: boolean;
  enableDynamicSizing?: boolean;
  enablePanDownToClose?: boolean;
  initialIndex?: number;
  keyboardBehavior?: 'extend' | 'fillParent' | 'interactive';
  keyboardBlurBehavior?: 'none' | 'restore';
  maxDynamicContentSize?: number;
  snapPoints?: readonly (number | string)[];
  onDismiss?: () => void;
  onIndexChange?: (index: number) => void;
}

export interface BottomSheetController {
  dismiss: () => void;
  present: (options: BottomSheetPresentOptions) => void;
}

/** Props for a sheet that remains inside its parent layout. */
export interface BottomSheetEmbeddedProps extends Omit<
  BottomSheetPresentOptions,
  'content' | 'dismissOnBackdropPress' | 'onDismiss'
> {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}
