import type React from 'react';
import type { TextStyle, ViewStyle } from 'react-native';

import {
  resolveControlSize,
  resolveFieldState,
  resolveInputColors,
  resolveTextStyles,
} from '../../../../internal/resolvers/index.js';
import type { TextInputProps } from '../../../../types/text-input.js';
import type { SurfaceTheme } from '../../../../types/theme.js';

/*** Resolves layout, colors, and editability for one TextInput state. */
export function resolveTextInputPresentation(
  theme: SurfaceTheme,
  props: TextInputProps,
  focused: boolean,
): TextInputPresentation {
  const controlSize = resolveControlSize(theme, props.size ?? 'm', 'input');
  const disabled = props.disabled ?? false;
  const readOnly = props.readOnly ?? false;
  const fieldState = resolveFieldState({
    disabled,
    focused,
    invalid: props.invalid ?? false,
    readOnly,
  });
  const colors = resolveInputColors(theme, fieldState);
  const textStyle = resolveTextStyles(theme, { variant: controlSize.textVariant });
  const heights = resolveTextInputHeights(
    controlSize,
    props.multiline,
    props.numberOfLines,
    textStyle.lineHeight,
  );

  return {
    ...resolveAccessoryStyles(
      controlSize.iconGap,
      props,
      controlSize.paddingVertical,
      heights.input,
    ),
    containerStyle: resolveContainerStyle(controlSize, colors, heights.container, props.multiline),
    editable: props.interactionPolicy === 'passive' ? false : !disabled && !readOnly,
    inputStyle: {
      color: colors.contentColor,
      flex: 1,
      minHeight: heights.input,
      minWidth: 0,
      padding: 0,
      textAlignVertical: props.multiline ? 'top' : 'center',
    },
    numberOfLines: props.multiline ? props.numberOfLines : 1,
    placeholderColor: colors.placeholderColor,
  };
}

/*** Resolves the bordered field box around the input and its accessories. */
function resolveContainerStyle(
  controlSize: ReturnType<typeof resolveControlSize>,
  colors: ReturnType<typeof resolveInputColors>,
  minHeight: number,
  multiline: boolean | undefined,
): ViewStyle {
  return {
    alignItems: multiline ? 'flex-start' : 'center',
    backgroundColor: colors.backgroundColor,
    borderColor: colors.borderColor,
    borderRadius: controlSize.borderRadius,
    borderWidth: controlSize.borderWidth,
    flexDirection: 'row',
    minHeight,
    minWidth: 0,
    opacity: colors.opacity,
    paddingHorizontal: controlSize.paddingHorizontal,
    paddingVertical: controlSize.paddingVertical,
  };
}

/***
 * Resolves both accessory slots; null means the slot takes no space. A slot spans the control's
 * vertical padding, so an accessory gets the full control height without resizing the control.
 */
function resolveAccessoryStyles(
  gap: number,
  props: TextInputProps,
  paddingVertical: number,
  inputHeight: number,
) {
  const slotStyle: ViewStyle = {
    alignItems: 'center',
    flexShrink: 0,
    height: inputHeight + paddingVertical * 2,
    justifyContent: 'center',
    marginVertical: -paddingVertical,
  };
  const resolveSlot = (
    accessory: React.ReactNode,
    width: number | undefined,
    spacingStyle: ViewStyle,
  ): null | ViewStyle => {
    if (width !== undefined) return { ...slotStyle, ...spacingStyle, width };
    return accessory ? { ...slotStyle, ...spacingStyle } : null;
  };

  return {
    leadingAccessoryStyle: resolveSlot(props.leadingAccessory, props.leadingAccessoryWidth, {
      marginRight: gap,
    }),
    trailingAccessoryStyle: resolveSlot(props.trailingAccessory, props.trailingAccessoryWidth, {
      marginLeft: gap,
    }),
  };
}

/*** Resolves input and container heights from control typography and multiline state. */
function resolveTextInputHeights(
  controlSize: ReturnType<typeof resolveControlSize>,
  multiline: boolean | undefined,
  numberOfLines: number | undefined,
  lineHeight: TextStyle['lineHeight'],
) {
  const chrome = (controlSize.paddingVertical + controlSize.borderWidth) * 2;
  const singleLine = controlSize.minHeight - chrome;
  const resolvedLineHeight = typeof lineHeight === 'number' ? lineHeight : singleLine;
  const lineCount = Math.max(numberOfLines ?? 1, 1);
  const input = multiline ? resolvedLineHeight * lineCount : singleLine;
  return {
    input,
    container: multiline ? Math.max(controlSize.minHeight, input + chrome) : controlSize.minHeight,
  };
}

interface TextInputPresentation {
  containerStyle: ViewStyle;
  editable: boolean;
  inputStyle: TextStyle;
  leadingAccessoryStyle: null | ViewStyle;
  numberOfLines: number | undefined;
  placeholderColor: string;
  trailingAccessoryStyle: null | ViewStyle;
}
