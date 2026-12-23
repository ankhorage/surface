import type { ThemeColorSwatchReference } from '@ankhorage/contracts';

import type {
  SURFACE_COLORS,
  SURFACE_EMPHASES,
  SURFACE_PALETTE_COLORS,
  SURFACE_STATUS_COLORS,
} from '../constants/surfaceColor.js';

export type SurfacePaletteColor = (typeof SURFACE_PALETTE_COLORS)[number];
export type SurfaceStatusColor = (typeof SURFACE_STATUS_COLORS)[number];
export type SurfaceColor = (typeof SURFACE_COLORS)[number];
/** A semantic role name or an exact source swatch selection. */
export type SurfaceColorValue = SurfaceColor | ThemeColorSwatchReference;
export type SurfaceEmphasis = (typeof SURFACE_EMPHASES)[number];
