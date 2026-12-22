import type {
  ColorSelectionTarget,
  ColorSwatch,
  ColorSwatchStep,
  GeneratedThemeModeColors,
  HexColor,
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
import { resolveSwatchStep } from '../../../utils/resolveSwatchStep.js';

import { createSurfaceColorDiagnosticCollector } from './createSurfaceColorDiagnosticCollector.js';
import { createSurfaceSemanticPolicy } from './createSurfaceSemanticPolicy.js';
import { resolveEmphasisStep } from './resolveEmphasisStep.js';
import { resolveRoleSemantics } from './resolveRoleSemantics.js';
import type { ThemeColorSelection } from './resolveThemeColorMapping.js';

type ResolvedSemanticColors = Record<Exclude<SemanticColorToken, 'border' | 'divider'>, HexColor> &
  Record<'border' | 'divider', string>;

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

/*** Layer role selections, then explicit token paints, over the generated tokens. */
function applyColorSelection(
  resolved: ResolvedSemanticColors,
  { roleSteps, roleSwatches, tokens }: ThemeColorSelection,
  isDark: boolean,
): ResolvedSemanticColors {
  const fill = (
    role: 'action' | 'brand',
    swatch: ColorSwatch,
    step: ColorSwatchStep | undefined,
  ) =>
    step === undefined
      ? {}
      : {
          [role]: resolveSwatchStep(swatch, step),
          [`${role}Emphasis`]: resolveSwatchStep(swatch, resolveEmphasisStep(step, isDark)),
        };
  return {
    ...resolved,
    ...fill('brand', roleSwatches.brand, roleSteps.brand),
    ...fill('action', roleSwatches.action, roleSteps.action),
    // Mapped paints are validated: only border and divider may be translucent.
    ...(tokens as Partial<ResolvedSemanticColors>),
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
  options: { base?: HexColor; hover?: HexColor; target?: ColorSelectionTarget } = {},
): RoleSemantics {
  const { collector, isDark, policy, resolved } = context;
  return resolveRoleSemantics({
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

/*** Resolve every role; action only diverges from brand when it was mapped separately. */
function resolveSemanticRoles(context: SemanticResolutionContext) {
  const { resolved } = context;
  const { roleSteps: steps, roleSwatches: swatches } = context.selection;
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
    secondary: resolveRole(context, 'secondary', {
      swatch: swatches.secondary,
      step: steps.secondary,
    }),
    accent: resolveRole(context, 'accent', { swatch: swatches.tertiary, step: steps.tertiary }),
    highlight: resolveRole(context, 'highlight', {
      swatch: swatches.quaternary,
      step: steps.quaternary,
    }),
    danger: resolveRole(context, 'danger', { swatch: swatches.danger, step: steps.danger }),
    success: resolveRole(context, 'success', { swatch: swatches.success, step: steps.success }),
    warning: resolveRole(context, 'warning', { swatch: swatches.warning, step: steps.warning }),
    info: resolveRole(context, 'info', { swatch: swatches.info, step: steps.info }),
    neutralAction: resolveRole(
      context,
      'neutral',
      { swatch: swatches.neutral, step: steps.neutral },
      { target: context.policy.neutralTarget() },
    ),
  };
}
