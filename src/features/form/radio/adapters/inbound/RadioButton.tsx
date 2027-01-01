import React from 'react';
import type { Pressable as NativePressable, ViewStyle } from 'react-native';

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
export const RadioButton: React.ForwardRefExoticComponent<
  RadioButtonProps & React.RefAttributes<React.ElementRef<typeof NativePressable>>
> = React.forwardRef<React.ElementRef<typeof NativePressable>, RadioButtonProps>(
  function RadioButton(
    {
      accessibilityLabel,
      checked,
      children,
      color = 'primary',
      defaultChecked = false,
      disabled = false,
      invalid = false,
      indicatorPlacement = 'leading',
      onCheckedChange,
      readOnly = false,
      size = 'm',
      testID,
      ...buttonProps
    },
    ref,
  ) {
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
        controlRef={ref}
        disabled={disabled}
        indicatorPlacement={indicatorPlacement}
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
  },
);

/*** Owns the radio interaction boundary around resolved selection content. */
function RadioControl({
  accessibilityLabel,
  buttonProps,
  children,
  color,
  disabled,
  invalid,
  indicatorPlacement,
  isChecked,
  readOnly,
  setChecked,
  size,
  testID,
  theme,
  controlRef,
}: RadioControlProps) {
  const onPress = resolveRadioPress(isChecked, disabled, readOnly, setChecked);
  return (
    <Pressable
      {...useReservedTarget(Boolean(children))}
      ref={controlRef}
      {...buttonProps}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="radio"
      accessibilityState={{ checked: isChecked }}
      disabled={disabled}
      testID={testID}
      onPress={onPress}
    >
      {(interactionState) =>
        renderRadioContent({
          children,
          color,
          disabled,
          interactionState,
          invalid,
          indicatorPlacement,
          isChecked,
          readOnly,
          size,
          theme,
        })
      }
    </Pressable>
  );
}

/*** Resolves an enabled radio press without changing the shared selection policy. */
function resolveRadioPress(
  checked: boolean,
  disabled: boolean,
  readOnly: boolean,
  setChecked: (checked: boolean) => void,
) {
  const nextChecked = resolveSelectionControlNextChecked({
    checked,
    disabled,
    kind: 'radio',
    readOnly,
  });
  return nextChecked === null ? undefined : () => setChecked(nextChecked);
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
  const indicator = renderRadioIndicator(
    colors,
    indicatorSize.radio,
    indicatorSize.radioDot,
    input.isChecked,
  );

  return (
    <View style={resolveSelectionRowStyle(colors.opacity)}>
      {input.indicatorPlacement === 'leading' ? indicator : null}
      {hasContent ? (
        <View flex={1} style={resolveRadioContentGap(input)}>
          {isRadioTextContent(input.children) ? (
            <Text emphasis={labelEmphasis}>{input.children}</Text>
          ) : (
            input.children
          )}
        </View>
      ) : null}
      {input.indicatorPlacement === 'trailing' ? indicator : null}
      {input.indicatorPlacement === 'topEnd' ? (
        <View style={resolveRadioOverlayStyle(input.theme)}>{indicator}</View>
      ) : null}
    </View>
  );
}

/*** Renders the existing indicator at the selected content edge. */
function renderRadioIndicator(
  colors: ReturnType<typeof resolveSelectionControlInteractionState>['colors'],
  size: number,
  dotSize: number,
  checked: boolean,
) {
  return (
    <View
      radius="full"
      style={resolveRadioIndicatorStyle(colors.backgroundColor, colors.borderColor, size, checked)}
    >
      {checked ? (
        <View radius="full" style={resolveRadioDotStyle(colors.indicatorColor, dotSize)} />
      ) : null}
    </View>
  );
}

/*** Keeps the indicator gap on the content edge nearest the indicator. */
function resolveRadioContentGap(input: RadioContentInput): ViewStyle {
  const gap = resolveControlSize(input.theme, input.size).iconGap;
  if (input.indicatorPlacement === 'leading') return { marginLeft: gap };
  return input.indicatorPlacement === 'trailing' ? { marginRight: gap } : {};
}

/*** Anchors an overlaid indicator inside a structured radio option. */
function resolveRadioOverlayStyle(theme: SurfaceTheme): ViewStyle {
  return { position: 'absolute', right: theme.spacing.s, top: theme.spacing.s };
}

/*** Resolves the horizontal selection-control row style. */
function resolveSelectionRowStyle(opacity: number | undefined): ViewStyle {
  return { alignItems: 'center', flexDirection: 'row', opacity, position: 'relative' };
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
  controlRef: React.Ref<React.ElementRef<typeof NativePressable>>;
  disabled: boolean;
  indicatorPlacement: NonNullable<RadioButtonProps['indicatorPlacement']>;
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
  indicatorPlacement: NonNullable<RadioButtonProps['indicatorPlacement']>;
  interactionState: InteractionState;
  invalid: boolean;
  isChecked: boolean;
  readOnly: boolean;
  size: NonNullable<RadioButtonProps['size']>;
  theme: SurfaceTheme;
}
