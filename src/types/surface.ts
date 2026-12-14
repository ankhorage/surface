import type { ViewProps } from './layout.js';

export type SurfaceVariant = 'default' | 'outline' | 'raised' | 'subtle';

export interface SurfaceProps extends Omit<ViewProps, 'bg' | 'borderColor' | 'borderWidth'> {
  variant?: SurfaceVariant;
}
