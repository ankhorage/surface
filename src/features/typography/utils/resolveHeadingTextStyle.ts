import type { TextStyle } from 'react-native';

import { resolveTextColor } from '../../../internal/resolvers/resolveTextColor.js';
import { resolveTextStyles } from '../../../internal/resolvers/resolveTextStyles.js';
import type { SurfaceColorValue, SurfaceEmphasis } from '../../../types/surfaceColor.js';
import type { SurfaceTheme } from '../../../types/theme.js';
import type { HeadingLevel, TextWeight } from '../../../types/typography.js';

/*** Resolves theme-driven typography styles for one heading level. */
export function resolveHeadingTextStyle(
  theme: SurfaceTheme,
  level: HeadingLevel,
  align?: TextStyle['textAlign'],
  emphasis: SurfaceEmphasis = 'default',
  color?: SurfaceColorValue,
  weight?: TextWeight,
  italic = false,
): TextStyle {
  return {
    ...resolveTextStyles(theme, { align, italic, level, weight }),
    color: resolveTextColor(theme, emphasis, color),
  };
}
