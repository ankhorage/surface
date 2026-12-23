import type {
  ColorContrastContext,
  ColorSelectionTarget,
  ColorSwatch,
  ColorSwatchTiePolicy,
  HexColor,
} from '@ankhorage/color-theory';
import { parseHexColorOrThrow, selectColorSwatchStep } from '@ankhorage/color-theory';

import type {
  BorderSemantics,
  ContentSemantics,
  NeutralSemantics,
  RoleSemantics,
  SurfaceSemantics,
  SurfaceTheme,
  ThemeSemantics,
} from '../../../types/theme.js';
import { isTranslucentPaint } from '../../../utils/isTranslucentPaint.js';
import { SURFACE_COLOR_POLICY } from '../constants.js';

import { createSurfaceColorDiagnosticCollector } from './createSurfaceColorDiagnosticCollector.js';
import { resolveInverseSurface } from './resolveInverseSurface.js';

type Collector = ReturnType<typeof createSurfaceColorDiagnosticCollector>;

interface InverseSelection {
  borderTarget: ColorSelectionTarget;
  collector: Collector;
  contexts: readonly ColorContrastContext[];
  mutedTarget: ColorSelectionTarget;
  neutral: ColorSwatch;
  subtleTarget: ColorSelectionTarget;
  textTarget: ColorSelectionTarget;
  tiePolicy: ColorSwatchTiePolicy;
}

/*** Project normal canonical theme semantics onto the opposite surface polarity. */
export function projectInvertedTheme(theme: SurfaceTheme): SurfaceTheme {
  const manual = theme.config.colors?.mapping[theme.colorDiagnostics.mode].strategy === 'manual';
  const collector = createSurfaceColorDiagnosticCollector(
    manual ? theme.roleSwatches.neutral : undefined,
  );
  const lightSurface = theme.colorDiagnostics.mode === 'dark';
  const { neutral } = theme.roleSwatches;
  const { surface, surfaceSeparation } = resolveInverseSurface(theme, lightSurface, collector);
  const selection = createInverseSelection(collector, surface, neutral, lightSurface);
  const content = resolveInverseContent(theme, selection);
  const border = resolveInverseBorder(theme, selection);
  const roles = resolveInverseRoles(theme, selection);
  const { action, neutralAction, ...semanticRoles } = roles;
  const semantics: ThemeSemantics = {
    ...theme.semantics,
    neutral: resolveInverseNeutral(theme, surface, content, border, neutral, lightSurface),
    surface,
    content,
    border,
    ...semanticRoles,
    error: roles.danger,
    selection: {
      background: roles.brand.softBg,
      content: roles.brand.onSoftText,
      border: border.focus,
    },
    action: { primary: action, neutral: neutralAction, danger: roles.danger },
  };

  return {
    ...theme,
    inverted: true,
    semantics,
    colors: {
      ...theme.colors,
      background: surface.sunken,
      surface: surface.default,
      text: content.default,
      textSecondary: content.muted,
      border: border.default,
    },
    colorDiagnostics: {
      ...theme.colorDiagnostics,
      selections: [...theme.colorDiagnostics.selections, ...collector.selections],
      contrasts: [...theme.colorDiagnostics.contrasts, ...collector.contrasts],
      surfaceSeparation,
    },
  };
}

