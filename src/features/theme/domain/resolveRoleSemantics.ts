import type {
  ColorContrastContext,
  ColorSwatch,
  ColorSwatchStep,
  HexColor,
} from '@ankhorage/color-theory';

import type { RoleSemantics } from '../../../types/theme.js';
import { resolveSwatchStep } from '../../../utils/resolveSwatchStep.js';
import { SURFACE_COLOR_POLICY } from '../constants.js';

import { resolveEmphasisStep } from './resolveEmphasisStep.js';

interface ResolveRoleSemanticsInput {
  /** Effective surface levels a translucent fill can be painted over. */
  backdrops: readonly Pick<ColorContrastContext, 'against' | 'id'>[];
  disabledBg: string;
  disabledText: string;
  id: string;
  isDark: boolean;
  onSurfaceText: HexColor;
  outline: HexColor;
  swatch: ColorSwatch;
  base?: string;
  /** Explicitly selected swatch step; emphasis states follow it. */
  baseStep?: ColorSwatchStep;
  hover?: string;
  measureForeground: (
    id: string,
    foreground: string,
    background: string,
    minimumContrast: number,
    backdrops: ResolveRoleSemanticsInput['backdrops'],
  ) => string;
  selectForeground: (
    id: string,
    background: string,
    minimumContrast: number,
    backdrops: ResolveRoleSemanticsInput['backdrops'],
  ) => HexColor;
}

interface RoleStateColors {
  base: string;
  hover: string;
  softActive: HexColor;
  softBg: HexColor;
  softHover: HexColor;
  strong: HexColor;
}

/** Resolve every filled role state together with its measured foreground. */
export function resolveRoleSemantics({
  backdrops,
  base,
  baseStep,
  disabledBg,
  disabledText,
  hover,
  id,
  isDark,
  measureForeground,
  onSurfaceText,
  outline,
  selectForeground,
  swatch,
}: ResolveRoleSemanticsInput): RoleSemantics {
  const states = resolveRoleStateColors(swatch, isDark, base, hover, baseStep);
  const onFill = (state: string, fill: string) =>
    selectForeground(`${id}.${state}`, fill, SURFACE_COLOR_POLICY.textContrast, backdrops);

  return {
    ...states,
    outline,
    onSurfaceText,
    onSolidText: onFill('base', states.base),
    onHoverText: onFill('hover', states.hover),
    onStrongText: onFill('strong', states.strong),
    onSoftText: onFill('soft', states.softBg),
    onSoftHoverText: onFill('softHover', states.softHover),
    onSoftActiveText: onFill('softActive', states.softActive),
    disabledBg,
    onDisabledText: measureForeground(
      `${id}.disabled`,
      disabledText,
      disabledBg,
      SURFACE_COLOR_POLICY.disabledContrast,
      backdrops,
    ),
  };
}

function resolveRoleStateColors(
  swatch: ColorSwatch,
  isDark: boolean,
  base?: string,
  hover?: string,
  baseStep?: ColorSwatchStep,
): RoleStateColors {
  const emphasis = resolveEmphasisStep(baseStep ?? 500, isDark);
  const defaultStrong = isDark ? 300 : 700;
  const furthest = isDark ? emphasis < defaultStrong : emphasis > defaultStrong;
  const strongStep = baseStep !== undefined && furthest ? emphasis : defaultStrong;
  return {
    base: base ?? swatch[baseStep ?? 500],
    hover: hover ?? resolveSwatchStep(swatch, emphasis),
    strong: resolveSwatchStep(swatch, strongStep),
    softBg: isDark ? swatch[900] : swatch[100],
    softHover: isDark ? swatch[800] : swatch[200],
    softActive: isDark ? swatch[700] : swatch[300],
  };
}
