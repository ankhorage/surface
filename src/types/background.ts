import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import type { SurfaceImageSource } from './image.js';
import type { ColorValue } from './layout.js';

/** Normalized gradient coordinate where 0,0 is the top-left and 1,1 the bottom-right corner. */
export interface BackgroundGradientPoint {
  x: number;
  y: number;
}

/** Two-or-more color tuple shared by layers and the host renderer. */
export type BackgroundGradientColors<T> = readonly [T, T, ...T[]];

/** Two-or-more locations tuple corresponding to the gradient colors. */
export type BackgroundGradientLocations = readonly [number, number, ...number[]];

/** Color layer filled with a theme color token or an arbitrary color string. */
export interface ColorBackgroundLayer {
  color: ColorValue;
  type: 'color';
}

/** Image layer rendered through the Surface Image renderer. */
export interface ImageBackgroundLayer {
  source: SurfaceImageSource;
  type: 'image';
  /** Defaults to `cover`. */
  fit?: 'center' | 'contain' | 'cover' | 'stretch';
}

/** Gradient layer painted by the host-supplied gradient renderer. */
export interface GradientBackgroundLayer {
  /** At least two colors. */
  colors: BackgroundGradientColors<ColorValue>;
  type: 'gradient';
  end?: BackgroundGradientPoint;
  /** One location per color; requires at least two entries. */
  locations?: BackgroundGradientLocations;
  start?: BackgroundGradientPoint;
}

/** One layer of a View background. Layers are ordered bottom to top. */
export type BackgroundLayer = ColorBackgroundLayer | GradientBackgroundLayer | ImageBackgroundLayer;

/** Resolved gradient handed to the host renderer component; colors are concrete color strings. */
export interface GradientRendererProps {
  colors: BackgroundGradientColors<string>;
  children?: React.ReactNode;
  end?: BackgroundGradientPoint;
  locations?: BackgroundGradientLocations;
  start?: BackgroundGradientPoint;
  style?: StyleProp<ViewStyle>;
}

/** Host-supplied component that paints a gradient into the filled style box. */
export type GradientRenderer = React.ComponentType<GradientRendererProps>;

export interface GradientRendererProviderProps {
  renderer: GradientRenderer;
  children?: React.ReactNode;
}

export interface BackgroundLayersProps {
  layers: readonly BackgroundLayer[];
  /** Effective View corner radii, so the layers clip exactly like the View itself. */
  cornerRadii?: BackgroundCornerRadii;
}

/** Corner radius styles copied from the effective View style. */
export type BackgroundCornerRadii = Pick<
  ViewStyle,
  | 'borderBottomEndRadius'
  | 'borderBottomLeftRadius'
  | 'borderBottomRightRadius'
  | 'borderBottomStartRadius'
  | 'borderRadius'
  | 'borderTopEndRadius'
  | 'borderTopLeftRadius'
  | 'borderTopRightRadius'
  | 'borderTopStartRadius'
>;
