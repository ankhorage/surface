import React from 'react';
import type { ViewStyle } from 'react-native';

import { useReservedTarget } from '../../../../../core/interaction/useReservedTarget.js';
import {
  resolveControlSize,
  resolveSelectionControlInteractionState,
  resolveSelectionControlNextChecked,
  resolveSurfaceColor,
} from '../../../../../internal/resolvers/index.js';
import { useControllableState } from '../../../../../internal/useControllableState.js';
import type { CheckboxProps } from '../../../../../types/checkbox.js';
import type { InteractionState } from '../../../../../types/interaction.js';
import type { SurfaceTheme } from '../../../../../types/theme.js';
import { View } from '../../../../layout/public.js';
import type { PressableProps } from '../../../../pressable/public.js';
import { Pressable } from '../../../../pressable/public.js';
import { useTheme } from '../../../../theme/runtime.js';
import { Text } from '../../../../typography/public.js';

/*** Renders a controlled or uncontrolled accessible checkbox. */
export function Checkbox({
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
}: CheckboxProps) {
  const { theme } = useTheme();
  const [isChecked, setChecked] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });

  return (
    <CheckboxControl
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
    </CheckboxControl>
  );
}

/*** Owns the checkbox interaction boundary around resolved selection content. */
function CheckboxControl({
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
}: CheckboxControlProps) {
  const nextChecked = resolveSelectionControlNextChecked({
    checked: isChecked,
    disabled,
    kind: 'checkbox',
    readOnly,
  });
  const reservation = useReservedTarget(Boolean(children));

  return (
    <Pressable
      {...reservation}
      {...buttonProps}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isChecked }}
      disabled={disabled}
      testID={testID}
      onPress={nextChecked === null ? undefined : () => setChecked(nextChecked)}
    >
      {(interactionState) =>
        renderCheckboxContent({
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

/*** Renders the checkbox indicator and optional label for one interaction state. */
function renderCheckboxContent(input: CheckboxContentInput) {
  const { colors, fieldState, indicatorSize, labelEmphasis } =
    resolveSelectionControlInteractionState({
      checked: input.isChecked,
      color: input.color,
      disabled: input.disabled,
      interactionState: input.interactionState,
      invalid: input.invalid,
      readOnly: input.readOnly,
      size: input.size,
      theme: input.theme,
    });
  const indicatorColor = fieldState.invalid ? 'error' : input.color;

  return (
    <View style={resolveSelectionRowStyle(colors.opacity)}>
      <View
        radius="s"
        style={resolveCheckboxIndicatorStyle(
          colors.backgroundColor,
          colors.borderColor,
          indicatorSize.checkbox,
          input.isChecked,
        )}
      >
        {input.isChecked ? (
          <Text
            emphasis={input.disabled ? 'muted' : 'inverse'}
            style={
              input.disabled
                ? undefined
                : { color: resolveSurfaceColor(input.theme, indicatorColor).onSolidText }
            }
            variant="caption"
            weight="bold"
          >
            ✓
          </Text>
        ) : null}
      </View>
      {input.children ? (
        <View flexShrink={1} ml={resolveControlSize(input.theme, input.size).iconGap}>
          <Text emphasis={labelEmphasis}>{input.children}</Text>
        </View>
      ) : null}
    </View>
  );
}

/*** Resolves the horizontal selection-control row style. */
function resolveSelectionRowStyle(opacity: number | undefined): ViewStyle {
  return { alignItems: 'center', flexDirection: 'row', opacity };
}

/*** Resolves checkbox indicator dimensions and interaction colors. */
function resolveCheckboxIndicatorStyle(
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

interface CheckboxControlProps {
  accessibilityLabel: CheckboxProps['accessibilityLabel'];
  buttonProps: PressableProps;
  children: CheckboxProps['children'];
  color: NonNullable<CheckboxProps['color']>;
  disabled: boolean;
  invalid: boolean;
  isChecked: boolean;
  readOnly: boolean;
  size: NonNullable<CheckboxProps['size']>;
  testID: CheckboxProps['testID'];
  theme: SurfaceTheme;
  setChecked: (checked: boolean) => void;
}

interface CheckboxContentInput {
  children: CheckboxProps['children'];
  color: NonNullable<CheckboxProps['color']>;
  disabled: boolean;
  interactionState: InteractionState;
  invalid: boolean;
  isChecked: boolean;
  readOnly: boolean;
  size: NonNullable<CheckboxProps['size']>;
  theme: SurfaceTheme;
}
