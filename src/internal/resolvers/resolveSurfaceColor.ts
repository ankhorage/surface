import type { SurfaceColorValue } from '../../types/surfaceColor.js';
import type { RoleSemantics, SurfaceTheme } from '../../types/theme.js';
import { assertColorInput } from '../../utils/assertColorInput.js';
import { hasSwatchReferenceShape } from '../../utils/hasSwatchReferenceShape.js';

import { resolveSwatchRole } from './resolveSwatchRole.js';

/*** Resolve role semantics for a semantic role name or an exact swatch reference. */
export function resolveSurfaceColor(
  theme: SurfaceTheme,
  color: SurfaceColorValue = 'primary',
): RoleSemantics {
  assertColorInput(color);
  if (hasSwatchReferenceShape(color)) return resolveSwatchRole(theme, color);

  switch (color) {
    case 'secondary':
      return theme.semantics.secondary;
    case 'tertiary':
      return theme.semantics.accent;
    case 'quaternary':
      return theme.semantics.highlight;
    case 'neutral':
      return theme.semantics.action.neutral;
    case 'error':
      return theme.semantics.error;
    case 'info':
      return theme.semantics.info;
    case 'danger':
      return theme.semantics.action.danger;
    case 'success':
      return theme.semantics.success;
    case 'warning':
      return theme.semantics.warning;
    case 'primary':
    default:
      return theme.semantics.action.primary;
  }
}
