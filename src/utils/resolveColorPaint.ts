import { resolveToken } from '../features/theme/utils/resolveToken.js';
import type { ColorValue } from '../types/layout.js';
import type { SurfaceTheme } from '../types/theme.js';

import { assertColorInput } from './assertColorInput.js';
import { hasSwatchReferenceShape } from './hasSwatchReferenceShape.js';
import { resolveSwatchPaint } from './resolveSwatchPaint.js';

/*** Resolve a theme color token, raw color string, or swatch reference into one paint. */
export function resolveColorPaint(theme: SurfaceTheme, value: ColorValue): string;
export function resolveColorPaint(
  theme: SurfaceTheme,
  value: ColorValue | undefined,
): string | undefined;
export function resolveColorPaint(
  theme: SurfaceTheme,
  value: ColorValue | undefined,
): string | undefined {
  assertColorInput(value);
  return hasSwatchReferenceShape(value)
    ? resolveSwatchPaint(theme.colorSwatches, value)
    : resolveToken(theme.colors, value);
}
