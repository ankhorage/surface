import type { SurfaceColorValue, SurfaceEmphasis } from '../../types/surfaceColor.js';
import type { SurfaceTheme } from '../../types/theme.js';
import { assertColorInput } from '../../utils/assertColorInput.js';
import { hasSwatchReferenceShape } from '../../utils/hasSwatchReferenceShape.js';
import { resolveSwatchPaint } from '../../utils/resolveSwatchPaint.js';

import { resolveSurfaceColor } from './resolveSurfaceColor.js';

/*** Resolve text paint; a swatch reference is exact and ignores emphasis. */
export function resolveTextColor(
  theme: SurfaceTheme,
  emphasis: SurfaceEmphasis = 'default',
  color?: SurfaceColorValue,
): string {
  assertColorInput(color);
  if (hasSwatchReferenceShape(color)) return resolveSwatchPaint(theme.colorSwatches, color);

  if (color) {
    if (emphasis === 'inverse') {
      return resolveSurfaceColor(theme, color).onSolidText;
    }

    const role = resolveSurfaceColor(theme, color);
    return theme.inverted ? role.onSurfaceText : role.base;
  }

  switch (emphasis) {
    case 'muted':
      return theme.semantics.content.muted;
    case 'subtle':
      return theme.semantics.content.subtle;
    case 'inverse':
      return theme.semantics.content.inverse;
    default:
      return theme.semantics.content.default;
  }
}
