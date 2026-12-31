import React from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';

import { useInteractionTarget } from '../../../../core/interaction/useInteractionTarget.js';
import type { AccordionTriggerProps } from '../../../../types/accordion.js';

import { AccordionItemContext } from './AccordionItemContext.js';

/*** Renders the accessible button that toggles its owning accordion item. */
export function AccordionTrigger({
  children,
  disabled = false,
  interactionPolicy,
  ...pressableProps
}: AccordionTriggerProps) {
  const item = React.use(AccordionItemContext);
  const target = useInteractionTarget();
  if (!item) throw new Error('AccordionTrigger must be rendered inside AccordionItem.');

  const resolvedDisabled = item.disabled || disabled;
  const resolvedInteractionPolicy = interactionPolicy ?? item.interactionPolicy;

  return (
    <View accessibilityRole="header">
      <Pressable
        {...pressableProps}
        accessibilityRole="button"
        accessibilityState={{ disabled: resolvedDisabled, expanded: item.open }}
        disabled={resolvedDisabled}
        nativeID={item.triggerId}
        style={resolveTriggerStyle(target.size)}
        onPress={resolvedInteractionPolicy === 'passive' ? undefined : item.toggle}
      >
        {children}
      </Pressable>
    </View>
  );
}

/*** Reserves the effective target around the consumer's trigger content. */
function resolveTriggerStyle(minHeight: number): ViewStyle {
  return { justifyContent: 'center', minHeight };
}
