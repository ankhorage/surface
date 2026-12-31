import React from 'react';
import {
  Platform,
  type PressableStateCallbackType,
  Pressable as ReactNativePressable,
} from 'react-native';

import { useResponsiveRuntime } from '../../../../core/responsive/index.js';
import {
  resolveFocusRingStyles,
  resolveInteractiveState,
} from '../../../../internal/resolvers/index.js';
import type { InteractionState } from '../../../../types/interaction.js';
import type { PressableProps } from '../../../../types/pressable.js';
import { resolveViewStyles } from '../../../../utils/resolveViewStyles.js';
import { useTheme } from '../../../theme/runtime.js';
import { resolvePressableFeedback } from '../../domain/resolvePressableFeedback.js';

/*** Renders the token-aware Surface adapter for React Native Pressable. */
export const Pressable: React.ForwardRefExoticComponent<
  PressableProps & React.RefAttributes<React.ElementRef<typeof ReactNativePressable>>
> = React.forwardRef<React.ElementRef<typeof ReactNativePressable>, PressableProps>(
  function Pressable(
    {
      children,
      disabled = false,
      feedback: configuredFeedback = 'auto',
      interactionPolicy = 'enabled',
      onPress,
      onLongPress,
      onBlur,
      onFocus,
      onKeyDown,
      accessibilityLabel,
      accessibilityRole = 'button',
      accessibilityState,
      style,
      testID,
      ...props
    },
    ref,
  ) {
    const { theme } = useTheme();
    const { breakpoint } = useResponsiveRuntime();
    const [hovered, setHovered] = React.useState(false);
    const [focused, setFocused] = React.useState(false);
    const nativeProps = resolveConfiguredPressableProps({
      ...{ accessibilityLabel, accessibilityRole, accessibilityState },
      breakpoint,
      configuredFeedback,
      disabled,
      focused,
      hovered,
      interactionPolicy,
      isWeb: Platform.OS === 'web',
      ...{ onBlur, onFocus, onKeyDown },
      ...{ onLongPress, onPress },
      props,
      setFocused,
      setHovered,
      style,
      testID,
      theme,
    });
    const content = resolvePressableChildren(children, hovered, focused, disabled);
    return (
      <ReactNativePressable {...nativeProps} ref={ref}>
        {content}
      </ReactNativePressable>
    );
  },
);

/*** Resolves theme, feedback and native handlers for the single Pressable target. */
function resolveConfiguredPressableProps(input: ConfiguredPressableInput) {
  const feedback = input.interactionPolicy === 'passive' ? 'none' : input.configuredFeedback;
  const pressHandlers = resolvePressHandlers(
    input.interactionPolicy,
    input.onPress,
    input.onLongPress,
  );
  const pressableStyle = resolvePressableStyle({
    disabled: input.disabled,
    feedback,
    focusColor: input.theme.semantics.border.focus,
    focused: input.focused,
    highlightColor: input.theme.semantics.highlight.softActive,
    hovered: input.hovered,
    isWeb: input.isWeb,
    resolvedViewStyles: resolveViewStyles(input.theme, input.breakpoint, input.props),
    style: input.style,
  });
  return resolveNativePressableProps({
    ...input,
    androidRipple: resolveAndroidRipple(
      input.disabled,
      feedback,
      input.theme.semantics.highlight.softActive,
    ),
    pressHandlers,
    pressableStyle,
  });
}

/*** Collects native Pressable props without changing Surface interaction semantics. */
function resolveNativePressableProps({
  accessibilityLabel,
  accessibilityRole,
  accessibilityState,
  androidRipple,
  disabled,
  isWeb,
  onBlur,
  onFocus,
  onKeyDown,
  pressHandlers,
  pressableStyle,
  setFocused,
  setHovered,
  testID,
}: PressableNativePropsInput) {
  return {
    ...pressHandlers,
    accessibilityLabel,
    accessibilityRole,
    accessibilityState: { ...accessibilityState, disabled },
    android_ripple: androidRipple,
    'aria-checked': accessibilityState?.checked,
    disabled,
    onBlur: (event: Parameters<NonNullable<PressableProps['onBlur']>>[0]) => {
      setFocused(false);
      onBlur?.(event);
    },
    onFocus: (event: Parameters<NonNullable<PressableProps['onFocus']>>[0]) => {
      if (isWeb) setFocused(true);
      onFocus?.(event);
    },
    onHoverIn: isWeb ? () => setHovered(true) : undefined,
    onHoverOut: isWeb ? () => setHovered(false) : undefined,
    onKeyDown:
      onKeyDown ?? resolveCheckboxSpaceKeyHandler(accessibilityRole, isWeb, pressHandlers.onPress),
    style: pressableStyle,
    testID,
  };
}

