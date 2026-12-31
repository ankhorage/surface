import type { Density, DensityRecipe } from '../../types/geometry.js';
import type { SurfaceTheme } from '../../types/theme.js';

/***
 * Selects the size, spacing and radius roles of one density. Density picks tokens; it never scales
 * them, and it leaves type roles and interaction targets unchanged.
 */
export function resolveDensityRecipe(
  theme: SurfaceTheme,
  density: Density = 'comfortable',
): DensityRecipe {
  const compact = density === 'compact';
  return {
    cardPadding: compact ? theme.spacing.sm : theme.spacing.m,
    cardRadius: compact ? theme.radii.m : theme.radii.l,
    controlSize: compact ? 's' : 'm',
    fieldSize: 'm',
    groupGap: compact ? theme.spacing.sm : theme.spacing.m,
    relatedGap: theme.spacing.s,
    sectionGap: theme.spacing.l,
  };
}
