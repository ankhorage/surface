import type { ColorSwatch } from '@ankhorage/color-theory';
import { readOwnProperty } from '@ankhorage/utility/object';

/*** Look up one named source swatch without substituting another color for unknown names. */
export function resolveSwatch(
  swatches: Readonly<Record<string, ColorSwatch>>,
  name: string,
): ColorSwatch {
  const swatch = readOwnProperty<ColorSwatch>(swatches, name);
  if (!swatch) throw new Error(`[surface] Unknown color swatch ${JSON.stringify(name)}.`);
  return swatch;
}
