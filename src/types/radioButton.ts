import type React from 'react';

import type { ControlSize } from './control.js';
import type { PressableProps } from './pressable.js';
import type { SurfaceColorValue } from './surfaceColor.js';

export interface RadioButtonProps extends Omit<
  PressableProps,
  'accessibilityRole' | 'accessibilityState' | 'children' | 'onPress' | 'style'
> {
  checked?: boolean;
  children?: React.ReactNode;
  color?: SurfaceColorValue;
  defaultChecked?: boolean;
  /** Places the existing indicator before or after structured content. */
  indicatorPlacement?: 'leading' | 'trailing';
  invalid?: boolean;
  onCheckedChange?: ((checked: boolean) => void) | undefined;
  readOnly?: boolean;
  size?: ControlSize;
}
