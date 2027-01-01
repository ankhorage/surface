import type React from 'react';

export type BottomSheetContentMode = 'direct' | 'view';

export interface BottomSheetProps {
  children: React.ReactNode;
  contentMode?: BottomSheetContentMode;
  enableDynamicSizing?: boolean;
  enablePanDownToClose?: boolean;
  initialIndex?: number;
  maxDynamicContentSize?: number;
  snapPoints?: readonly (number | string)[];
  onIndexChange?: (index: number) => void;
}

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
