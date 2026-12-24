export type { ResolvedInteractiveColors } from '../../internal/resolvers/resolveInteractiveColors.js';
export { resolveButtonColors } from '../../internal/resolvers/resolveInteractiveColors.js';
export { resolveSurfaceColor } from '../../internal/resolvers/resolveSurfaceColor.js';
export { resolveTextColor } from '../../internal/resolvers/resolveTextColor.js';
export type { ButtonVariant } from '../../types/buttonVariant.js';
export type { InteractionState } from '../../types/interaction.js';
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
