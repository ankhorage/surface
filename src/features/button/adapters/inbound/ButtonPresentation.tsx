import React from 'react';
import {
  ActivityIndicator,
  View as ReactNativeView,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import {
  resolveButtonColors,
  resolveControlSize,
  resolveIconSize,
} from '../../../../internal/resolvers/index.js';
import type { ButtonBaseProps } from '../../../../types/button.js';
import type { IconProps } from '../../../../types/icon.js';
import type { InteractionState } from '../../../../types/interaction.js';
import type { PressableProps } from '../../../../types/pressable.js';
import { View } from '../../../layout/public.js';
import { Pressable } from '../../../pressable/public.js';
import { useTheme } from '../../../theme/runtime.js';
import { Text } from '../../../typography/public.js';

/*** Renders shared Button behavior with the platform-owned icon adapter. */
export function ButtonPresentation({ Icon, ...props }: ButtonPresentationProps) {
  const { disabled = false, loading = false, fullWidth = false, onPress, testID } = props;
  const { children, leadingIcon, trailingIcon } = props;
  const iconOnly = isIconOnly(children, leadingIcon, trailingIcon);

  return (
    <Pressable
      {...extractPressableProps(props)}
      disabled={disabled || loading}
      style={resolvePressableStyle(fullWidth, iconOnly)}
      testID={testID}
      onPress={onPress}
    >
      {(state) => <ButtonContent Icon={Icon} iconOnly={iconOnly} state={state} {...props} />}
    </Pressable>
  );
}

/*** Removes Button-only props so the remainder can be forwarded to Pressable. */
function extractPressableProps(props: ButtonBaseProps): PressableProps {
  const {
    children: _children,
    orientation: _orientation,
    variant: _variant,
    color: _color,
    size: _size,
    labelWeight: _labelWeight,
    loading: _loading,
    leadingIcon: _leadingIcon,
    trailingIcon: _trailingIcon,
    fullWidth: _fullWidth,
    ...pressableProps
  } = props;
  return pressableProps;
}

/*** Renders Button content after interaction colors have been resolved. */
function ButtonContent({ Icon, iconOnly, state, ...props }: ButtonContentProps) {
  const { orientation = 'horizontal', variant = 'solid', color = 'primary', size = 'm' } = props;
  const { fullWidth = false, loading = false, labelWeight = 'semiBold' } = props;
  const { theme } = useTheme();
  const controlSize = resolveControlSize(theme, size);
  const colors = resolveButtonColors(theme, { variant, color, state });
  const layout: ButtonLayout = { orientation, fullWidth, iconOnly, variant };
  const iconSize = resolveIconSize(theme, size);
  const renderIcon = (
    icon: NonNullable<ButtonBaseProps['leadingIcon']>,
    position: AccessoryPosition,
  ) => (
    <ReactNativeView style={resolveAccessoryStyle(theme.spacing.s, layout, position)}>
      <Icon {...icon} color={colors.contentColor} size={iconSize} />
    </ReactNativeView>
  );

  return (
    <View
      px={iconOnly ? undefined : controlSize.paddingHorizontal}
      py={iconOnly ? undefined : controlSize.paddingVertical}
      radius={controlSize.borderRadius}
      style={resolveButtonContentStyle(controlSize, colors, layout)}
    >
      {loading ? (
        <ActivityIndicator color={colors.contentColor} size="small" />
      ) : (
        <>
          {props.leadingIcon ? renderIcon(props.leadingIcon, 'leading') : null}
          {iconOnly ? null : (
            <Text
              style={resolveLabelStyle(colors.contentColor)}
              variant={controlSize.textVariant}
              weight={labelWeight}
            >
              {props.children}
            </Text>
          )}
          {props.trailingIcon ? renderIcon(props.trailingIcon, 'trailing') : null}
        </>
      )}
    </View>
  );
}

/*** Resolves the centered label style for the resolved content color. */
function resolveLabelStyle(color: string): TextStyle {
  return { color, textAlign: 'center' };
}

/*** Reports whether a Button has an icon and no label, which selects the compact icon-only mode. */
function isIconOnly(
  children: ButtonBaseProps['children'],
  leadingIcon: ButtonBaseProps['leadingIcon'],
  trailingIcon: ButtonBaseProps['trailingIcon'],
): boolean {
  const hasLabel =
    children !== undefined && children !== null && children !== false && children !== '';
  return !hasLabel && (leadingIcon !== undefined) !== (trailingIcon !== undefined);
}

/*** Resolves the outer Pressable layout style. */
function resolvePressableStyle(fullWidth: boolean, iconOnly: boolean): undefined | ViewStyle {
  return iconOnly && !fullWidth ? undefined : { alignSelf: fullWidth ? 'stretch' : 'flex-start' };
}

/*** Resolves the themed Button content container style. */
function resolveButtonContentStyle(
  controlSize: ReturnType<typeof resolveControlSize>,
  colors: ReturnType<typeof resolveButtonColors>,
  layout: ButtonLayout,
): ViewStyle {
  return {
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
    borderColor: colors.borderColor,
    borderWidth: layout.variant === 'solid' ? 0 : 1,
    flexDirection: layout.orientation === 'vertical' ? 'column' : 'row',
    justifyContent: 'center',
    minHeight: controlSize.minHeight,
    minWidth: layout.iconOnly ? controlSize.minHeight : undefined,
    opacity: colors.opacity,
    width: layout.fullWidth ? '100%' : undefined,
  };
}

/*** Resolves spacing between a Button icon and its label for the active orientation. */
function resolveAccessoryStyle(
  spacing: number,
  layout: ButtonLayout,
  position: AccessoryPosition,
): ViewStyle {
  if (layout.iconOnly) return {};
  if (layout.orientation === 'vertical') {
    return position === 'leading' ? { marginBottom: spacing } : { marginTop: spacing };
  }
  return position === 'leading' ? { marginRight: spacing } : { marginLeft: spacing };
}

type AccessoryPosition = 'leading' | 'trailing';

interface ButtonLayout {
  fullWidth: boolean;
  iconOnly: boolean;
  orientation: NonNullable<ButtonBaseProps['orientation']>;
  variant: NonNullable<ButtonBaseProps['variant']>;
}

interface ButtonPresentationProps extends ButtonBaseProps {
  Icon: React.ComponentType<IconProps>;
}

interface ButtonContentProps extends ButtonBaseProps {
  Icon: React.ComponentType<IconProps>;
  iconOnly: boolean;
  state: InteractionState;
}
