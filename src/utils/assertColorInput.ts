import type { ThemeColorSwatchReference } from '@ankhorage/contracts';

import { hasSwatchReferenceShape } from './hasSwatchReferenceShape.js';

/***
 * Reject every color input other than a string, a swatch reference or an omitted color, so that an
 * untyped or dynamically bound value such as a breakpoint record is neither painted nor replaced by
 * another color. Step and alpha of a swatch reference are checked when its paint is resolved.
 */
export function assertColorInput(
  value: unknown,
): asserts value is string | ThemeColorSwatchReference | undefined {
  if (value === undefined || typeof value === 'string' || hasSwatchReferenceShape(value)) return;
  throw new TypeError('[surface] A color must be a string or a swatch reference.');
}
