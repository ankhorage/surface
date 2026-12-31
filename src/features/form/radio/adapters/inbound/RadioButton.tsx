import React from 'react';
import type { ViewStyle } from 'react-native';

import { useReservedTarget } from '../../../../../core/interaction/useReservedTarget.js';
import {
  resolveControlSize,
  resolveSelectionControlInteractionState,
  resolveSelectionControlNextChecked,
} from '../../../../../internal/resolvers/index.js';
import { useControllableState } from '../../../../../internal/useControllableState.js';
import type { InteractionState } from '../../../../../types/interaction.js';
import type { RadioButtonProps } from '../../../../../types/radioButton.js';
import type { SurfaceTheme } from '../../../../../types/theme.js';
import { View } from '../../../../layout/public.js';
import type { PressableProps } from '../../../../pressable/public.js';
import { Pressable } from '../../../../pressable/public.js';
import { useTheme } from '../../../../theme/runtime.js';
import { Text } from '../../../../typography/public.js';
import { isRadioTextContent } from '../../utils/isRadioTextContent.js';

/*** Renders one accessible radio button with text or structured label content. */
export function RadioButton({
  accessibilityLabel,
  checked,
  children,
  color = 'primary',
  defaultChecked = false,
  disabled = false,
  invalid = false,
  onCheckedChange,
  readOnly = false,
  size = 'm',
  testID,
  ...buttonProps
}: RadioButtonProps) {
  const { theme } = useTheme();
  const [isChecked, setChecked] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });

  return (
    <RadioControl
      accessibilityLabel={accessibilityLabel}
      buttonProps={buttonProps}
      color={color}
      disabled={disabled}
      invalid={invalid}
      isChecked={isChecked}
      readOnly={readOnly}
      setChecked={setChecked}
      size={size}
      testID={testID}
      theme={theme}
    >
      {children}
    </RadioControl>
  );
}

/*** Owns the radio interaction boundary around resolved selection content. */
function RadioControl({
  accessibilityLabel,
  buttonProps,
  children,
  color,
  disabled,
  invalid,
  isChecked,
  readOnly,
  setChecked,
  size,
  testID,
  theme,
}: RadioControlProps) {
  const nextChecked = resolveSelectionControlNextChecked({
    checked: isChecked,
    disabled,
    kind: 'radio',
    readOnly,
  });
  const reservation = useReservedTarget(Boolean(children));

  return (
    <Pressable
      {...reservation}
      {...buttonProps}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="radio"
      accessibilityState={{ checked: isChecked }}
      disabled={disabled}
      testID={testID}
      onPress={nextChecked === null ? undefined : () => setChecked(nextChecked)}
    >
      {(interactionState) =>
        renderRadioContent({
          children,
          color,
          disabled,
          interactionState,
          invalid,
          isChecked,
          readOnly,
          size,
          theme,
        })
      }
    </Pressable>
  );
}

/*** Renders the radio indicator and optional content for one interaction state. */
function renderRadioContent(input: RadioContentInput) {
  const { colors, indicatorSize, labelEmphasis } = resolveSelectionControlInteractionState({
    checked: input.isChecked,
    color: input.color,
    disabled: input.disabled,
    interactionState: input.interactionState,
    invalid: input.invalid,
    readOnly: input.readOnly,
    size: input.size,
    theme: input.theme,
  });
  const hasContent =
    input.children !== undefined && input.children !== null && input.children !== false;

  return (
    <View style={resolveSelectionRowStyle(colors.opacity)}>
      <View
        radius="full"
        style={resolveRadioIndicatorStyle(
          colors.backgroundColor,
          colors.borderColor,
          indicatorSize.radio,
          input.isChecked,
        )}
      >
        {input.isChecked ? (
          <View
            radius="full"
            style={resolveRadioDotStyle(colors.indicatorColor, indicatorSize.radioDot)}
          />
        ) : null}
      </View>
      {hasContent ? (
        <View flex={1} ml={resolveControlSize(input.theme, input.size).iconGap}>
          {isRadioTextContent(input.children) ? (
            <Text emphasis={labelEmphasis}>{input.children}</Text>
          ) : (
            input.children
          )}
        </View>
      ) : null}
    </View>
  );
}

/*** Resolves the horizontal selection-control row style. */
function resolveSelectionRowStyle(opacity: number | undefined): ViewStyle {
  return { alignItems: 'center', flexDirection: 'row', opacity };
}

/*** Resolves radio indicator dimensions and interaction colors. */
function resolveRadioIndicatorStyle(
  backgroundColor: string,
  borderColor: string,
  size: number,
  checked: boolean,
): ViewStyle {
  return {
    alignItems: 'center',
    backgroundColor,
    borderColor,
    borderWidth: checked ? 2 : 1,
    height: size,
    justifyContent: 'center',
    width: size,
  };
}

/*** Resolves the checked radio dot style. */
function resolveRadioDotStyle(backgroundColor: string, size: number): ViewStyle {
  return { backgroundColor, height: size, width: size };
}

interface RadioControlProps {
  accessibilityLabel: RadioButtonProps['accessibilityLabel'];
  buttonProps: PressableProps;
  children: RadioButtonProps['children'];
  color: NonNullable<RadioButtonProps['color']>;
  disabled: boolean;
  invalid: boolean;
  isChecked: boolean;
  readOnly: boolean;
  size: NonNullable<RadioButtonProps['size']>;
  testID: RadioButtonProps['testID'];
  theme: SurfaceTheme;
  setChecked: (checked: boolean) => void;
}

interface RadioContentInput {
  children: RadioButtonProps['children'];
  color: NonNullable<RadioButtonProps['color']>;
  disabled: boolean;
  interactionState: InteractionState;
  invalid: boolean;
  isChecked: boolean;
  readOnly: boolean;
  size: NonNullable<RadioButtonProps['size']>;
  theme: SurfaceTheme;
}
