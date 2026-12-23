import type { ColorSwatch } from '@ankhorage/color-theory';
import type { ThemeColorSwatchReference } from '@ankhorage/contracts';

import { formatPaint } from './formatPaint.js';
import { resolveSwatch } from './resolveSwatch.js';
import { resolveSwatchStep } from './resolveSwatchStep.js';

/*** Resolve one swatch reference into its rendered paint, carrying alpha on that paint only. */
export function resolveSwatchPaint(
  swatches: Readonly<Record<string, ColorSwatch>>,
  { color, step, alpha = 1 }: ThemeColorSwatchReference,
): string {
  const hex = resolveSwatchStep(resolveSwatch(swatches, color), step);
  if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) {
    throw new RangeError(`[surface] Color alpha must be from 0 through 1: ${alpha}.`);
  }
  return formatPaint(hex, alpha);
}
