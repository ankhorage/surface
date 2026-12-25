import React from 'react';
import { Pressable, type ViewStyle } from 'react-native';

import { resolveTextColor } from '../../../../internal/resolvers/index.js';
import type { TabProps } from '../../../../types/tabs.js';
import { View } from '../../../layout/public.js';
import { useTheme } from '../../../theme/runtime.js';
import { Text } from '../../../typography/public.js';
import { useTabRegistration } from '../../composition/useTabRegistration.js';
import { useTabsContext } from '../../composition/useTabsContext.js';

/*** Renders one accessible selectable tab inside a Tabs context. */
export function Tab({
  value,
  children,
  disabled = false,
  interactionPolicy = 'enabled',
  testID,
  trailing,
}: TabProps) {
  const { theme } = useTheme();
  const { activeValue, getPanelId, getTabId, setActiveValue, setFocusedValue, variant } =
    useTabsContext();
  const pressableRef = useTabRegistration({ disabled, value });
  const selected = activeValue === value;
  const passive = interactionPolicy === 'passive';
  const onPress = passive || disabled ? undefined : () => setActiveValue(value);

  return (
    <Pressable
      accessibilityLabel={undefined}
      accessibilityRole="tab"
      accessibilityState={{ disabled, selected }}
      aria-controls={getPanelId(value)}
      disabled={disabled}
      nativeID={getTabId(value)}
      ref={pressableRef}
      testID={testID}
      onBlur={() => setFocusedValue(undefined)}
      onFocus={() => setFocusedValue(value)}
      onPress={onPress}
    >
      <View
        px="m"
        py="s"
        style={resolveTabStyle({
          activeBackground: theme.semantics.surface.subtle,
          indicatorColor: resolveTextColor(theme, 'default', 'primary'),
          disabled,
          radius: theme.radii.s,
          selected,
          variant,
        })}
      >
        {renderTabContent(children, trailing, selected)}
      </View>
    </Pressable>
  );
}

/*** Renders the canonical tab label with optional trailing content. */
function renderTabContent(
  children: React.ReactNode,
  trailing: React.ReactNode,
  selected: boolean,
): React.ReactNode {
  const label = (
    <Text color={selected ? 'primary' : undefined} variant="label" weight="medium">
      {children}
    </Text>
  );
  if (trailing === undefined) return label;
  return (
    <View align="center" direction="row" gap="xs">
      {label}
      {trailing}
    </View>
  );
}

/*** Resolves active and disabled visual state without inline JSX styles. */
function resolveTabStyle({
  activeBackground,
  disabled,
  indicatorColor,
  radius,
  selected,
  variant,
}: {
  activeBackground: string;
  disabled: boolean;
  indicatorColor: string;
  radius: number;
  selected: boolean;
  variant: 'attached' | 'line';
}): ViewStyle {
  if (variant === 'attached') {
    return {
      backgroundColor: selected ? activeBackground : 'transparent',
      borderTopLeftRadius: selected ? radius : 0,
      borderTopRightRadius: selected ? radius : 0,
      opacity: disabled ? 0.64 : 1,
    };
  }

  return {
    borderBottomColor: selected ? indicatorColor : 'transparent',
    borderBottomWidth: 2,
    opacity: disabled ? 0.64 : 1,
  };
}
