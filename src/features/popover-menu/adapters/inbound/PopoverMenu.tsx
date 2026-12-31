import React from 'react';
import { Pressable, type ViewStyle } from 'react-native';

import { useInteractionTarget } from '../../../../core/interaction/useInteractionTarget.js';
import { FocusScope } from '../../../../internal/focus/FocusScope.js';
import { useFocusManager } from '../../../../internal/focus/useFocusManager.js';
import { resolveControlSize } from '../../../../internal/resolvers/resolveControlSize.js';
import type { PopoverMenuAction, PopoverMenuProps } from '../../../../types/popoverMenu.js';
import { View } from '../../../layout/public.js';
import { Popover } from '../../../popover/public.js';
import { Surface } from '../../../surface/public.js';
import { useTheme } from '../../../theme/runtime.js';
import { Text } from '../../../typography/public.js';
import { usePopoverMenuController } from '../../composition/usePopoverMenuController.js';
import { resolveNextMenuIndex } from '../../utils/resolveNextMenuIndex.js';

/*** Presents an anchored action menu using the shared Popover capability. */
export function PopoverMenu({
  trigger,
  actions,
  dismiss,
  closeOnSelect = true,
  interactionPolicy = 'enabled',
  testID,
}: PopoverMenuProps) {
  const passive = interactionPolicy === 'passive';
  const controller = usePopoverMenuController({ actions, closeOnSelect, dismiss, passive });

  return (
    <Popover
      closeOnOutsidePress
      anchor={trigger}
      interactionPolicy={interactionPolicy}
      open={controller.open}
      placement="bottom-start"
      testID={testID}
      onOpenChange={controller.handleOpenChange}
    >
      <PopoverMenuContent
        actions={actions}
        activateAction={controller.activateAction}
        activeIndex={controller.activeIndex}
        close={controller.close}
        passive={passive}
        setActiveIndex={controller.setActiveIndex}
        testID={testID}
      />
    </Popover>
  );
}

interface PopoverMenuContentProps {
  actions: readonly PopoverMenuAction[];
  activeIndex: number;
  passive: boolean;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  testID?: string;
  activateAction: (action: PopoverMenuAction) => void;
  close: () => void;
}

/*** Renders menu semantics and keyboard navigation inside an open Popover. */
function PopoverMenuContent({
  actions,
  activeIndex,
  activateAction,
  close,
  passive,
  setActiveIndex,
  testID,
}: PopoverMenuContentProps) {
  usePopoverMenuKeyboard({ actions, activeIndex, activateAction, close, passive, setActiveIndex });

  return (
    <FocusScope active onEscape={passive ? undefined : close}>
      <Surface accessibilityRole="menu" p="xs" testID={testID} variant="raised">
        {actions.map((action, index) => (
          <PopoverMenuItem
            action={action}
            activateAction={activateAction}
            active={index === activeIndex}
            key={action.id}
            passive={passive}
            testID={testID}
          />
        ))}
      </Surface>
    </FocusScope>
  );
}

/*** Subscribes an open PopoverMenu to standard menu keyboard controls. */
function usePopoverMenuKeyboard({
  actions,
  activeIndex,
  activateAction,
  close,
  passive,
  setActiveIndex,
}: Omit<PopoverMenuContentProps, 'testID'>) {
  const { bindKeydown } = useFocusManager();

  React.useEffect(
    () =>
      bindKeydown((event) => {
        if (passive) return;
        const { key } = event;
        if (key === undefined) return;
        if (['ArrowDown', 'ArrowUp', 'End', 'Home'].includes(key)) {
          event.preventDefault();
          setActiveIndex((current) => resolveNextMenuIndex(actions, current, key));
          return;
        }
        if (key === 'Enter') {
          event.preventDefault();
          const action = actions.at(activeIndex);
          if (action) activateAction(action);
          return;
        }
        if (key === 'Escape') {
          event.preventDefault();
          close();
        }
      }),
    [actions, activeIndex, activateAction, bindKeydown, close, passive, setActiveIndex],
  );
}

/*** Renders one accessible PopoverMenu action row. */
function PopoverMenuItem({
  action,
  active,
  activateAction,
  passive,
  testID,
}: {
  action: PopoverMenuAction;
  active: boolean;
  passive: boolean;
  testID?: string;
  activateAction: (action: PopoverMenuAction) => void;
}) {
  const { theme } = useTheme();
  const selected = action.selected ?? active;
  const target = useInteractionTarget();
  const controlSize = resolveControlSize(theme, 'm');

  return (
    <Pressable
      accessibilityRole="menuitem"
      accessibilityState={{ disabled: action.disabled, selected }}
      disabled={action.disabled}
      style={resolveMenuItemStyle(target.size)}
      testID={testID ? `${testID}-item-${action.id}` : undefined}
      onPress={passive ? undefined : () => activateAction(action)}
    >
      <View
        bg={selected ? theme.semantics.action.neutral.softBg : 'transparent'}
        justify="center"
        minHeight={controlSize.minHeight}
        opacity={action.disabled ? 0.56 : 1}
        px="m"
        py="s"
        radius={controlSize.borderRadius}
      >
        <PopoverMenuItemContent action={action} active={active} />
      </View>
    </Pressable>
  );
}

/*** Reserves the effective target around one contiguous menu row. */
function resolveMenuItemStyle(minHeight: number): ViewStyle {
  return { justifyContent: 'center', minHeight };
}

/*** Renders the leading, textual, and trailing content of one menu action. */
function PopoverMenuItemContent({
  action,
  active,
}: {
  action: PopoverMenuAction;
  active: boolean;
}) {
  const titleColor =
    action.intent === 'danger' ? 'danger' : active || action.selected ? 'neutral' : undefined;

  return (
    <View align="center" direction="row" gap="s" justify="space-between" wrap="nowrap">
      {action.leading ? <View>{action.leading}</View> : null}
      <View flex={1}>
        <View gap="xxs">
          <Text
            color={titleColor}
            variant="bodySmall"
            weight={action.selected ? 'semiBold' : 'medium'}
          >
            {action.title}
          </Text>
          {action.description ? (
            <Text emphasis="muted" variant="caption">
              {action.description}
            </Text>
          ) : null}
        </View>
      </View>
      {action.trailing ? <View>{action.trailing}</View> : null}
    </View>
  );
}
