import React from 'react';

import type { SplitButtonProps } from '../../../../types/button.js';
import type { PopoverAnchorRenderProps } from '../../../../types/popover.js';
import { Icon } from '../../../icon/public.js';
import { View } from '../../../layout/public.js';
import { PopoverMenu } from '../../../popover-menu/public.js';

import { ButtonPresentation } from './ButtonPresentation.js';

/*** Combines a direct primary action with a distinct trigger for related menu actions. */
export function SplitButton({ actions, closeOnSelect, dismiss, ...props }: SplitButtonProps) {
  const menuDisabled = props.disabled === true || props.loading === true || actions.length === 0;
  return (
    <PopoverMenu
      actions={actions}
      closeOnSelect={closeOnSelect}
      dismiss={dismiss}
      interactionPolicy={menuDisabled ? 'passive' : props.interactionPolicy}
      testID={props.testID ? `${props.testID}-menu` : undefined}
      trigger={(controls) => renderSplitTrigger(props, controls, menuDisabled)}
    />
  );
}

/*** Renders the joined action targets and keeps primary activation separate from menu activation. */
function renderSplitTrigger(
  { menuAccessibilityLabel, ...props }: SplitButtonTriggerProps,
  { open, toggle, close }: PopoverAnchorRenderProps,
  menuDisabled: boolean,
) {
  return (
    <View align="stretch" alignSelf={props.fullWidth ? 'stretch' : 'flex-start'} direction="row">
      <ButtonPresentation
        {...props}
        Icon={Icon}
        segment="leading"
        onPress={(event) => {
          close();
          props.onPress(event);
        }}
      />
      <ButtonPresentation
        accessibilityHasPopup="menu"
        accessibilityLabel={menuAccessibilityLabel}
        accessibilityState={{ expanded: open }}
        color={props.color}
        disabled={menuDisabled}
        Icon={Icon}
        interactionPolicy={props.interactionPolicy}
        leadingIcon={{ name: 'chevron-down' }}
        segment="trailing"
        size={props.size}
        testID={props.testID ? `${props.testID}-trigger` : undefined}
        variant={props.variant}
        onPress={toggle}
      />
    </View>
  );
}

type SplitButtonTriggerProps = Omit<SplitButtonProps, 'actions' | 'closeOnSelect' | 'dismiss'>;
