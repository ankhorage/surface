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

/*** Children that exclude null, undefined and boolean. This does not guarantee visible content or an accessible name (for example, an empty string or empty array). */
type ButtonVisibleChildren = Exclude<React.ReactNode, null | undefined | boolean>;

/*** Button whose children exclude null, undefined and boolean; `accessibilityLabel` stays optional. */
type ButtonLabelledProps = ButtonBaseProps & { children: ButtonVisibleChildren };

/*** Button whose children may be empty (null, undefined or boolean); an explicit accessible name is required. */
type ButtonExplicitlyLabelledProps = ButtonBaseProps & {
  children?: React.ReactNode;
  accessibilityLabel: string;
};

export type ButtonProps = ButtonLabelledProps | ButtonExplicitlyLabelledProps;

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
