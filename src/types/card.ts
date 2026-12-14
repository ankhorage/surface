import type React from 'react';

import type { SurfaceProps, SurfaceVariant } from './surface.js';

export interface CardProps extends Omit<SurfaceProps, 'children' | 'variant'> {
  children?: React.ReactNode;
  disabled?: boolean;
  onPress?: (() => void) | undefined;
  testID?: string;
  variant?: SurfaceVariant;
}
