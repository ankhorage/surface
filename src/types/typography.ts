import type React from 'react';
import type { TextProps as NativeTextProps, StyleProp, TextStyle } from 'react-native';

import type { Responsive } from '../core/responsive/types.js';

import type { SurfaceColorValue, SurfaceEmphasis } from './surfaceColor.js';
import type { FontWeight, SurfaceTheme } from './theme.js';

export type TextVariant = 'body' | 'bodySmall' | 'caption' | 'display' | 'label' | 'mono';
export type TextWeight = FontWeight | keyof SurfaceTheme['typography']['weights'];

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps {
  accessibilityHint?: NativeTextProps['accessibilityHint'];
  accessibilityLabel?: NativeTextProps['accessibilityLabel'];
  align?: Responsive<TextStyle['textAlign']>;
  children?: React.ReactNode;
  color?: SurfaceColorValue;
  emphasis?: SurfaceEmphasis;
  i18nKey?: string;
  italic?: boolean;
  level?: HeadingLevel;
  nativeID?: string;
  numberOfLines?: number;
  selectable?: boolean;
  size?: Responsive<HeadingLevel>;
  style?: StyleProp<TextStyle>;
  testID?: string;
  text?: string;
  weight?: Responsive<TextWeight>;
}

export interface TextProps {
  accessibilityHint?: NativeTextProps['accessibilityHint'];
  accessibilityLabel?: NativeTextProps['accessibilityLabel'];
  accessibilityLiveRegion?: NativeTextProps['accessibilityLiveRegion'];
  accessibilityRole?: NativeTextProps['accessibilityRole'];
  align?: Responsive<TextStyle['textAlign']>;
  children?: React.ReactNode;
  color?: SurfaceColorValue;
  emphasis?: SurfaceEmphasis;
  i18nKey?: string;
  inline?: boolean;
  italic?: boolean;
  nativeID?: string;
  numberOfLines?: number;
  selectable?: boolean;
  style?: StyleProp<TextStyle>;
  testID?: string;
  text?: string;
  variant?: Responsive<TextVariant>;
  weight?: Responsive<TextWeight>;
}
