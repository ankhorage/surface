import { COLOR_SWATCH_STEPS } from '@ankhorage/color-theory';
import type { ThemeColorSwatchReference } from '@ankhorage/contracts';

import { hasSwatchReferenceShape } from './hasSwatchReferenceShape.js';

/***
 * Check whether a value is a well-formed theme swatch reference: a color name, a canonical swatch
 * step and an optional alpha from 0 through 1. Whether the active theme defines the named swatch is
 * decided when the reference is resolved.
 */
export function isSwatchReference(value: unknown): value is ThemeColorSwatchReference {
  if (!hasSwatchReferenceShape(value)) return false;
  const { alpha, step } = value;
  return (
    COLOR_SWATCH_STEPS.includes(step) &&
    (alpha === undefined || (typeof alpha === 'number' && alpha >= 0 && alpha <= 1))
  );
}
