import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

import type { SurfaceImageSource } from './image.js';
import type { ColorValue } from './layout.js';
import type { SurfaceTheme } from './theme.js';

export type IconProvider =
  'FontAwesome5' | 'FontAwesome6' | 'FontAwesome' | 'Ionicons' | 'MaterialDesignIcons';

export type IconVariant = 'brand' | 'regular' | 'solid';

export type SvgIconColorMode = 'intrinsic' | 'tint';

export type FontIconSource =
  | { name: string; provider: 'FontAwesome5'; variant: 'brand' }
  | { name: string; provider: 'FontAwesome5'; variant: 'regular' }
  | { name: string; provider: 'FontAwesome5'; variant: 'solid' }
  | { name: string; provider: 'FontAwesome6'; variant: 'brand' }
  | { name: string; provider: 'FontAwesome6'; variant: 'regular' }
  | { name: string; provider: 'FontAwesome6'; variant: 'solid' }
  | { name: string; provider: 'FontAwesome'; variant?: never }
  | { name: string; provider: 'MaterialDesignIcons'; variant?: never }
  | { name: string; provider?: 'Ionicons'; variant?: never };

export interface SvgIconSource {
  source: SurfaceImageSource;
  colorMode?: SvgIconColorMode;
  name?: never;
  provider?: never;
  variant?: never;
}

export type IconSource = FontIconSource | SvgIconSource;

interface IconPresentationProps {
  color?: ColorValue;
  size?: keyof SurfaceTheme['spacing'] | number;
  testID?: string;
}

export type IconProps =
  | (FontIconSource & IconPresentationProps & { style?: StyleProp<TextStyle> })
  | (SvgIconSource & IconPresentationProps & { style?: StyleProp<ViewStyle> });
