import type { ImageStyle } from 'react-native';

import type { BackgroundImagePosition } from '../../../types/background.js';

/*** Places an intrinsically sized image like CSS `background-position` percentages on every host. */
export function resolveIntrinsicImageStyle(
  position: BackgroundImagePosition = { x: 0.5, y: 0.5 },
): ImageStyle {
  const x = position.x * 100;
  const y = position.y * 100;
  return {
    left: `${x}%`,
    position: 'absolute',
    top: `${y}%`,
    transform: [{ translateX: `${0 - x}%` }, { translateY: `${0 - y}%` }],
  };
}
