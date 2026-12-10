import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import type { SurfaceImageSource } from './image.js';
import type { ColorValue } from './layout.js';

/** Normalized gradient coordinate where 0,0 is the top-left and 1,1 the bottom-right corner. */
export interface BackgroundGradientPoint {
  x: number;
  y: number;
}

/** Color layer filled with a theme color token or an arbitrary color string. */
export interface ColorBackgroundLayer {
  type: 'color';
  color: ColorValue;
}

/** Image layer rendered through the Surface Image renderer. */
export interface ImageBackgroundLayer {
  type: 'image';
  source: SurfaceImageSource;
  /** Defaults to `cover`. */
  fit?: 'cover' | 'contain' | 'stretch' | 'center';
}

/** Gradient layer painted by the host-supplied gradient renderer. */
export interface GradientBackgroundLayer {
  type: 'gradient';
  colors: readonly ColorValue[];
  locations?: readonly number[];
  start?: BackgroundGradientPoint;
  end?: BackgroundGradientPoint;
}

/** One layer of a View background. Layers are ordered bottom to top. */
export type BackgroundLayer = ColorBackgroundLayer | ImageBackgroundLayer | GradientBackgroundLayer;

/** Resolved gradient handed to the host renderer; colors are concrete color strings. */
export interface GradientRendererProps {
  colors: readonly string[];
  locations?: readonly number[];
  start?: BackgroundGradientPoint;
  end?: BackgroundGradientPoint;
  style: StyleProp<ViewStyle>;
}

/** Host-supplied boundary that paints a gradient into the filled style box. */
export type GradientRenderer = (props: GradientRendererProps) => React.ReactNode;

export interface GradientRendererProviderProps {
  children?: React.ReactNode;
  renderer: GradientRenderer;
}

export interface BackgroundLayersProps {
  layers: readonly BackgroundLayer[];
  radius?: number;
}
