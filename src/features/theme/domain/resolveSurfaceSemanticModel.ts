import type {
  ColorSelectionTarget,
  ColorSwatch,
  ColorSwatchStep,
  GeneratedThemeModeColors,
  SemanticColorReferenceMap,
  SemanticColorToken,
  ThemeColorMode,
} from '@ankhorage/color-theory';
import { createDefaultSemanticStatusSwatches } from '@ankhorage/color-theory';

import type {
  BorderSemantics,
  ContentSemantics,
  RoleSemantics,
  SurfaceColorDiagnostics,
  ThemeSemantics,
} from '../../../types/theme.js';

import { applyColorSelection } from './applyColorSelection.js';
import { createSurfaceColorDiagnosticCollector } from './createSurfaceColorDiagnosticCollector.js';
import { createSurfaceSemanticPolicy } from './createSurfaceSemanticPolicy.js';
import { resolveRoleSemantics } from './resolveRoleSemantics.js';
import type { ThemeColorSelection } from './resolveThemeColorMapping.js';

type ResolvedSemanticColors = Record<SemanticColorToken, string>;

interface SemanticResolutionContext {
  collector: ReturnType<typeof createSurfaceColorDiagnosticCollector>;
  generated: GeneratedThemeModeColors;
  isDark: boolean;
  mode: ThemeColorMode;
  policy: ReturnType<typeof createSurfaceSemanticPolicy>;
  references: SemanticColorReferenceMap;
  resolved: ResolvedSemanticColors;
  selection: ThemeColorSelection;
  statusSwatches: ReturnType<typeof createDefaultSemanticStatusSwatches>;
}

interface ResolveSurfaceSemanticModelInput {
  generated: GeneratedThemeModeColors;
  mode: ThemeColorMode;
  references: SemanticColorReferenceMap;
  resolved: ResolvedSemanticColors;
  selection: ThemeColorSelection;
}

/** Resolve the complete Surface-owned semantic model from canonical Color Theory output. */
export function resolveSurfaceSemanticModel(input: ResolveSurfaceSemanticModelInput): {
  colorDiagnostics: SurfaceColorDiagnostics;
  semantics: ThemeSemantics;
} {
  const context = createResolutionContext(input);
  const roles = resolveSemanticRoles(context);
  const neutralSwatch = context.selection.roleSwatches.neutral;
  const inverseSurface = context.isDark ? neutralSwatch[50] : neutralSwatch[900];
  const inverseContent = context.isDark ? neutralSwatch[900] : neutralSwatch[50];
  const neutral = context.policy.buildNeutral(neutralSwatch);
  const surface = context.policy.buildSurface(inverseSurface);
  const content = resolveContentSemantics(context, neutral.textSubtle, inverseContent);
  const border = resolveBorderSemantics(context, roles.brand.outline);
  context.policy.measureContent(content, surface);

  return {
    semantics: {
      neutral,
      brand: roles.brand,
      secondary: roles.secondary,
      accent: roles.accent,
      highlight: roles.highlight,
      danger: roles.danger,
      success: roles.success,
      warning: roles.warning,
      error: roles.danger,
      info: roles.info,
      surface,
      content,
      border,
      selection: {
        background: roles.brand.softBg,
        content: roles.brand.onSoftText,
        border: border.focus,
      },
      action: { primary: roles.action, neutral: roles.neutralAction, danger: roles.danger },
    },
    colorDiagnostics: {
      mode: context.mode,
      generated: context.generated,
      semanticReferences: context.references,
      statusSwatches: context.statusSwatches.diagnostics,
      selections: context.collector.selections,
      contrasts: context.collector.contrasts,
      surfaceSeparation: context.policy.measureSurfaceSeparation(surface),
    },
  };
}

/*** Apply explicit selections to the semantic tokens before any policy reads them. */
function createResolutionContext(
  input: ResolveSurfaceSemanticModelInput,
): SemanticResolutionContext {
  const { generated, mode, references, selection } = input;
  const isDark = mode === 'dark';
  const resolved = applyColorSelection(input.resolved, selection, isDark);
  const collector = createSurfaceColorDiagnosticCollector(
    selection.manual ? selection.roleSwatches.neutral : undefined,
  );
  return {
    collector,
    generated,
    isDark,
    mode,
    policy: createSurfaceSemanticPolicy(resolved, isDark, collector),
    references,
    resolved,
    selection,
    statusSwatches: createDefaultSemanticStatusSwatches(),
  };
}

