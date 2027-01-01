import type React from 'react';

import type { ButtonVariant } from './buttonVariant.js';
import type { ControlSize } from './control.js';
import type { IconSource } from './icon.js';
import type { PopoverMenuAction } from './popoverMenu.js';
import type { PressableProps } from './pressable.js';
import type { SurfaceColorValue } from './surfaceColor.js';
import type { TextWeight } from './typography.js';

export type ButtonIconSpec = IconSource;
export type ButtonLabelWeight = Extract<TextWeight, 'bold' | 'semiBold'>;
export type ButtonOrientation = 'horizontal' | 'vertical';

/*** Shared Button props before the accessible-name contract is applied. */
export interface ButtonBaseProps extends Omit<PressableProps, 'children' | 'style'> {
  children?: React.ReactNode;
  color?: SurfaceColorValue;
  fullWidth?: boolean;
  labelWeight?: ButtonLabelWeight;
  leadingIcon?: ButtonIconSpec;
  loading?: boolean;
  orientation?: ButtonOrientation;
  size?: ControlSize;
  trailingIcon?: ButtonIconSpec;
  variant?: ButtonVariant;
}

/*** Children that exclude null, undefined and boolean. This does not guarantee visible content or an accessible name (for example, an empty string or empty array). */
type ButtonVisibleChildren = Exclude<React.ReactNode, boolean | null | undefined>;

/*** Button whose children exclude null, undefined and boolean; `accessibilityLabel` stays optional. */
type ButtonLabelledProps = ButtonBaseProps & { children: ButtonVisibleChildren };

/*** Button whose children may be empty (null, undefined or boolean); an explicit accessible name is required. */
type ButtonExplicitlyLabelledProps = ButtonBaseProps & {
  accessibilityLabel: string;
  children?: React.ReactNode;
};

export type ButtonProps = ButtonExplicitlyLabelledProps | ButtonLabelledProps;

export interface IconButtonProps extends Omit<
  PressableProps,
  'accessibilityLabel' | 'children' | 'style'
> {
  accessibilityLabel: string;
  icon: IconSource;
  color?: SurfaceColorValue;
  size?: ControlSize;
  variant?: ButtonVariant;
}

interface ButtonMenuOptions {
  actions: readonly PopoverMenuAction[];
  closeOnSelect?: boolean;
  dismiss?: () => void;
}

/*** Button whose sole action is to open a menu. */
export type MenuButtonProps = ButtonProps &
  ButtonMenuOptions & {
    onPress?: never;
    trailingIcon?: never;
  };

/*** Button with separate primary action and related menu trigger. */
export type SplitButtonProps = ButtonProps &
  ButtonMenuOptions & {
    menuAccessibilityLabel: string;
    onPress: NonNullable<ButtonProps['onPress']>;
    orientation?: never;
  };
