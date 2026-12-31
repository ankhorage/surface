import React from 'react';

import { useReservedTarget } from '../../../../../core/interaction/useReservedTarget.js';
import {
  resolveControlSize,
  resolveFieldState,
  resolveIndicatorSize,
  resolveSelectionControlColors,
  resolveSelectionControlNextChecked,
} from '../../../../../internal/resolvers/index.js';
import { useControllableState } from '../../../../../internal/useControllableState.js';
import type { InteractionState } from '../../../../../types/interaction.js';
import type { SwitchProps } from '../../../../../types/switch.js';
import { View } from '../../../../layout/public.js';
import { Pressable } from '../../../../pressable/public.js';
import { useTheme } from '../../../../theme/runtime.js';
import { Text } from '../../../../typography/public.js';

/*** Renders a controlled or uncontrolled accessible switch. */
export function Switch({
  children,
  checked,
  defaultChecked = false,
  onCheckedChange,
  color = 'primary',
  size = 'm',
  disabled = false,
  invalid = false,
  readOnly = false,
  accessibilityLabel,
  testID,
  ...props
}: SwitchProps) {
  const { theme } = useTheme();
  const [isChecked, setChecked] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });
  const nextChecked = resolveSelectionControlNextChecked({
    checked: isChecked,
    disabled,
    kind: 'switch',
    readOnly,
  });
  const reservation = useReservedTarget(Boolean(children));

  return (
    <Pressable
      {...reservation}
      {...props}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="switch"
      accessibilityState={{ checked: isChecked }}
      disabled={disabled}
      testID={testID}
      onPress={nextChecked === null ? undefined : () => setChecked(nextChecked)}
    >
      {(interactionState) =>
        renderSwitchContent(
          { children, color, disabled, invalid, isChecked, readOnly, size, theme },
          interactionState,
        )
      }
    </Pressable>
  );
}

interface SwitchContentInput {
  children: React.ReactNode;
  color: NonNullable<SwitchProps['color']>;
  disabled: boolean;
  invalid: boolean;
  isChecked: boolean;
  readOnly: boolean;
  size: NonNullable<SwitchProps['size']>;
  theme: ReturnType<typeof useTheme>['theme'];
}

/*** Resolves switch presentation for one interaction state and renders the visual control. */
function renderSwitchContent(input: SwitchContentInput, interactionState: InteractionState) {
  const fieldState = resolveFieldState({
    disabled: input.disabled,
    focused: interactionState.focused,
    invalid: input.invalid,
    readOnly: input.readOnly,
  });
  const colors = resolveSelectionControlColors(input.theme, {
    checked: input.isChecked,
    fieldState,
    hovered: interactionState.hovered,
    pressed: interactionState.pressed,
    color: input.color,
  });
  const indicatorSize = resolveIndicatorSize(input.size);
  const labelEmphasis =
    colors.labelColor === input.theme.semantics.content.muted ? 'muted' : 'default';

  return (
    <View align="center" direction="row" opacity={colors.opacity}>
      <View
        bg={colors.trackColor}
        borderColor={colors.borderColor}
        borderWidth={1}
        height={indicatorSize.switchHeight}
        justify="center"
        minWidth={indicatorSize.switchWidth}
        px={2}
        radius="full"
        width={indicatorSize.switchWidth}
      >
        <View
          alignSelf={input.isChecked ? 'flex-end' : 'flex-start'}
          bg={colors.thumbColor}
          height={indicatorSize.switchThumb}
          radius="full"
          width={indicatorSize.switchThumb}
        />
      </View>
      {input.children ? (
        <View flexShrink={1} ml={resolveControlSize(input.theme, input.size).iconGap}>
          <Text emphasis={labelEmphasis}>{input.children}</Text>
        </View>
      ) : null}
    </View>
  );
}
