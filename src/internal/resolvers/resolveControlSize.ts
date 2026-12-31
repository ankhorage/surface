import { CONTROL_BORDER_WIDTH } from '../../constants/geometry.js';
import type { ControlSize } from '../../types/control.js';
import type { ControlContent } from '../../types/geometry.js';
import type { SurfaceTheme } from '../../types/theme.js';

import { resolveTextStyles } from './resolveTextStyles.js';

export interface ResolvedControlSize {
  borderRadius: number;
  borderWidth: number;
  iconGap: number;
  iconSize: number;
  minHeight: number;
  paddingHorizontal: number;
  paddingVertical: number;
  textVariant: 'body' | 'label';
}

/***
 * Resolves the canonical geometry of one control size. `minHeight` is the visible outer height
 * including the border; vertical padding is what remains around one line of the content role.
 */
export function resolveControlSize(
  theme: SurfaceTheme,
  size: ControlSize = 'm',
  content: ControlContent = 'label',
): ResolvedControlSize {
  const textVariant = content === 'input' ? 'body' : 'label';
  const { minHeight, ...geometry } = resolveSizeRoles(theme, size);
  const lineHeight = resolveTextStyles(theme, { variant: textVariant }).lineHeight ?? 0;

  return {
    ...geometry,
    borderRadius: theme.radii.m,
    borderWidth: CONTROL_BORDER_WIDTH,
    minHeight,
    paddingVertical: Math.max(0, (minHeight - lineHeight - CONTROL_BORDER_WIDTH * 2) / 2),
    textVariant,
  };
}

/*** Selects the height, inline padding, glyph size and icon-label gap of one control size. */
function resolveSizeRoles(theme: SurfaceTheme, size: ControlSize) {
  switch (size) {
    case 's':
      return {
        iconGap: theme.spacing.xs,
        iconSize: 16,
        minHeight: 32,
        paddingHorizontal: theme.spacing.s,
      };
    case 'l':
      return {
        iconGap: theme.spacing.s,
        iconSize: 20,
        minHeight: 48,
        paddingHorizontal: theme.spacing.m,
      };
    case 'm':
    default:
      return {
        iconGap: theme.spacing.s,
        iconSize: 18,
        minHeight: 40,
        paddingHorizontal: theme.spacing.sm,
      };
  }
}
