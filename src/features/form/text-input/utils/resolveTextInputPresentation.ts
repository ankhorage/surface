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
  const controlSize = resolveControlSize(theme, props.size ?? 'm');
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
    ...resolveAccessoryStyles(theme, props, controlSize.paddingVertical, heights.input),
    containerStyle: {
      alignItems: props.multiline ? 'flex-start' : 'center',
      backgroundColor: colors.backgroundColor,
      borderColor: colors.borderColor,
      borderRadius: controlSize.borderRadius,
      borderWidth: 1,
      flexDirection: 'row',
      minHeight: heights.container,
      minWidth: 0,
      opacity: colors.opacity,
      paddingHorizontal: controlSize.paddingHorizontal,
      paddingVertical: controlSize.paddingVertical,
    },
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

/***
 * Resolves both accessory slots; null means the slot takes no space. A slot spans the control's
 * vertical padding, so an accessory gets the full control height without resizing the control.
 */
function resolveAccessoryStyles(
  theme: SurfaceTheme,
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
      marginRight: theme.spacing.s,
    }),
    trailingAccessoryStyle: resolveSlot(props.trailingAccessory, props.trailingAccessoryWidth, {
      marginLeft: theme.spacing.s,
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
  const resolvedLineHeight =
    typeof lineHeight === 'number'
      ? lineHeight
      : controlSize.minHeight - controlSize.paddingVertical * 2;
  const lineCount = Math.max(numberOfLines ?? 1, 1);
  const input = multiline
    ? resolvedLineHeight * lineCount
    : controlSize.minHeight - controlSize.paddingVertical * 2;
  return {
    input,
    container: multiline ? input + controlSize.paddingVertical * 2 : controlSize.minHeight,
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
