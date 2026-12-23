import { parseHexColorOrThrow } from '@ankhorage/color-theory';
import type { ThemeColorSwatchReference } from '@ankhorage/contracts';

import { SURFACE_COLOR_POLICY, SURFACE_SELECTION_TARGETS } from '../../features/theme/constants.js';
import { createSurfaceColorDiagnosticCollector } from '../../features/theme/domain/createSurfaceColorDiagnosticCollector.js';
import { resolveRoleSemantics } from '../../features/theme/domain/resolveRoleSemantics.js';
import type { RoleSemantics, SurfaceTheme } from '../../types/theme.js';
import { resolveEffectiveColor } from '../../utils/resolveEffectiveColor.js';
import { resolveSwatch } from '../../utils/resolveSwatch.js';
import { resolveSwatchPaint } from '../../utils/resolveSwatchPaint.js';

/*** Derive full role semantics for an exact swatch selection against the active surfaces. */
export function resolveSwatchRole(
  theme: SurfaceTheme,
  reference: ThemeColorSwatchReference,
): RoleSemantics {
  const base = resolveSwatchPaint(theme.colorSwatches, reference);
  const swatch = resolveSwatch(theme.colorSwatches, reference.color);
  const collector = createSurfaceColorDiagnosticCollector(theme.roleSwatches.neutral);
  // Fills follow the color mode; surface-relative colors follow the rendered polarity.
  const darkMode = theme.colorDiagnostics.mode === 'dark';
  const darkSurface = darkMode !== Boolean(theme.inverted);
  const { role: roleTargets, text: textTargets } = SURFACE_SELECTION_TARGETS;
  const targets = darkSurface
    ? { role: roleTargets.dark, text: textTargets.dark }
    : { role: roleTargets.light, text: textTargets.light };
  const tiePolicy = darkSurface ? 'lower-step' : 'higher-step';
  const contexts = (minimumContrast: number) => surfaceContexts(theme, minimumContrast);
  return resolveRoleSemantics({
    backdrops: contexts(SURFACE_COLOR_POLICY.uiContrast),
    base,
    baseStep: reference.step,
    disabledBg: theme.semantics.neutral.disabledBg,
    disabledText: theme.semantics.neutral.disabledText,
    id: reference.color,
    isDark: darkMode,
    measureForeground: collector.measureForeground,
    onSurfaceText: collector.selectColor(
      `${reference.color}.content`,
      swatch,
      targets.text,
      contexts(SURFACE_COLOR_POLICY.textContrast),
      tiePolicy,
    ),
    outline: collector.selectColor(
      `${reference.color}.outline`,
      swatch,
      targets.role,
      contexts(SURFACE_COLOR_POLICY.uiContrast),
      tiePolicy,
    ),
    selectForeground: collector.selectForeground,
    swatch,
  });
}

/*** Measure against both active surface levels of the rendered theme. */
function surfaceContexts(theme: SurfaceTheme, minimumContrast: number) {
  const { neutral, surface } = theme.semantics;
  const background = parseHexColorOrThrow(neutral.bg);
  return [
    { id: 'surface', against: resolveEffectiveColor(surface.default, background), minimumContrast },
    { id: 'background', against: background, minimumContrast },
  ];
}
