import type {
  ImageResizeMode,
  ImageSourcePropType,
  ImageStyle,
  ImageProps as ReactNativeImageProps,
  StyleProp,
} from 'react-native';

import type { SurfaceTheme } from './theme.js';

export type SurfaceImageSource = ImageSourcePropType | string;
export type ImageFit = ImageResizeMode;

export interface ImageProps {
  accessibilityLabel?: string;
  alt?: string;
  aspectRatio?: number;
  fallbackSource?: null | SurfaceImageSource;
  fit?: ImageFit;
  height?: number | string;
  onError?: ReactNativeImageProps['onError'];
  onLoad?: ReactNativeImageProps['onLoad'];
  radius?: keyof SurfaceTheme['radii'] | number;
  resizeMode?: ImageResizeMode;
  source?: null | SurfaceImageSource;
  style?: StyleProp<ImageStyle>;
  testID?: string;
  width?: number | string;
}