/*** Resolves the native ripple configuration independently from transient pressed state. */
function resolveAndroidRipple(
  disabled: boolean,
  feedback: NonNullable<PressableProps['feedback']>,
  highlightColor: string,
) {
  return resolvePressableFeedback({
    disabled,
    feedback,
    highlightColor,
    platform: Platform.OS,
    pressed: false,
  }).androidRipple;
}

/*** Resolves press handlers according to the shared interaction policy. */
function resolvePressHandlers(
  interactionPolicy: PressableProps['interactionPolicy'],
  onPress: PressableProps['onPress'],
  onLongPress: PressableProps['onLongPress'],
) {
  return interactionPolicy === 'passive'
    ? { onLongPress: undefined, onPress: undefined }
    : { onLongPress, onPress };
}

/*** Provides the ARIA checkbox Space-key behavior absent from React Native Web Pressable. */
function resolveCheckboxSpaceKeyHandler(
  accessibilityRole: PressableProps['accessibilityRole'],
  isWeb: boolean,
  onPress: PressableProps['onPress'],
) {
  if (!isWeb || accessibilityRole !== 'checkbox' || onPress === undefined) return undefined;

  const onKeyDown: PressableKeyDownHandler = (event) => {
    if (event.nativeEvent.key !== ' ' && event.nativeEvent.key !== 'Spacebar') return;
    event.preventDefault();
    document.activeElement?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  };
  return onKeyDown;
}

/*** Resolves static or stateful content from the native Pressable interaction state. */
function resolvePressableChildren(
  children: PressableProps['children'],
  hovered: boolean,
  focused: boolean,
  disabled: boolean,
) {
  return (pressableState: PressableStateCallbackType) => {
    const state = resolveInteractionState(pressableState, hovered, focused, disabled);
    return typeof children === 'function' ? children(state) : children;
  };
}

/*** Resolves token-aware styles from the native Pressable interaction state. */
function resolvePressableStyle({
  disabled,
  feedback,
  focusColor,
  focused,
  highlightColor,
  hovered,
  isWeb,
  resolvedViewStyles,
  style,
}: PressableStyleInput) {
  return (pressableState: PressableStateCallbackType) => {
    const state = resolveInteractionState(pressableState, hovered, focused, disabled);
    const feedbackStyle = resolvePressableFeedback({
      disabled,
      feedback,
      highlightColor,
      platform: Platform.OS,
      pressed: state.pressed,
    }).style;
    return [
      resolvedViewStyles,
      style,
      feedbackStyle,
      resolveFocusRingStyles(focusColor, state.focused, isWeb),
    ];
  };
}

/*** Resolves one native Pressable state into the canonical Surface interaction state. */
function resolveInteractionState(
  pressableState: PressableStateCallbackType,
  hovered: boolean,
  focused: boolean,
  disabled: boolean,
): InteractionState {
  return resolveInteractiveState({
    pressed: pressableState.pressed,
    hovered,
    focused,
    disabled,
  });
}

interface PressableStyleInput {
  disabled: boolean;
  feedback: NonNullable<PressableProps['feedback']>;
  focusColor: string;
  focused: boolean;
  highlightColor: string;
  hovered: boolean;
  isWeb: boolean;
  resolvedViewStyles: ReturnType<typeof resolveViewStyles>;
  style: PressableProps['style'];
}

interface PressableNativePropsInput {
  accessibilityLabel: PressableProps['accessibilityLabel'];
  accessibilityRole: NonNullable<PressableProps['accessibilityRole']>;
  accessibilityState: PressableProps['accessibilityState'];
  androidRipple: React.ComponentProps<typeof ReactNativePressable>['android_ripple'];
  disabled: boolean;
  isWeb: boolean;
  onBlur: PressableProps['onBlur'];
  onFocus: PressableProps['onFocus'];
  onKeyDown: PressableProps['onKeyDown'];
  pressableStyle: ReturnType<typeof resolvePressableStyle>;
  pressHandlers: ReturnType<typeof resolvePressHandlers>;
  setFocused: React.Dispatch<React.SetStateAction<boolean>>;
  setHovered: React.Dispatch<React.SetStateAction<boolean>>;
  testID: PressableProps['testID'];
}

interface ConfiguredPressableInput extends Omit<
  PressableNativePropsInput,
  'androidRipple' | 'pressableStyle' | 'pressHandlers'
> {
  breakpoint: Parameters<typeof resolveViewStyles>[1];
  configuredFeedback: NonNullable<PressableProps['feedback']>;
  focused: boolean;
  hovered: boolean;
  interactionPolicy: NonNullable<PressableProps['interactionPolicy']>;
  onLongPress: PressableProps['onLongPress'];
  onPress: PressableProps['onPress'];
  props: Parameters<typeof resolveViewStyles>[2];
  style: PressableProps['style'];
  theme: ReturnType<typeof useTheme>['theme'];
}

type PressableKeyDownHandler = NonNullable<
  React.ComponentProps<typeof ReactNativePressable>['onKeyDown']
>;
