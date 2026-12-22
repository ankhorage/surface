import type { ColorSwatch, ColorSwatchStep, HexColor } from '@ankhorage/color-theory';
import { readOwnProperty } from '@ankhorage/utility/object';

/*** Read one exact swatch step, rejecting steps outside the canonical swatch. */
export function resolveSwatchStep(swatch: ColorSwatch, step: ColorSwatchStep): HexColor {
  const color = readOwnProperty<HexColor>(swatch, step);
  if (!color) throw new Error(`[surface] Unknown color swatch step ${JSON.stringify(step)}.`);
  return color;
}
