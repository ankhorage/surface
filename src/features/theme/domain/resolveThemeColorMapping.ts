import type {
  ColorSwatch,
  ColorSwatchStep,
  GeneratedThemeSwatches,
  SemanticColorReferenceMap,
  SemanticColorToken,
} from '@ankhorage/color-theory';
import type { ThemeColorModeMapping, ThemeColorSwatchReference } from '@ankhorage/contracts';

import type { ThemeRoleSwatches } from '../../../types/theme.js';
import { resolveSwatch } from '../../../utils/resolveSwatch.js';
import { resolveSwatchPaint } from '../../../utils/resolveSwatchPaint.js';

type RoleKey = keyof ThemeRoleSwatches;

/** Effective role sources, their explicitly selected steps and paints, and token paints. */
export interface ThemeColorSelection {
  manual: boolean;
  rolePaints: Partial<Record<RoleKey, string>>;
  roleSteps: Partial<Record<RoleKey, ColorSwatchStep>>;
  roleSwatches: ThemeRoleSwatches;
  tokens: Partial<Record<SemanticColorToken, string>>;
}

/*** Translate one mode mapping into role sources and semantic token selections. */
export function resolveThemeColorMapping(
  mapping: ThemeColorModeMapping | undefined,
  generated: GeneratedThemeSwatches,
  sources: Readonly<Record<string, ColorSwatch>>,
  references: SemanticColorReferenceMap,
): ThemeColorSelection {
  const roles = mapping?.strategy === 'manual' ? { ...mapping.roles } : {};
  if (roles.danger && roles.error) {
    throw new Error("[surface] Color mapping cannot select both 'danger' and 'error'.");
  }
  const { error, ...canonical } = roles;
  const entries = Object.entries({ ...canonical, ...(error ? { danger: error } : {}) });
  const palette = createGeneratedRoleSwatches(generated, sources);
  const roleEntries = entries.filter(([target]) => Object.hasOwn(palette, target));
  const tokenEntries = entries.filter(([target]) => !Object.hasOwn(palette, target));
  const { primary } = roles;
  const overrides = [
    ...(primary
      ? [
          ['brand', primary],
          ['action', primary],
        ]
      : []),
    ...roleEntries,
    ...tokenEntries.filter(([target]) => target === 'brand' || target === 'action'),
  ] as [RoleKey, ThemeColorSwatchReference][];

  for (const [target] of tokenEntries) {
    if (!Object.hasOwn(references, target)) {
      throw new Error(`[surface] Unknown color mapping target ${JSON.stringify(target)}.`);
    }
  }

  return {
    manual: mapping?.strategy === 'manual',
    rolePaints: resolveRolePaints(overrides, sources),
    roleSteps: Object.fromEntries(overrides.map(([role, { step }]) => [role, step])),
    roleSwatches: {
      ...palette,
      ...Object.fromEntries(
        overrides.map(([role, { color }]) => [role, resolveSwatch(sources, color)]),
      ),
    },
    tokens: Object.fromEntries(
      entries.map(([target, reference]) => [
        target,
        resolveTargetPaint(target, reference, sources),
      ]),
    ),
  };
}

/*** Paint every explicitly selected role source with the alpha of its own reference. */
function resolveRolePaints(
  overrides: readonly [RoleKey, ThemeColorSwatchReference][],
  sources: Readonly<Record<string, ColorSwatch>>,
): ThemeColorSelection['rolePaints'] {
  return Object.fromEntries(
    overrides.map(([role, reference]) => [role, resolveSwatchPaint(sources, reference)]),
  );
}

/*** Give every semantic role its unmapped generated source. */
function createGeneratedRoleSwatches(
  generated: GeneratedThemeSwatches,
  sources: Readonly<Record<string, ColorSwatch>>,
): ThemeRoleSwatches {
  return {
    primary: generated.primary,
    secondary: generated.secondary ?? generated.primary,
    tertiary: generated.tertiary ?? generated.primary,
    quaternary: generated.quaternary ?? generated.primary,
    neutral: generated.neutral,
    brand: generated.primary,
    action: generated.primary,
    danger: resolveSwatch(sources, 'danger'),
    success: resolveSwatch(sources, 'success'),
    warning: resolveSwatch(sources, 'warning'),
    info: resolveSwatch(sources, 'info'),
  };
}

/*** Resolve a mapped paint; the contract requires the root backdrop `background` to be opaque. */
function resolveTargetPaint(
  target: string,
  reference: ThemeColorSwatchReference,
  sources: Readonly<Record<string, ColorSwatch>>,
): string {
  const paint = resolveSwatchPaint(sources, reference);
  if (target === 'background' && reference.alpha !== undefined && reference.alpha !== 1) {
    throw new Error(
      "[surface] The 'background' mapping is the root backdrop and must be opaque: omit alpha or use 1.",
    );
  }
  return paint;
}
