import type { ColorSwatch, ColorSwatchStep, HexColor } from '@ankhorage/color-theory';

import type { RoleSemantics } from '../../../types/theme.js';
import { resolveSwatchStep } from '../../../utils/resolveSwatchStep.js';
import { SURFACE_COLOR_POLICY } from '../constants.js';

import { resolveEmphasisStep } from './resolveEmphasisStep.js';

interface ResolveRoleSemanticsInput {
  disabledBg: HexColor;
  disabledText: HexColor;
  id: string;
  isDark: boolean;
  onSurfaceText: HexColor;
  outline: HexColor;
  swatch: ColorSwatch;
  base?: HexColor;
  /** Explicitly selected swatch step; emphasis states follow it. */
  baseStep?: ColorSwatchStep;
  hover?: HexColor;
  measureForeground: (
    id: string,
    foreground: HexColor,
    background: HexColor,
    minimumContrast: number,
  ) => HexColor;
  selectForeground: (id: string, background: HexColor, minimumContrast: number) => HexColor;
}

interface RoleStateColors {
  base: HexColor;
  hover: HexColor;
  softActive: HexColor;
  softBg: HexColor;
  softHover: HexColor;
  strong: HexColor;
}

/** Resolve every filled role state together with its measured foreground. */
export function resolveRoleSemantics({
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

  return {
    ...states,
    outline,
    onSurfaceText,
    onSolidText: selectForeground(`${id}.base`, states.base, SURFACE_COLOR_POLICY.textContrast),
    onHoverText: selectForeground(`${id}.hover`, states.hover, SURFACE_COLOR_POLICY.textContrast),
    onStrongText: selectForeground(
      `${id}.strong`,
      states.strong,
      SURFACE_COLOR_POLICY.textContrast,
    ),
    onSoftText: selectForeground(`${id}.soft`, states.softBg, SURFACE_COLOR_POLICY.textContrast),
    onSoftHoverText: selectForeground(
      `${id}.softHover`,
      states.softHover,
      SURFACE_COLOR_POLICY.textContrast,
    ),
    onSoftActiveText: selectForeground(
      `${id}.softActive`,
      states.softActive,
      SURFACE_COLOR_POLICY.textContrast,
    ),
    disabledBg,
    onDisabledText: measureForeground(
      `${id}.disabled`,
      disabledText,
      disabledBg,
      SURFACE_COLOR_POLICY.disabledContrast,
    ),
  };
}

function resolveRoleStateColors(
  swatch: ColorSwatch,
  isDark: boolean,
  base?: HexColor,
  hover?: HexColor,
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