/*** Keep an explicitly mapped border; otherwise select it against both surfaces. */
function resolveBorderSemantics(
  context: SemanticResolutionContext,
  focus: string,
): BorderSemantics {
  const { collector, policy, resolved, selection } = context;
  const neutralSwatch = selection.roleSwatches.neutral;
  return {
    default:
      selection.tokens.border ??
      collector.selectColor(
        'border.default',
        neutralSwatch,
        policy.neutralTarget(),
        policy.adjacentSurfaceContexts,
        policy.tiePolicy,
      ),
    subtle: resolved.border,
    strong: collector.selectColor(
      'border.strong',
      neutralSwatch,
      policy.strongNeutralTarget(),
      policy.adjacentSurfaceContexts,
      policy.tiePolicy,
    ),
    divider: resolved.divider,
    focus,
  };
}

/*** Resolve surface-relative content colors. */
function resolveContentSemantics(
  context: SemanticResolutionContext,
  subtle: string,
  inverse: string,
): ContentSemantics {
  const { collector, policy, resolved } = context;
  const { primary, secondary } = context.selection.roleSwatches;
  return {
    default: resolved.text,
    muted: resolved.textMuted,
    subtle,
    disabled: resolved.disabledText,
    icon: resolved.text,
    link: collector.selectColor(
      'content.link',
      primary,
      policy.textTarget(),
      policy.textSurfaceContexts,
      policy.tiePolicy,
    ),
    visited: collector.selectColor(
      'content.visited',
      secondary,
      policy.textTarget(),
      policy.textSurfaceContexts,
      policy.tiePolicy,
    ),
    inverse,
  };
}

/*** Resolve one role from its effective source swatch. */
function resolveRole(
  context: SemanticResolutionContext,
  id: string,
  { swatch, step }: { step: ColorSwatchStep | undefined; swatch: ColorSwatch },
  options: { base?: string; hover?: string; target?: ColorSelectionTarget } = {},
): RoleSemantics {
  const { collector, isDark, policy, resolved } = context;
  return resolveRoleSemantics({
    backdrops: policy.adjacentSurfaceContexts,
    base: options.base,
    baseStep: step,
    disabledBg: resolved.disabledBg,
    disabledText: resolved.disabledText,
    hover: options.hover,
    id,
    isDark,
    measureForeground: collector.measureForeground,
    onSurfaceText: collector.selectColor(
      `${id}.content`,
      swatch,
      policy.textTarget(),
      policy.textSurfaceContexts,
      policy.tiePolicy,
    ),
    outline: collector.selectColor(
      `${id}.outline`,
      swatch,
      options.target ?? policy.roleTarget(),
      policy.adjacentSurfaceContexts,
      policy.tiePolicy,
    ),
    selectForeground: collector.selectForeground,
    swatch,
  });
}

/*** Resolve the status roles from their effective sources. */
function resolveStatusRoles(context: SemanticResolutionContext) {
  const { rolePaints: paints, roleSteps: steps, roleSwatches: swatches } = context.selection;
  return {
    danger: resolveRole(
      context,
      'danger',
      { swatch: swatches.danger, step: steps.danger },
      { base: paints.danger },
    ),
    success: resolveRole(
      context,
      'success',
      { swatch: swatches.success, step: steps.success },
      { base: paints.success },
    ),
    warning: resolveRole(
      context,
      'warning',
      { swatch: swatches.warning, step: steps.warning },
      { base: paints.warning },
    ),
    info: resolveRole(
      context,
      'info',
      { swatch: swatches.info, step: steps.info },
      { base: paints.info },
    ),
  };
}

/*** Resolve every role; action only diverges from brand when it was mapped separately. */
function resolveSemanticRoles(context: SemanticResolutionContext) {
  const { resolved } = context;
  const { rolePaints: paints, roleSteps: steps, roleSwatches: swatches } = context.selection;
  const brandSource = { swatch: swatches.brand, step: steps.brand };
  const brand = resolveRole(context, 'brand', brandSource, {
    base: resolved.brand,
    hover: resolved.brandEmphasis,
  });
  const sharesBrand =
    resolved.action === resolved.brand &&
    resolved.actionEmphasis === resolved.brandEmphasis &&
    swatches.action === swatches.brand &&
    steps.action === steps.brand;
  const actionSource = { swatch: swatches.action, step: steps.action };
  return {
    brand,
    action: sharesBrand
      ? brand
      : resolveRole(context, 'action', actionSource, {
          base: resolved.action,
          hover: resolved.actionEmphasis,
        }),
    secondary: resolveRole(
      context,
      'secondary',
      { swatch: swatches.secondary, step: steps.secondary },
      { base: paints.secondary },
    ),
    accent: resolveRole(
      context,
      'accent',
      { swatch: swatches.tertiary, step: steps.tertiary },
      { base: paints.tertiary },
    ),
    highlight: resolveRole(
      context,
      'highlight',
      { swatch: swatches.quaternary, step: steps.quaternary },
      { base: paints.quaternary },
    ),
    ...resolveStatusRoles(context),
    neutralAction: resolveRole(
      context,
      'neutral',
      { swatch: swatches.neutral, step: steps.neutral },
      { base: paints.neutral, target: context.policy.neutralTarget() },
    ),
  };
}
