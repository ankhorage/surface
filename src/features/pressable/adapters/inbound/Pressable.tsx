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
export function Pressable({
  children,
  disabled = false,
  feedback: configuredFeedback = 'auto',
  interactionPolicy = 'enabled',
  onPress,
  onLongPress,
  accessibilityHasPopup,
  accessibilityLabel,
  accessibilityRole = 'button',
  accessibilityState,
  style,
  testID,
  ...props
}: PressableProps) {
  const { theme } = useTheme();
  const { breakpoint } = useResponsiveRuntime();
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const isWeb = Platform.OS === 'web';
  const feedback = interactionPolicy === 'passive' ? 'none' : configuredFeedback;
  const pressHandlers = resolvePressHandlers(interactionPolicy, onPress, onLongPress);
  const pressableStyle = resolvePressableStyle({
    disabled,
    feedback,
    focusColor: theme.semantics.border.focus,
    focused,
    highlightColor: theme.semantics.highlight.softActive,
    hovered,
    isWeb,
    resolvedViewStyles: resolveViewStyles(theme, breakpoint, props),
    style,
  });
  const nativeProps = resolveNativePressableProps({
    accessibilityHasPopup,
    accessibilityLabel,
    accessibilityRole,
    accessibilityState,
    androidRipple: resolveAndroidRipple(disabled, feedback, theme.semantics.highlight.softActive),
    disabled,
    isWeb,
    pressHandlers,
    pressableStyle,
    setFocused,
    setHovered,
    testID,
  });
  const pressableChildren = resolvePressableChildren(children, hovered, focused, disabled);
  return <ReactNativePressable {...nativeProps}>{pressableChildren}</ReactNativePressable>;
}

/*** Collects native Pressable props without changing Surface interaction semantics. */
function resolveNativePressableProps({
  accessibilityHasPopup,
  accessibilityLabel,
  accessibilityRole,
  accessibilityState,
  androidRipple,
  disabled,
  isWeb,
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
    'aria-expanded': accessibilityState?.expanded,
    'aria-haspopup': isWeb ? accessibilityHasPopup : undefined,
    disabled,
    onBlur: () => setFocused(false),
    onFocus: resolveFocusHandler(isWeb, setFocused),
    onHoverIn: isWeb ? () => setHovered(true) : undefined,
    onHoverOut: isWeb ? () => setHovered(false) : undefined,
    onKeyDown: resolveCheckboxSpaceKeyHandler(accessibilityRole, isWeb, pressHandlers.onPress),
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

/*** Resolves a web-only focus handler while preserving native focus behavior. */
function resolveFocusHandler(
  isWeb: boolean,
  setFocused: React.Dispatch<React.SetStateAction<boolean>>,
) {
  return () => {
    if (isWeb) setFocused(true);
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
  accessibilityHasPopup: PressableProps['accessibilityHasPopup'];
  accessibilityLabel: PressableProps['accessibilityLabel'];
  accessibilityRole: NonNullable<PressableProps['accessibilityRole']>;
  accessibilityState: PressableProps['accessibilityState'];
  androidRipple: React.ComponentProps<typeof ReactNativePressable>['android_ripple'];
  disabled: boolean;
  isWeb: boolean;
  pressableStyle: ReturnType<typeof resolvePressableStyle>;
  pressHandlers: ReturnType<typeof resolvePressHandlers>;
  setFocused: React.Dispatch<React.SetStateAction<boolean>>;
  setHovered: React.Dispatch<React.SetStateAction<boolean>>;
  testID: PressableProps['testID'];
}

type PressableKeyDownHandler = NonNullable<
  React.ComponentProps<typeof ReactNativePressable>['onKeyDown']
>;
