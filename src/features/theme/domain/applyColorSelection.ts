import type { ColorSwatch, ColorSwatchStep, SemanticColorToken } from '@ankhorage/color-theory';

import { resolveSwatchStep } from '../../../utils/resolveSwatchStep.js';

import { resolveEmphasisStep } from './resolveEmphasisStep.js';
import type { ThemeColorSelection } from './resolveThemeColorMapping.js';

/*** Layer role selections, then explicit token paints, over the generated tokens. */
export function applyColorSelection(
  resolved: Record<SemanticColorToken, string>,
  { rolePaints, roleSteps, roleSwatches, tokens }: ThemeColorSelection,
  isDark: boolean,
): Record<SemanticColorToken, string> {
  const fill = (
    role: 'action' | 'brand',
    swatch: ColorSwatch,
    step: ColorSwatchStep | undefined,
    paint: string | undefined,
  ) =>
    step === undefined
      ? {}
      : {
          [role]: paint,
          [`${role}Emphasis`]: resolveSwatchStep(swatch, resolveEmphasisStep(step, isDark)),
        };
  return {
    ...resolved,
    ...fill('brand', roleSwatches.brand, roleSteps.brand, rolePaints.brand),
    ...fill('action', roleSwatches.action, roleSteps.action, rolePaints.action),
    ...tokens,
  };
}
