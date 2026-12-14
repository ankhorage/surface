import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import type { ViewProps } from './layout.js';

export interface AppBarProps extends Omit<ViewProps, 'children'> {
  children?: React.ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
  divider?: boolean;
  leading?: React.ReactNode;
  safeAreaTop?: boolean;
  trailing?: React.ReactNode;
}
