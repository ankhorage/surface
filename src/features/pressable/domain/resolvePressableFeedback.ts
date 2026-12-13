import type { PressableAndroidRippleConfig, ViewStyle } from 'react-native';

import type { PressableFeedback } from '../../../types/pressable.js';

/*** Resolves the platform-specific visual feedback for one Pressable state. */
export function resolvePressableFeedback({
  disabled,
  feedback,
  highlightColor,
  platform,
  pressed,
}: ResolvePressableFeedbackInput): ResolvedPressableFeedback {
  const resolvedFeedback = resolveFeedbackForPlatform(feedback, platform);

  return {
    androidRipple:
      !disabled && resolvedFeedback === 'ripple' ? { color: highlightColor } : undefined,
    style: resolveFeedbackStyle(resolvedFeedback, highlightColor, pressed, disabled),
  };
}

/*** Selects the Android-native ripple and the portable fallback for each feedback mode. */
function resolveFeedbackForPlatform(feedback: PressableFeedback, platform: string) {
  if (feedback === 'auto') return platform === 'android' ? 'ripple' : 'opacity';
  if (feedback === 'ripple' && platform !== 'android') return 'opacity';
  return feedback;
}

/*** Returns the pressed-only style for feedback modes that are not native Android ripples. */
function resolveFeedbackStyle(
  feedback: ReturnType<typeof resolveFeedbackForPlatform>,
  highlightColor: string,
  pressed: boolean,
  disabled: boolean,
): ViewStyle | undefined {
  if (!pressed || disabled) return undefined;
  if (feedback === 'opacity') return { opacity: 0.64 };
  if (feedback === 'highlight') return { backgroundColor: highlightColor };
  return undefined;
}

interface ResolvePressableFeedbackInput {
  disabled: boolean;
  feedback: PressableFeedback;
  highlightColor: string;
  platform: string;
  pressed: boolean;
}

interface ResolvedPressableFeedback {
  androidRipple?: PressableAndroidRippleConfig;
  style?: ViewStyle;
}
