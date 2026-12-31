import type React from 'react';
import type {
  AccessibilityRole,
  AccessibilityState,
  GestureResponderEvent,
  Pressable as NativePressable,
} from 'react-native';

import type { InteractionState } from './interaction.js';
import type { InteractionPolicyProps } from './interactionPolicy.js';
import type { ViewProps } from './layout.js';

/** Controls the visual response while the existing Pressable is pressed. */
export type PressableFeedback = 'auto' | 'highlight' | 'none' | 'opacity' | 'ripple';

export interface PressableProps
  extends Omit<ViewProps, 'children' | 'onLayout' | 'pointerEvents'>, InteractionPolicyProps {
  accessibilityLabel?: string;
  accessibilityRole?: AccessibilityRole;
  accessibilityState?: AccessibilityState;
  children?: ((state: InteractionState) => React.ReactNode) | React.ReactNode;
  disabled?: boolean;
  /** Defaults to platform-native feedback: Android ripple and opacity elsewhere. */
  feedback?: PressableFeedback;
  onBlur?: React.ComponentProps<typeof NativePressable>['onBlur'];
  onFocus?: React.ComponentProps<typeof NativePressable>['onFocus'];
  onKeyDown?: React.ComponentProps<typeof NativePressable>['onKeyDown'];
  onLongPress?: ((event: GestureResponderEvent) => void) | undefined;
  onPress?: ((event: GestureResponderEvent) => void) | undefined;
  testID?: string;
}
