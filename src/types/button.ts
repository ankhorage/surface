import type React from 'react';

import type { ControlSize } from './control.js';
import type { IconSource } from './icon.js';
import type { PressableProps } from './pressable.js';
import type { SurfaceColor } from './surfaceColor.js';
import type { TextWeight } from './typography.js';

export type ButtonIconSpec = IconSource;
export type ButtonLabelWeight = Extract<TextWeight, 'semiBold' | 'bold'>;
export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'soft';
export type ButtonOrientation = 'horizontal' | 'vertical';

/*** Shared Button props before the accessible-name contract is applied. */
export interface ButtonBaseProps extends Omit<PressableProps, 'children' | 'style'> {
  children?: React.ReactNode;
  orientation?: ButtonOrientation;
  variant?: ButtonVariant;
  color?: SurfaceColor;
  size?: ControlSize;
  labelWeight?: ButtonLabelWeight;
  loading?: boolean;
  leadingIcon?: ButtonIconSpec;
  trailingIcon?: ButtonIconSpec;
  fullWidth?: boolean;
}

/*** Button with visible content, which provides its accessible name. */
type ButtonLabelledProps = ButtonBaseProps & { children: React.ReactNode };

/*** Icon-only Button, which must provide an explicit accessible name. */
type ButtonIconOnlyProps = ButtonBaseProps & { children?: undefined; accessibilityLabel: string };

export type ButtonProps = ButtonLabelledProps | ButtonIconOnlyProps;

export interface IconButtonProps extends Omit<
  PressableProps,
  'children' | 'style' | 'accessibilityLabel'
> {
  icon: IconSource;
  accessibilityLabel: string;
  variant?: ButtonVariant;
  color?: SurfaceColor;
  size?: ControlSize;
}
