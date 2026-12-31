import { getBreakpointFromWidth } from '../../core/responsive/getBreakpointFromWidth.js';
import type { SurfaceTheme } from '../../types/theme.js';

/*** Resolves the page inline gutter for the actually available page or container width. */
export function resolvePageGutter(theme: SurfaceTheme, availableWidth: number): number {
  const breakpoint = getBreakpointFromWidth(availableWidth);
  if (breakpoint === 'base' || breakpoint === 'sm') return theme.spacing.m;
  return breakpoint === 'md' ? theme.spacing.l : theme.spacing.xl;
}