/*** Select swatch steps against both inverse surface levels. */
function createInverseSelection(
  collector: Collector,
  surface: SurfaceSemantics,
  neutral: ColorSwatch,
  lightSurface: boolean,
): InverseSelection {
  return {
    collector,
    neutral,
    contexts: [
      {
        id: 'inverse-surface',
        against: parseHexColorOrThrow(surface.default),
        minimumContrast: SURFACE_COLOR_POLICY.textContrast,
      },
      {
        id: 'inverse-subtle',
        against: parseHexColorOrThrow(surface.subtle),
        minimumContrast: SURFACE_COLOR_POLICY.textContrast,
      },
      {
        id: 'inverse-sunken',
        against: parseHexColorOrThrow(surface.sunken),
        minimumContrast: SURFACE_COLOR_POLICY.textContrast,
      },
    ],
    tiePolicy: lightSurface ? 'higher-step' : 'lower-step',
    textTarget: { lightness: lightSurface ? 0.2 : 0.9, chroma: 0.02 },
    mutedTarget: { lightness: lightSurface ? 0.35 : 0.75, chroma: 0.02 },
    subtleTarget: { lightness: lightSurface ? 0.4 : 0.7, chroma: 0.02 },
    borderTarget: { lightness: lightSurface ? 0.45 : 0.65, chroma: 0.02 },
  };
}

/*** Resolve all surface-relative content colors against inverse backgrounds. */
function resolveInverseContent(theme: SurfaceTheme, selection: InverseSelection): ContentSemantics {
  const { neutral, primary, secondary } = theme.roleSwatches;
  return {
    default: selectText('content.default', neutral, selection.textTarget, selection),
    muted: selectText('content.muted', neutral, selection.mutedTarget, selection),
    subtle: selectText('content.subtle', neutral, selection.subtleTarget, selection),
    disabled: selectText(
      'content.disabled',
      neutral,
      selection.subtleTarget,
      selection,
      SURFACE_COLOR_POLICY.disabledContrast,
    ),
    icon: selectText('content.icon', neutral, selection.textTarget, selection),
    link: selectText('content.link', primary, selection.textTarget, selection),
    visited: selectText('content.visited', secondary, selection.textTarget, selection),
    inverse: theme.semantics.content.default,
  };
}

/*** Resolve separators and focus chrome against inverse backgrounds. */
function resolveInverseBorder(theme: SurfaceTheme, selection: InverseSelection): BorderSemantics {
  const { neutral } = theme.roleSwatches;
  const outline = selection.borderTarget;
  return {
    default: selectOutline('border.default', neutral, outline, selection),
    subtle: selectOutline('border.subtle', neutral, outline, selection),
    strong: selectOutline('border.strong', neutral, outline, selection),
    divider: selectOutline('border.divider', neutral, outline, selection),
    focus: selectOutline(
      'border.focus',
      theme.roleSwatches.primary,
      selection.textTarget,
      selection,
    ),
  };
}

/*** Project only surface-relative role fields and preserve self-owned color pairs. */
function resolveInverseRoles(theme: SurfaceTheme, selection: InverseSelection) {
  const { roleSwatches, semantics } = theme;
  const brand = projectRole('brand', semantics.brand, roleSwatches.brand, selection);
  return {
    brand,
    action:
      semantics.action.primary === semantics.brand
        ? brand
        : projectRole('action', semantics.action.primary, roleSwatches.action, selection),
    secondary: projectRole('secondary', semantics.secondary, roleSwatches.secondary, selection),
    accent: projectRole('accent', semantics.accent, roleSwatches.tertiary, selection),
    highlight: projectRole('highlight', semantics.highlight, roleSwatches.quaternary, selection),
    danger: projectRole('danger', semantics.danger, roleSwatches.danger, selection),
    success: projectRole('success', semantics.success, roleSwatches.success, selection),
    warning: projectRole('warning', semantics.warning, roleSwatches.warning, selection),
    info: projectRole('info', semantics.info, roleSwatches.info, selection),
    neutralAction: projectRole(
      'neutral',
      semantics.action.neutral,
      roleSwatches.neutral,
      selection,
    ),
  };
}

/*** Keep self-contained role pairs intact while selecting inverse-safe surface-relative colors. */
function projectRole(
  id: string,
  role: RoleSemantics,
  swatch: ColorSwatch,
  selection: InverseSelection,
): RoleSemantics {
  return {
    ...role,
    ...projectTranslucentPairs(id, role, selection),
    onSurfaceText: selectText(`${id}.onSurfaceText`, swatch, selection.textTarget, selection),
    outline: selectOutline(`${id}.outline`, swatch, selection.borderTarget, selection),
  };
}

