import type React from 'react';
import type { AccessibilityRole, AccessibilityState, GestureResponderEvent } from 'react-native';

import type { InteractionPolicyProps } from './interactionPolicy.js';
import type { ViewProps } from './layout.js';

export interface InteractionState {
  pressed: boolean;
  hovered: boolean;
  focused: boolean;
  disabled: boolean;
}

/** Controls the visual response while the existing Pressable is pressed. */
export type PressableFeedback = 'auto' | 'opacity' | 'highlight' | 'ripple' | 'none';

export interface PressableProps
  extends Omit<ViewProps, 'children' | 'pointerEvents'>, InteractionPolicyProps {
  children?: React.ReactNode | ((state: InteractionState) => React.ReactNode);
  disabled?: boolean;
  /** Defaults to platform-native feedback: Android ripple and opacity elsewhere. */
  feedback?: PressableFeedback;
  onPress?: ((event: GestureResponderEvent) => void) | undefined;
  onLongPress?: ((event: GestureResponderEvent) => void) | undefined;
  accessibilityLabel?: string;
  accessibilityRole?: AccessibilityRole;
  accessibilityState?: AccessibilityState;
  testID?: string;
}
