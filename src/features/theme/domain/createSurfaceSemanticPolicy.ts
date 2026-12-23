import type {
  ColorContrastContext,
  ColorSelectionTarget,
  ColorSwatch,
  ColorSwatchTiePolicy,
  HexColor,
  SemanticColorToken,
} from '@ankhorage/color-theory';
import { parseHexColorOrThrow } from '@ankhorage/color-theory';

import type {
  ContentSemantics,
  NeutralSemantics,
  SurfaceContrastDiagnostic,
  SurfaceSemantics,
} from '../../../types/theme.js';
import { resolveEffectiveColor } from '../../../utils/resolveEffectiveColor.js';
import { SURFACE_COLOR_POLICY, SURFACE_SELECTION_TARGETS } from '../constants.js';

type ResolvedSemanticColors = Record<SemanticColorToken, string>;

interface SurfaceSemanticMeasurements {
  measureForeground: (
    id: string,
    foreground: string,
    background: string,
    minimumContrast: number,
    backdrops: readonly ColorContrastContext[],
  ) => string;
  measureSurface: (
    id: string,
    foreground: HexColor,
    background: HexColor,
    minimumContrast: number,
  ) => SurfaceContrastDiagnostic;
}

/** Create the canonical Surface policy for selecting and measuring semantic colors. */
export function createSurfaceSemanticPolicy(
  resolved: ResolvedSemanticColors,
  isDark: boolean,
  measurements: SurfaceSemanticMeasurements,
) {
  return new SurfaceSemanticPolicy(resolved, isDark, measurements);
}

class SurfaceSemanticPolicy {
  readonly adjacentSurfaceContexts: readonly ColorContrastContext[];
  readonly textSurfaceContexts: readonly ColorContrastContext[];
  readonly tiePolicy: ColorSwatchTiePolicy;

  constructor(
    private readonly resolved: ResolvedSemanticColors,
    private readonly isDark: boolean,
    private readonly measurements: SurfaceSemanticMeasurements,
  ) {
    this.adjacentSurfaceContexts = this.createSurfaceContexts(SURFACE_COLOR_POLICY.uiContrast);
    this.textSurfaceContexts = this.createSurfaceContexts(SURFACE_COLOR_POLICY.textContrast);
    this.tiePolicy = isDark ? 'lower-step' : 'higher-step';
  }

  buildNeutral(neutralSwatch: ColorSwatch): NeutralSemantics {
    return {
      bg: this.resolved.background,
      bgSubtle: this.resolved.surface,
      surface: this.resolved.surface,
      surfaceHover: this.isDark ? neutralSwatch[800] : neutralSwatch[200],
      surfaceActive: this.isDark ? neutralSwatch[700] : neutralSwatch[300],
      border: this.resolved.border,
      borderStrong: this.isDark ? neutralSwatch[600] : neutralSwatch[300],
      divider: this.resolved.divider,
      text: this.resolved.text,
      textMuted: this.resolved.textMuted,
      textSubtle: this.isDark ? neutralSwatch[300] : neutralSwatch[600],
      disabledBg: this.resolved.disabledBg,
      disabledText: this.resolved.disabledText,
    };
  }

  buildSurface(inverse: HexColor): SurfaceSemantics {
    return {
      default: this.resolved.surface,
      subtle: this.resolved.background,
      raised: this.resolved.surfaceRaised,
      sunken: this.resolved.background,
      overlay: this.resolved.surfaceRaised,
      scrim: '#0000008f',
      disabled: this.resolved.disabledBg,
      inverse,
    };
  }

  measureContent(content: ContentSemantics, surface: SurfaceSemantics): void {
    const [background] = this.textSurfaceContexts;
    const base = background ? [background] : [];
    const { textContrast, disabledContrast } = SURFACE_COLOR_POLICY;
    const levels = this.textSurfaceContexts;
    const pairs = [
      ['content.default/background', content.default, surface.sunken, textContrast, base],
      ['content.default/surface', content.default, surface.default, textContrast, base],
      ['content.muted/surface', content.muted, surface.default, textContrast, base],
      ['content.subtle/surface', content.subtle, surface.default, textContrast, base],
      ['content.disabled/disabled', content.disabled, surface.disabled, disabledContrast, levels],
      ['content.inverse/inverse', content.inverse, surface.inverse, textContrast, base],
    ] as const;
    for (const [id, foreground, fill, minimumContrast, backdrops] of pairs) {
      this.measurements.measureForeground(id, foreground, fill, minimumContrast, backdrops);
    }
  }

  measureSurfaceSeparation(surface: SurfaceSemantics): SurfaceContrastDiagnostic[] {
    return [
      this.measureSurface('surface.default', surface.default),
      this.measureSurface('surface.raised', surface.raised),
      this.measureSurface('surface.disabled', surface.disabled),
    ];
  }

  neutralTarget(): ColorSelectionTarget {
    return { lightness: this.isDark ? 0.65 : 0.55, chroma: 0.02 };
  }

  roleTarget(): ColorSelectionTarget {
    return SURFACE_SELECTION_TARGETS.role[this.isDark ? 'dark' : 'light'];
  }

  strongNeutralTarget(): ColorSelectionTarget {
    return { lightness: this.isDark ? 0.8 : 0.4, chroma: 0.02 };
  }

  textTarget(): ColorSelectionTarget {
    return SURFACE_SELECTION_TARGETS.text[this.isDark ? 'dark' : 'light'];
  }

  /** The surface level is painted over the background; both are measured as they appear. */
  private createSurfaceContexts(minimumContrast: number): readonly ColorContrastContext[] {
    const background = parseHexColorOrThrow(this.resolved.background);
    const surface = resolveEffectiveColor(this.resolved.surface, background);
    return [
      { id: 'background', against: background, minimumContrast },
      { id: 'surface', against: surface, minimumContrast },
    ];
  }

  private measureSurface(id: string, foreground: string): SurfaceContrastDiagnostic {
    const background = parseHexColorOrThrow(this.resolved.background);
    return this.measurements.measureSurface(
      id,
      resolveEffectiveColor(foreground, background),
      background,
      SURFACE_COLOR_POLICY.surfaceSeparation,
    );
  }
}
