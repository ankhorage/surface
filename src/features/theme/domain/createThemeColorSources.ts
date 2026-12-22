import type {
  ColorSwatch,
  DefaultSemanticStatusRole,
  GeneratedThemeSwatches,
} from '@ankhorage/color-theory';
import { generateColorSwatch, parseHexColorOrThrow } from '@ankhorage/color-theory';
import type { ThemeColorDefinitionRegistry } from '@ankhorage/contracts';

import { SURFACE_COLORS } from '../../../constants/surfaceColor.js';

/*** Build the named source swatches from generated, status, and custom color anchors. */
export function createThemeColorSources(
  generated: GeneratedThemeSwatches,
  status: Record<DefaultSemanticStatusRole, ColorSwatch>,
  definitions: ThemeColorDefinitionRegistry = {},
): Readonly<Record<string, ColorSwatch>> {
  const custom = Object.entries(definitions).map(([name, color]) => {
    if (SURFACE_COLORS.some((reserved) => reserved === name)) {
      throw new Error(`[surface] Color definition ${JSON.stringify(name)} uses a reserved name.`);
    }
    return [name, generateColorSwatch(parseHexColorOrThrow(color)).swatch] as const;
  });
  return { ...status, ...generated, ...Object.fromEntries(custom) };
}
