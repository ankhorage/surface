import type { ModalProps as ReactNativeModalProps } from 'react-native';

import type { ThemeColorSwatchReference } from '@ankhorage/contracts';

/** React Native `Modal` props, with `backdropColor` also accepting a theme swatch reference. */
export type ModalProps = Omit<ReactNativeModalProps, 'backdropColor'> & {
  backdropColor?: ReactNativeModalProps['backdropColor'] | ThemeColorSwatchReference;
};