/*** Re-measure translucent fills, whose readability depends on the inverse surfaces below. */
function projectTranslucentPairs(id: string, role: RoleSemantics, selection: InverseSelection) {
  const { collector, contexts } = selection;
  const onFill = (state: string, fill: string, current: string) =>
    isTranslucentPaint(fill)
      ? collector.selectForeground(
          `inverse.${id}.${state}`,
          fill,
          SURFACE_COLOR_POLICY.textContrast,
          contexts,
        )
      : current;
  if (isTranslucentPaint(role.disabledBg) || isTranslucentPaint(role.onDisabledText)) {
    collector.measureForeground(
      `inverse.${id}.disabled`,
      role.onDisabledText,
      role.disabledBg,
      SURFACE_COLOR_POLICY.disabledContrast,
      contexts,
    );
  }
  return {
    onSolidText: onFill('base', role.base, role.onSolidText),
    onHoverText: onFill('hover', role.hover, role.onHoverText),
  };
}

/*** Keep direct neutral semantic reads aligned with active surface polarity. */
function resolveInverseNeutral(
  theme: SurfaceTheme,
  surface: SurfaceSemantics,
  content: ContentSemantics,
  border: BorderSemantics,
  swatch: ColorSwatch,
  lightSurface: boolean,
): NeutralSemantics {
  return {
    ...theme.semantics.neutral,
    bg: surface.sunken,
    bgSubtle: surface.subtle,
    surface: surface.default,
    surfaceHover: lightSurface ? swatch[200] : swatch[700],
    surfaceActive: lightSurface ? swatch[300] : swatch[600],
    border: border.default,
    borderStrong: border.strong,
    divider: border.divider,
    text: content.default,
    textMuted: content.muted,
    textSubtle: content.subtle,
    disabledBg: surface.disabled,
    disabledText: content.disabled,
  };
}

/*** Select and measure inverse-surface text through Color Theory. */
function selectText(
  id: string,
  swatch: ColorSwatch,
  target: ColorSelectionTarget,
  selection: InverseSelection,
  minimumContrast: number = SURFACE_COLOR_POLICY.textContrast,
): HexColor {
  const contexts = selection.contexts.map((context) => ({ ...context, minimumContrast }));
  const color = selectInverseColor(id, swatch, target, contexts, selection);
  for (const context of contexts) {
    selection.collector.measureForeground(
      `inverse.${id}/${context.id}`,
      color,
      context.against,
      minimumContrast,
      contexts,
    );
  }
  return color;
}

/*** Select inverse-surface outlines with the UI contrast policy. */
function selectOutline(
  id: string,
  swatch: ColorSwatch,
  target: ColorSelectionTarget,
  selection: InverseSelection,
): HexColor {
  const contexts = selection.contexts.map((context) => ({
    ...context,
    minimumContrast: SURFACE_COLOR_POLICY.uiContrast,
  }));
  const color = selectInverseColor(id, swatch, target, contexts, selection);
  for (const context of contexts) {
    selection.collector.measureForeground(
      `inverse.${id}/${context.id}`,
      color,
      context.against,
      SURFACE_COLOR_POLICY.uiContrast,
      contexts,
    );
  }
  return color;
}

/*** Keep inverse contrast safe when a chromatic swatch cannot meet the policy. */
function selectInverseColor(
  id: string,
  swatch: ColorSwatch,
  target: ColorSelectionTarget,
  contexts: readonly ColorContrastContext[],
  selection: InverseSelection,
): HexColor {
  const result = selectColorSwatchStep(swatch, target, contexts, selection.tiePolicy);
  selection.collector.selections.push({ id: `inverse.${id}`, result });
  return (
    result.selected?.hex ??
    selection.collector.selectColor(
      `inverse.${id}.neutralFallback`,
      selection.neutral,
      target,
      contexts,
      selection.tiePolicy,
    )
  );
}
