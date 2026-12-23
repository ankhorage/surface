import type { ColorSwatch, GeneratedThemeSwatches, ThemeColorMode } from '@ankhorage/color-theory';
import {
  createDefaultSemanticStatusSwatches,
  DARK_SEMANTIC_COLOR_REFERENCES,
  generateThemeModeColors,
  LIGHT_SEMANTIC_COLOR_REFERENCES,
  parseHexColorOrThrow,
} from '@ankhorage/color-theory';
import type { ThemeConfig } from '@ankhorage/contracts';

import type {
  SurfaceColorDiagnostics,
  ThemeRoleSwatches,
  ThemeSemantics,
  ThemeTokens,
} from '../../../types/theme.js';

import { createThemeColorSources } from './createThemeColorSources.js';
import { resolveSemanticColors } from './resolveSemanticColors.js';
import { resolveSurfaceSemanticModel } from './resolveSurfaceSemanticModel.js';
import { resolveThemeColorMapping } from './resolveThemeColorMapping.js';

/*** Generate one mode's palette, source swatches, and resolved semantic mappings. */
export function generatePalette(
  config: ThemeConfig,
  mode: ThemeColorMode = 'light',
): {
  colorDiagnostics: SurfaceColorDiagnostics;
  colors: ThemeTokens['colors'];
  colorSwatches: Readonly<Record<string, ColorSwatch>>;
  roleSwatches: ThemeRoleSwatches;
  semantics: ThemeSemantics;
  swatches: GeneratedThemeSwatches;
} {
  const modeConfig = mode === 'dark' ? config.dark : config.light;
  parseHexColorOrThrow(modeConfig.primaryColor);

  const generated = generateThemeModeColors(modeConfig);
  const { swatches } = generated;
  const { colorSwatches, references, selection, resolved } = resolveModeSources(
    config,
    mode,
    generated,
  );
  const { roleSwatches } = selection;
  const { semantics, colorDiagnostics } = resolveSurfaceSemanticModel({
    generated,
    mode,
    references,
    resolved,
    selection,
  });
  const colors = createFlatColors(selection, semantics);

  return {
    colors,
    swatches,
    colorSwatches,
    roleSwatches,
    semantics,
    colorDiagnostics,
  };
}

/*** Build source swatches, apply the mode mapping, and resolve the semantic tokens. */
function resolveModeSources(
  config: ThemeConfig,
  mode: ThemeColorMode,
  generated: ReturnType<typeof generateThemeModeColors>,
) {
  const { swatches } = generated;
  const references =
    mode === 'dark' ? DARK_SEMANTIC_COLOR_REFERENCES : LIGHT_SEMANTIC_COLOR_REFERENCES;
  const colorSwatches = createThemeColorSources(
    swatches,
    createDefaultSemanticStatusSwatches().swatches,
    config.colors?.definitions,
  );
  const selection = resolveThemeColorMapping(
    mode === 'dark' ? config.colors?.mapping.dark : config.colors?.mapping.light,
    swatches,
    colorSwatches,
    references,
  );
  const { primary, neutral } = selection.roleSwatches;
  const resolved = resolveSemanticColors(
    { ...generated, swatches: { ...swatches, primary, neutral } },
    references,
  );
  return { colorSwatches, references, selection, resolved };
}

/*** Project role sources and semantics onto the flat color token map. */
function createFlatColors(
  { rolePaints, roleSwatches }: ReturnType<typeof resolveThemeColorMapping>,
  semantics: ThemeSemantics,
): ThemeTokens['colors'] {
  const { border, content, error, info, neutral, success, surface, warning } = semantics;

  return {
    primary: rolePaints.primary ?? roleSwatches.primary[500],
    secondary: rolePaints.secondary ?? roleSwatches.secondary[500],
    accent: rolePaints.tertiary ?? roleSwatches.tertiary[500],
    highlight: rolePaints.quaternary ?? roleSwatches.quaternary[500],
    tertiary: rolePaints.tertiary ?? roleSwatches.tertiary[500],
    quaternary: rolePaints.quaternary ?? roleSwatches.quaternary[500],
    background: neutral.bg,
    surface: surface.default,
    text: content.default,
    textSecondary: content.muted,
    border: border.default,
    error: error.base,
    success: success.base,
    warning: warning.base,
    info: info.base,
  };
}
