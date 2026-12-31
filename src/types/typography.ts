import type React from 'react';
import type { TextStyle } from 'react-native';

import type { SurfaceColorValue, SurfaceEmphasis } from './surfaceColor.js';
import type { FontWeight, SurfaceTheme } from './theme.js';

export type TextVariant = 'body' | 'bodySmall' | 'caption' | 'display' | 'label' | 'mono';
export type TextWeight = FontWeight | keyof SurfaceTheme['typography']['weights'];

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps {
  align?: 'auto' | 'center' | 'justify' | 'left' | 'right';
  children?: React.ReactNode;
  color?: SurfaceColorValue;
  emphasis?: SurfaceEmphasis;
  i18nKey?: string;
  level?: HeadingLevel;
  numberOfLines?: number;
  testID?: string;
  text?: string;
}

export interface TextProps {
  align?: TextStyle['textAlign'];
  children?: React.ReactNode;
  color?: SurfaceColorValue;
  emphasis?: SurfaceEmphasis;
  i18nKey?: string;
  italic?: boolean;
  numberOfLines?: number;
  style?: TextStyle;
  testID?: string;
  variant?: TextVariant;
  weight?: TextWeight;
}
