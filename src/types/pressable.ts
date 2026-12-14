import type React from 'react';
import type { AccessibilityRole, AccessibilityState, GestureResponderEvent } from 'react-native';

import type { InteractionPolicyProps } from './interactionPolicy.js';
import type { ViewProps } from './layout.js';

export interface InteractionState {
  disabled: boolean;
  focused: boolean;
  hovered: boolean;
  pressed: boolean;
}

/** Controls the visual response while the existing Pressable is pressed. */
export type PressableFeedback = 'auto' | 'highlight' | 'none' | 'opacity' | 'ripple';

export interface PressableProps
  extends Omit<ViewProps, 'children' | 'pointerEvents'>, InteractionPolicyProps {
  accessibilityLabel?: string;
  accessibilityRole?: AccessibilityRole;
  accessibilityState?: AccessibilityState;
  children?: ((state: InteractionState) => React.ReactNode) | React.ReactNode;
  disabled?: boolean;
  /** Defaults to platform-native feedback: Android ripple and opacity elsewhere. */
  feedback?: PressableFeedback;
  onLongPress?: ((event: GestureResponderEvent) => void) | undefined;
  onPress?: ((event: GestureResponderEvent) => void) | undefined;
  testID?: string;
}
