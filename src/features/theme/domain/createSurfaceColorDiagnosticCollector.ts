import type {
  ColorContrastContext,
  ColorSelectionTarget,
  ColorSwatch,
  ColorSwatchTiePolicy,
  HexColor,
} from '@ankhorage/color-theory';
import {
  getContrastRatio,
  getReadableForeground,
  parseHexColorOrThrow,
  selectColorSwatchStep,
} from '@ankhorage/color-theory';

import type {
  SurfaceColorSelectionDiagnostic,
  SurfaceContrastDiagnostic,
} from '../../../types/theme.js';
import { isTranslucentPaint } from '../../../utils/isTranslucentPaint.js';
import { resolveEffectiveColor } from '../../../utils/resolveEffectiveColor.js';

type Backdrops = readonly Pick<ColorContrastContext, 'against' | 'id'>[];

/** Collect deterministic Color Theory evidence while Surface resolves semantic colors. */
export function createSurfaceColorDiagnosticCollector(fallback?: ColorSwatch) {
  return new SurfaceColorDiagnosticCollector(fallback);
}

class SurfaceColorDiagnosticCollector {
  readonly selections: SurfaceColorSelectionDiagnostic[] = [];
  readonly contrasts: SurfaceContrastDiagnostic[] = [];

  /** Neutral swatch used when an explicitly chosen color cannot satisfy a contrast context. */
  constructor(private readonly fallback?: ColorSwatch) {}

  /** A translucent background is measured once per backdrop it can be painted over. */
  readonly measureForeground = (
    id: string,
    foreground: string,
    background: string,
    minimumContrast: number,
    backdrops: Backdrops,
  ): string => {
    for (const fill of resolveFills(id, background, backdrops)) {
      const effective = resolveEffectiveColor(foreground, fill.color);
      const contrast = getContrastRatio(effective, fill.color);
      this.contrasts.push({
        id: fill.id,
        foreground: effective,
        background: fill.color,
        contrast,
        minimumContrast,
        passes: contrast >= minimumContrast,
      });
    }
    return foreground;
  };

  readonly measureSurface = (
    id: string,
    foreground: HexColor,
    background: HexColor,
    minimumContrast: number,
  ): SurfaceContrastDiagnostic => {
    const contrast = getContrastRatio(foreground, background);
    return {
      id,
      foreground,
      background,
      contrast,
      minimumContrast,
      passes: contrast >= minimumContrast,
    };
  };

  readonly selectColor = (
    id: string,
    swatch: ColorSwatch,
    target: ColorSelectionTarget,
    contexts: readonly ColorContrastContext[],
    tiePolicy: ColorSwatchTiePolicy,
  ): HexColor => {
    const result = selectColorSwatchStep(swatch, target, contexts, tiePolicy);
    this.selections.push({ id, result });
    if (result.selected) return result.selected.hex;
    if (!this.fallback) {
      throw new Error(`[surface] No '${id}' swatch step satisfies the required contrast.`);
    }
    return this.selectFallbackColor(
      this.fallback,
      `${id}.neutralFallback`,
      target,
      contexts,
      tiePolicy,
    );
  };

  /*** Select from the neutral swatch, then from readable black or white. */
  private selectFallbackColor(
    fallback: ColorSwatch,
    id: string,
    target: ColorSelectionTarget,
    contexts: readonly ColorContrastContext[],
    tiePolicy: ColorSwatchTiePolicy,
  ): HexColor {
    const result = selectColorSwatchStep(fallback, target, contexts, tiePolicy);
    this.selections.push({ id, result });
    const [context] = contexts;
    if (result.selected || !context) return result.selected?.hex ?? fallback[500];
    return this.selectForeground(id, context.against, context.minimumContrast, []);
  }

  /** One foreground serves every backdrop: the readable candidate with the best worst case. */
  readonly selectForeground = (
    id: string,
    background: string,
    minimumContrast: number,
    backdrops: Backdrops,
  ): HexColor => {
    const fills = resolveFills(id, background, backdrops);
    const worstCase = (color: HexColor) =>
      Math.min(...fills.map((fill) => getContrastRatio(color, fill.color)));
    const foreground = fills
      .map((fill) => getReadableForeground(fill.color).foreground)
      .reduce((best, candidate) => (worstCase(candidate) > worstCase(best) ? candidate : best));
    this.measureForeground(id, foreground, background, minimumContrast, backdrops);
    return foreground;
  };
}

/*** List the opaque colors one fill can show, identified by backdrop when it is translucent. */
function resolveFills(id: string, background: string, backdrops: Backdrops) {
  if (!isTranslucentPaint(background)) return [{ id, color: parseHexColorOrThrow(background) }];
  return backdrops.map((backdrop) => ({
    id: `${id}@${backdrop.id}`,
    color: resolveEffectiveColor(background, backdrop.against),
  }));
}
