import type { ColorSwatch, HexColor } from '@ankhorage/color-theory';
import type { ThemeColorSwatchReference } from '@ankhorage/contracts';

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
  return alpha === 1 ? hex : formatTranslucentPaint(hex, alpha);
}

/*** Serialize an exact alpha, avoiding the rounding of eight-digit hex and exponent notation. */
function formatTranslucentPaint(hex: HexColor, alpha: number): string {
  const channels = [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16));
  const serialized = String(alpha);
  const opacity = serialized.includes('e') ? alpha.toFixed(20) : serialized;
  return `rgba(${channels.join(', ')}, ${opacity})`;
}
