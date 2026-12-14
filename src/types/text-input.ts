import type React from 'react';
import type {
  TextInputProps as ReactNativeTextInputProps,
  StyleProp,
  TextStyle,
} from 'react-native';

import type { ControlSize } from './control.js';
import type { InteractionPolicy } from './interactionPolicy.js';

export interface TextInputProps extends Omit<
  ReactNativeTextInputProps,
  | 'defaultValue'
  | 'editable'
  | 'onChangeText'
  | 'placeholderTextColor'
  | 'style'
  | 'testID'
  | 'value'
> {
  defaultValue?: string;
  disabled?: boolean;
  interactionPolicy?: InteractionPolicy;
  invalid?: boolean;
  leadingAccessory?: React.ReactNode;
  onChangeText?: ((text: string) => void) | undefined;
  placeholder?: string;
  readOnly?: boolean;
  size?: ControlSize;
  style?: StyleProp<TextStyle>;
  testID?: string;
  trailingAccessory?: React.ReactNode;
  value?: string;
}
