import type React from 'react';
import type {
  ScrollViewProps as ReactNativeScrollViewProps,
  ViewProps as ReactNativeViewProps,
  StyleProp,
  ViewStyle,
} from 'react-native';

import type { ThemeColorSwatchReference } from '@ankhorage/contracts';

import type { Responsive } from '../core/responsive/index.js';

import type { BackgroundLayer } from './background.js';
import type { InteractionPolicyProps } from './interactionPolicy.js';
import type { SelectionDecoration } from './selectionDecoration.js';
import type { SurfaceTheme } from './theme.js';

type SpaceToken = keyof SurfaceTheme['spacing'];
type RadiusToken = keyof SurfaceTheme['radii'];
type ColorToken = keyof SurfaceTheme['colors'];
type RadiusValue = number | RadiusToken;

export type SpaceValue = number | SpaceToken;
export type ColorValue = ColorToken | string | ThemeColorSwatchReference;
export type SafeAreaEdge = 'bottom' | 'left' | 'right' | 'top';
export type AbsoluteViewPlacement =
  'bottom' | 'bottom-left' | 'bottom-right' | 'center' | 'fill' | 'top' | 'top-left' | 'top-right';

export interface ViewStyleProps {
  align?: Responsive<'baseline' | 'center' | 'flex-end' | 'flex-start' | 'stretch'>;
  alignSelf?: Responsive<ViewStyle['alignSelf']>;
  bg?: ColorValue;
  borderColor?: ColorValue;
  borderWidth?: Responsive<number>;
  bottom?: Responsive<number>;
  columnGap?: Responsive<SpaceValue>;
  direction?: Responsive<'column' | 'row'>;
  flex?: Responsive<number>;
  flexBasis?: Responsive<number | string>;
  flexGrow?: Responsive<number>;
  flexShrink?: Responsive<number>;
  gap?: Responsive<SpaceValue>;
  height?: Responsive<number | string>;
  justify?: Responsive<
    'center' | 'flex-end' | 'flex-start' | 'space-around' | 'space-between' | 'space-evenly'
  >;
  left?: Responsive<number>;
  m?: Responsive<SpaceValue>;
  maxHeight?: Responsive<number | string>;
  maxWidth?: Responsive<number | string>;
  mb?: Responsive<SpaceValue>;
  minHeight?: Responsive<number | string>;
  minWidth?: Responsive<number | string>;
  ml?: Responsive<SpaceValue>;
  mr?: Responsive<SpaceValue>;
  mt?: Responsive<SpaceValue>;
  mx?: Responsive<SpaceValue>;
  my?: Responsive<SpaceValue>;
  opacity?: Responsive<number>;
  overflow?: Responsive<ViewStyle['overflow']>;
  p?: Responsive<SpaceValue>;
  pb?: Responsive<SpaceValue>;
  pl?: Responsive<SpaceValue>;
  position?: Responsive<ViewStyle['position']>;
  pr?: Responsive<SpaceValue>;
  pt?: Responsive<SpaceValue>;
  px?: Responsive<SpaceValue>;
  py?: Responsive<SpaceValue>;
  radius?: Responsive<RadiusValue>;
  right?: Responsive<number>;
  rowGap?: Responsive<SpaceValue>;
  style?: StyleProp<ViewStyle>;
  top?: Responsive<number>;
  width?: Responsive<number | string>;
  wrap?: Responsive<'nowrap' | 'wrap'>;
  zIndex?: Responsive<number>;
}

export interface ViewProps extends ViewStyleProps {
  accessibilityLabel?: ReactNativeViewProps['accessibilityLabel'];
  accessibilityLabelledBy?: ReactNativeViewProps['accessibilityLabelledBy'];
  accessibilityRole?: ReactNativeViewProps['accessibilityRole'];
  accessibilityState?: ReactNativeViewProps['accessibilityState'];
  accessible?: ReactNativeViewProps['accessible'];
  /** Ordered color, image and gradient layers painted bottom to top behind children. */
  backgroundLayers?: readonly BackgroundLayer[];
  children?: React.ReactNode;
  nativeID?: ReactNativeViewProps['nativeID'];
  /** Reports the laid-out box, for example to resolve layout from the container width. */
  onLayout?: ReactNativeViewProps['onLayout'];
  pointerEvents?: ReactNativeViewProps['pointerEvents'];
  /** Adds system safe-area insets for selected edges; a nested View skips edges already consumed by an ancestor. */
  safeArea?: readonly SafeAreaEdge[];
  /** Selection behavior and outline applied to this View without a wrapper. */
  selectionDecoration?: SelectionDecoration;
  testID?: string;
}

export interface AbsoluteViewProps extends InteractionPolicyProps {
  accessibilityLabel?: ViewProps['accessibilityLabel'];
  blocking?: boolean;
  children?: React.ReactNode;
  padding?: number;
  placement?: AbsoluteViewPlacement;
  testID?: string;
}

export interface DividerProps extends Omit<ViewProps, 'bg' | 'height' | 'width'> {
  color?: ColorValue;
  orientation?: 'horizontal' | 'vertical';
  thickness?: number;
}

export interface GridProps extends Omit<ViewProps, 'children'> {
  children?: React.ReactNode;
  colGap?: Responsive<SpaceValue>;
  cols?: Responsive<number>;
  gap?: Responsive<SpaceValue>;
  minItemWidth?: Responsive<number>;
  rowGap?: Responsive<SpaceValue>;
}

export interface ScrollViewProps
  extends
    ViewStyleProps,
    Omit<ReactNativeScrollViewProps, 'children' | 'contentContainerStyle' | 'style'> {
  children?: React.ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  /** Controlled visibility of the native refresh indicator. */
  refreshing?: boolean;
  /** Called by the native refresh control after a pull-to-refresh gesture. */
  onRefresh?: () => void;
}
