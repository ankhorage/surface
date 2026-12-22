import type { ThemeConfig } from '@ankhorage/contracts';

import type { FontWeight, SurfaceTheme } from '../../../../types/theme.js';
import { generatePalette } from '../../domain/generatePalette.js';
import { projectInvertedTheme } from '../../domain/projectInvertedTheme.js';
import { resolveGlobalTokens } from '../../utils/resolveGlobalTokens.js';

const DEFAULT_CONFIG: ThemeConfig = {
  id: 'default',
  name: 'Default',
  light: { harmony: 'monochromatic', primaryColor: '#3B82F6' },
  dark: { harmony: 'monochromatic', primaryColor: '#3B82F6' },
};

/*** Resolve canonical theme source into a normal or inverted Surface runtime theme. */
export function createTheme(
  config: ThemeConfig = DEFAULT_CONFIG,
  mode: 'dark' | 'light' = 'light',
  activeFontId?: null | string,
  inverted = false,
): SurfaceTheme {
  const { colors, swatches, colorSwatches, roleSwatches, semantics, colorDiagnostics } =
    generatePalette(config, mode);
  const baseTheme: SurfaceTheme = {
    ...resolveGlobalTokens(config.tokens),
    colors,
    swatches,
    colorSwatches,
    roleSwatches,
    semantics,
    colorDiagnostics,
    config,
    inverted: false,
  };
  const themed = activeFontId ? withActiveFont(baseTheme, activeFontId) : baseTheme;
  return inverted ? projectInvertedTheme(themed) : themed;
}

/*** Return a theme with generated module font-family names without mutating the base theme. */
function withActiveFont(theme: SurfaceTheme, activeFontId: string): SurfaceTheme {
  const familyName = toPascalCase(activeFontId);
  return {
    ...theme,
    typography: {
      ...theme.typography,
      fonts: {
        normal: createFontMap(theme.typography.fonts.normal, familyName, 'Regular'),
        italic: createFontMap(theme.typography.fonts.italic, familyName, 'Italic'),
      },
    },
  };
}

function createFontMap(
  fallback: Record<FontWeight, string | undefined>,
  familyName: string,
  style: 'Italic' | 'Regular',
): Record<FontWeight, string | undefined> {
  return {
    ...fallback,
    '100': `${familyName}_100${style}`,
    '200': `${familyName}_200${style}`,
    '300': `${familyName}_300${style}`,
    '400': `${familyName}_400${style}`,
    '500': `${familyName}_500${style}`,
    '600': `${familyName}_600${style}`,
    '700': `${familyName}_700${style}`,
    '800': `${familyName}_800${style}`,
    '900': `${familyName}_900${style}`,
  };
}

function toPascalCase(value: string): string {
  return value
    .split(/[- ]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}
