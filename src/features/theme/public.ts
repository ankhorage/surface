export { resolveSurfaceColor } from '../../internal/resolvers/resolveSurfaceColor.js';
export { resolveTextColor } from '../../internal/resolvers/resolveTextColor.js';
export type { SurfaceColor, SurfaceColorValue, SurfaceEmphasis } from '../../types/surfaceColor.js';
export type {
  ActionSemantics,
  BorderSemantics,
  ContentSemantics,
  FontWeight,
  NeutralSemantics,
  RoleSemantics,
  SelectionSemantics,
  SurfaceColorDiagnostics,
  SurfaceColorSelectionDiagnostic,
  SurfaceContrastDiagnostic,
  SurfaceSemantics,
  SurfaceTheme,
  ThemeMode,
  ThemeRoleSwatches,
  ThemeSemantics,
  ThemeTokens,
} from '../../types/theme.js';
export { isSwatchReference } from '../../utils/isSwatchReference.js';
export { createTheme } from './application/use-cases/createTheme.js';
