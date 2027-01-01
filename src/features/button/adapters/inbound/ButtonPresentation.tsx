import React from 'react';
import {
  ActivityIndicator,
  View as ReactNativeView,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { useInteractionTarget } from '../../../../core/interaction/useInteractionTarget.js';
import { resolveButtonColors, resolveControlSize } from '../../../../internal/resolvers/index.js';
import type { ButtonBaseProps } from '../../../../types/button.js';
import type { IconProps } from '../../../../types/icon.js';
import type { InteractionState } from '../../../../types/interaction.js';
import type { PressableProps } from '../../../../types/pressable.js';
import { View } from '../../../layout/public.js';
import { Pressable } from '../../../pressable/public.js';
import { useTheme } from '../../../theme/runtime.js';
import { Text } from '../../../typography/public.js';

/*** Renders shared Button behavior with the platform-owned icon adapter. */
export function ButtonPresentation({ Icon, segment, ...props }: ButtonPresentationProps) {
  const { disabled = false, loading = false, fullWidth = false, onPress, testID } = props;
  const { children, leadingIcon, trailingIcon } = props;
  const iconOnly = isIconOnly(children, leadingIcon, trailingIcon);
  const target = useInteractionTarget();

  return (
    <Pressable
      minHeight={target.size}
      minWidth={target.size}
      {...extractPressableProps(props)}
      disabled={disabled || loading}
      style={resolvePressableStyle(fullWidth, iconOnly, segment)}
      testID={testID}
      onPress={onPress}
    >
      {(state) => (
        <ButtonContent Icon={Icon} iconOnly={iconOnly} segment={segment} state={state} {...props} />
      )}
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
function ButtonContent({ Icon, iconOnly, segment, state, ...props }: ButtonContentProps) {
  const { orientation = 'horizontal', variant = 'solid', color = 'primary', size = 'm' } = props;
  const { fullWidth = false, loading = false, labelWeight = 'semiBold' } = props;
  const { theme } = useTheme();
  const controlSize = resolveControlSize(theme, size);
  const colors = resolveButtonColors(theme, { variant, color, state });
  const layout: ButtonLayout = { orientation, fullWidth, iconOnly, segment };
  // A loading Button keeps its geometry: the spinner takes an icon slot, or covers the hidden label.
  const spinnerSlot = loading ? resolveSpinnerSlot(props.leadingIcon, props.trailingIcon) : null;
  const spinner = <ActivityIndicator color={colors.contentColor} size="small" />;
  const renderAccessory = (
    icon: NonNullable<ButtonBaseProps['leadingIcon']>,
    position: AccessoryPosition,
  ) => (
    <ReactNativeView style={resolveAccessoryStyle(controlSize.iconSize)}>
      {spinnerSlot === position ? (
        spinner
      ) : (
        <Icon {...icon} color={colors.contentColor} size={controlSize.iconSize} />
      )}
    </ReactNativeView>
  );

  return (
    <View
      px={iconOnly ? undefined : controlSize.paddingHorizontal}
      py={iconOnly ? undefined : controlSize.paddingVertical}
      radius={controlSize.borderRadius}
      style={resolveButtonContentStyle(controlSize, colors, layout, theme.semantics.border.subtle)}
    >
      {props.leadingIcon ? renderAccessory(props.leadingIcon, 'leading') : null}
      {iconOnly ? null : (
        <Text
          style={resolveLabelStyle(colors.contentColor, spinnerSlot === 'overlay')}
          variant={controlSize.textVariant}
          weight={labelWeight}
        >
          {props.children}
        </Text>
      )}
      {props.trailingIcon ? renderAccessory(props.trailingIcon, 'trailing') : null}
      {spinnerSlot === 'overlay' ? (
        <ReactNativeView style={spinnerOverlayStyle}>{spinner}</ReactNativeView>
      ) : null}
    </View>
  );
}

const spinnerOverlayStyle: ViewStyle = {
  alignItems: 'center',
  bottom: 0,
  justifyContent: 'center',
  left: 0,
  position: 'absolute',
  right: 0,
  top: 0,
};

/*** Selects where the loading spinner replaces content without changing the Button's size. */
function resolveSpinnerSlot(
  leadingIcon: ButtonBaseProps['leadingIcon'],
  trailingIcon: ButtonBaseProps['trailingIcon'],
): 'overlay' | AccessoryPosition {
  if (leadingIcon) return 'leading';
  return trailingIcon ? 'trailing' : 'overlay';
}

/*** Resolves the centered, wrapping label style for the resolved content color. */
function resolveLabelStyle(color: string, hidden: boolean): TextStyle {
  return { color, flexShrink: 1, opacity: hidden ? 0 : 1, textAlign: 'center' };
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

/*** Centers the visual control inside the reserved effective target. */
function resolvePressableStyle(
  fullWidth: boolean,
  iconOnly: boolean,
  segment: ButtonSegment | undefined,
): ViewStyle {
  if (segment) {
    return {
      alignSelf: 'stretch',
      ...(segment === 'leading' ? { flexGrow: fullWidth ? 1 : 0, flexShrink: 1 } : {}),
      justifyContent: 'center',
    };
  }
  if (fullWidth) return { alignSelf: 'stretch', justifyContent: 'center' };
  return iconOnly
    ? { alignItems: 'center', justifyContent: 'center' }
    : { alignSelf: 'flex-start', justifyContent: 'center' };
}

/*** Resolves the themed Button content container style. */
function resolveButtonContentStyle(
  controlSize: ReturnType<typeof resolveControlSize>,
  colors: ReturnType<typeof resolveButtonColors>,
  layout: ButtonLayout,
  dividerColor: string,
): ViewStyle {
  return {
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
    borderColor: colors.borderColor,
    borderWidth: controlSize.borderWidth,
    flexDirection: layout.orientation === 'vertical' ? 'column' : 'row',
    gap: controlSize.iconGap,
    justifyContent: 'center',
    minHeight: controlSize.minHeight,
    minWidth: layout.iconOnly ? controlSize.minHeight : undefined,
    opacity: colors.opacity,
    width: layout.fullWidth && !layout.segment ? '100%' : undefined,
    ...resolveSegmentStyle(layout.segment, colors, dividerColor),
  };
}

/*** Joins two independent segments with one border at their shared edge. */
function resolveSegmentStyle(
  segment: ButtonSegment | undefined,
  colors: ReturnType<typeof resolveButtonColors>,
  dividerColor: string,
): ViewStyle {
  if (!segment) return {};
  return segment === 'leading'
    ? {
        borderEndWidth: 0,
        borderTopEndRadius: 0,
        borderBottomEndRadius: 0,
        flexGrow: 1,
      }
    : {
        borderStartColor: colors.borderColor === 'transparent' ? dividerColor : colors.borderColor,
        borderTopStartRadius: 0,
        borderBottomStartRadius: 0,
        flexGrow: 1,
      };
}

/*** Reserves a fixed glyph box so icons and spinners cannot inflate the control. */
function resolveAccessoryStyle(size: number): ViewStyle {
  return { alignItems: 'center', height: size, justifyContent: 'center', width: size };
}

type AccessoryPosition = 'leading' | 'trailing';

interface ButtonLayout {
  fullWidth: boolean;
  iconOnly: boolean;
  orientation: NonNullable<ButtonBaseProps['orientation']>;
  segment?: ButtonSegment;
}

type ButtonSegment = 'leading' | 'trailing';

interface ButtonPresentationProps extends ButtonBaseProps {
  Icon: React.ComponentType<IconProps>;
  segment?: ButtonSegment;
}

interface ButtonContentProps extends ButtonBaseProps {
  Icon: React.ComponentType<IconProps>;
  iconOnly: boolean;
  state: InteractionState;
  segment?: ButtonSegment;
}
