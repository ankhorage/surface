import React from 'react';
import type { ViewStyle } from 'react-native';

import { resolveButtonColors } from '../../../../internal/resolvers/index.js';
import type { BadgeProps } from '../../../../types/badge.js';
import { View } from '../../../layout/public.js';
import { useTheme } from '../../../theme/runtime.js';
import { Text } from '../../../typography/public.js';

/*** Renders compact semantic status or metadata content. */
export function Badge({
  content,
  variant = 'soft',
  color = 'primary',
  size = 's',
  testID,
}: BadgeProps) {
  const { theme } = useTheme();
  const colors = resolveButtonColors(theme, {
    variant,
    color,
    state: { disabled: false, focused: false, hovered: false, pressed: false },
  });

  return (
    <View
      px={size === 's' ? 'xs' : size === 'm' ? 's' : 'sm'}
      py={size === 's' ? 'xxs' : 'xs'}
      radius="s"
      style={resolveBadgeStyle(colors.backgroundColor, colors.borderColor, variant)}
      testID={testID}
    >
      <Text style={{ color: colors.contentColor }} variant="bodySmall" weight="medium">
        {content}
      </Text>
    </View>
  );
}

/*** Resolves the visual container style for one badge variant. */
function resolveBadgeStyle(
  backgroundColor: string,
  borderColor: string,
  variant: NonNullable<BadgeProps['variant']>,
): ViewStyle {
  return {
    alignSelf: 'flex-start',
    backgroundColor,
    borderColor,
    borderWidth: variant === 'solid' ? 0 : 1,
  };
}
