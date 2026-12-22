import { COLOR_SWATCH_STEPS, type ColorSwatchStep } from '@ankhorage/color-theory';

/*** Move one swatch step toward mode emphasis, turning back at either end of the swatch. */
export function resolveEmphasisStep(step: ColorSwatchStep, isDark: boolean): ColorSwatchStep {
  const index = COLOR_SWATCH_STEPS.indexOf(step);
  const direction = isDark ? -1 : 1;
  return COLOR_SWATCH_STEPS[index + direction] ?? COLOR_SWATCH_STEPS[index - direction] ?? step;
}
