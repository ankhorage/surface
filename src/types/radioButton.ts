import type React from 'react';

import type { ControlSize } from './control.js';
import type { PressableProps } from './pressable.js';
import type { SurfaceColorValue } from './surfaceColor.js';

export interface RadioButtonProps extends Omit<
  PressableProps,
  'accessibilityRole' | 'accessibilityState' | 'children' | 'onPress'
> {
  checked?: boolean;
  children?: React.ReactNode;
  color?: SurfaceColorValue;
  defaultChecked?: boolean;
  /** Places the existing indicator beside or at the top end of structured content. */
  indicatorPlacement?: 'leading' | 'topEnd' | 'trailing';
  invalid?: boolean;
  onCheckedChange?: ((checked: boolean) => void) | undefined;
  readOnly?: boolean;
  size?: ControlSize;
}
