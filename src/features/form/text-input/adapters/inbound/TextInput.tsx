import React from 'react';
import { TextInput as ReactNativeTextInput, type StyleProp, type TextStyle } from 'react-native';

import type { FieldFrameProps } from '../../../../../types/field-frame.js';
import type { TextInputProps } from '../../../../../types/text-input.js';
import { useTheme } from '../../../../theme/runtime.js';
import { resolveTextInputPresentation } from '../../utils/resolveTextInputPresentation.js';

import { FieldFrame } from './FieldFrame.js';

/*** Renders a token-aware text input with controlled interaction policy. */
export function TextInput(props: TextInputProps) {
  const { theme } = useTheme();
  const [focused, setFocused] = React.useState(false);
  const {
    disabled: _disabled,
    interactionPolicy = 'enabled',
    invalid: _invalid,
    leadingAccessory: _leadingAccessory,
    leadingAccessoryWidth: _leadingAccessoryWidth,
    readOnly = false,
    size: _size,
    trailingAccessory: _trailingAccessory,
    trailingAccessoryWidth: _trailingAccessoryWidth,
    ...nativeProps
  } = props;
  const presentation = resolveTextInputPresentation(theme, props, focused);

  return (
    <FieldFrame {...resolveFrameProps(props, focused)}>
      <ReactNativeTextInput
        {...nativeProps}
        editable={interactionPolicy !== 'passive' && !props.disabled && !readOnly}
        numberOfLines={presentation.numberOfLines}
        placeholderTextColor={presentation.placeholderColor}
        readOnly={readOnly}
        style={resolveInputStyle(presentation.inputStyle, nativeProps.multiline, nativeProps.style)}
        onBlur={(event) => {
          setFocused(false);
          nativeProps.onBlur?.(event);
        }}
        onChangeText={(nextValue) => {
          if (interactionPolicy !== 'passive') nativeProps.onChangeText?.(nextValue);
        }}
        onFocus={(event) => {
          setFocused(true);
          nativeProps.onFocus?.(event);
        }}
      />
    </FieldFrame>
  );
}

const multilineInputStyle: TextStyle = { textAlignVertical: 'top' };

/*** Resolves TextInput style composition including canonical multiline alignment. */
function resolveInputStyle(
  presentationStyle: StyleProp<TextStyle>,
  multiline: boolean | undefined,
  style: StyleProp<TextStyle>,
): StyleProp<TextStyle> {
  return [presentationStyle, multiline ? multilineInputStyle : undefined, style];
}

/*** Selects frame presentation props without forwarding native input props. */
function resolveFrameProps(
  props: TextInputProps,
  focused: boolean,
): Omit<FieldFrameProps, 'children'> {
  return {
    disabled: props.disabled,
    focused,
    invalid: props.invalid,
    leadingAccessory: props.leadingAccessory,
    leadingAccessoryWidth: props.leadingAccessoryWidth,
    multiline: props.multiline,
    numberOfLines: props.numberOfLines,
    readOnly: props.readOnly,
    size: props.size,
    trailingAccessory: props.trailingAccessory,
    trailingAccessoryWidth: props.trailingAccessoryWidth,
  };
}
