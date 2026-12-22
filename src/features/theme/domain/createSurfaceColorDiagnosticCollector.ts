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
  selectColorSwatchStep,
} from '@ankhorage/color-theory';

import type {
  SurfaceColorSelectionDiagnostic,
  SurfaceContrastDiagnostic,
} from '../../../types/theme.js';

/** Collect deterministic Color Theory evidence while Surface resolves semantic colors. */
export function createSurfaceColorDiagnosticCollector(fallback?: ColorSwatch) {
  return new SurfaceColorDiagnosticCollector(fallback);
}

class SurfaceColorDiagnosticCollector {
  readonly selections: SurfaceColorSelectionDiagnostic[] = [];
  readonly contrasts: SurfaceContrastDiagnostic[] = [];

  /** Neutral swatch used when an explicitly chosen color cannot satisfy a contrast context. */
  constructor(private readonly fallback?: ColorSwatch) {}

  readonly measureForeground = (
    id: string,
    foreground: HexColor,
    background: HexColor,
    minimumContrast: number,
  ): HexColor => {
    const contrast = getContrastRatio(foreground, background);
    this.contrasts.push({
      id,
      foreground,
      background,
      contrast,
      minimumContrast,
      passes: contrast >= minimumContrast,
    });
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
    return this.selectForeground(id, context.against, context.minimumContrast);
  }

  readonly selectForeground = (
    id: string,
    background: HexColor,
    minimumContrast: number,
  ): HexColor => {
    const selected = getReadableForeground(background);
    this.contrasts.push({
      id,
      foreground: selected.foreground,
      background,
      contrast: selected.contrast,
      minimumContrast,
      passes: selected.contrast >= minimumContrast,
    });
    return selected.foreground;
  };
}
