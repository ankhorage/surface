import type React from 'react';

import type { ButtonVariant } from './buttonVariant.js';
import type { ControlSize } from './control.js';
import type { SurfaceColorValue } from './surfaceColor.js';

export interface BadgeProps {
  color?: SurfaceColorValue;
  content?: React.ReactNode;
  size?: ControlSize;
  testID?: string;
  variant?: Extract<ButtonVariant, 'outline' | 'soft' | 'solid'>;
}
