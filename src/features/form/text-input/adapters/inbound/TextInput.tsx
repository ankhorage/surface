import React from 'react';
import {
  Platform,
  TextInput as ReactNativeTextInput,
  type StyleProp,
  type TextStyle,
  View,
  type ViewStyle,
} from 'react-native';

import { resolveFocusRingStyles } from '../../../../../internal/resolvers/index.js';
import type { TextInputProps } from '../../../../../types/text-input.js';
import { useTheme } from '../../../../theme/runtime.js';
import { resolveTextInputPresentation } from '../../utils/resolveTextInputPresentation.js';

/*** Renders a token-aware text input with controlled interaction policy. */
export function TextInput(props: TextInputProps) {
  const { theme } = useTheme();
  const [focused, setFocused] = React.useState(false);
  const {
    disabled: _disabled,
    interactionPolicy = 'enabled',
    invalid: _invalid,
    leadingAccessory,
    leadingAccessoryWidth: _leadingAccessoryWidth,
    readOnly = false,
    size: _size,
    trailingAccessory,
    trailingAccessoryWidth: _trailingAccessoryWidth,
    ...nativeProps
  } = props;
  const presentation = resolveTextInputPresentation(theme, props, focused);

  return (
    <View
      style={[
        presentation.containerStyle,
        resolveFocusRingStyles(theme.semantics.border.focus, focused, Platform.OS === 'web'),
      ]}
    >
      {renderAccessory(leadingAccessory, presentation.leadingAccessoryStyle)}
      <ReactNativeTextInput
        {...nativeProps}
        editable={presentation.editable}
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
      {renderAccessory(trailingAccessory, presentation.trailingAccessoryStyle)}
    </View>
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

/*** Renders one TextInput accessory slot; a reserved empty slot holds space only. */
function renderAccessory(accessory: React.ReactNode, style: null | ViewStyle) {
  return style ? <View style={style}>{accessory}</View> : null;
}
