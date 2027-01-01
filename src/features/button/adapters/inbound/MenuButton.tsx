import React from 'react';

import type { MenuButtonProps } from '../../../../types/button.js';
import { PopoverMenu } from '../../../popover-menu/public.js';

import { Button } from './Button.js';

/*** Opens a related action menu through a single canonical Button. */
export function MenuButton({
  actions,
  closeOnSelect,
  dismiss,
  interactionPolicy,
  ...props
}: MenuButtonProps) {
  const disabled = props.disabled === true || props.loading === true || actions.length === 0;
  return (
    <PopoverMenu
      actions={actions}
      closeOnSelect={closeOnSelect}
      dismiss={dismiss}
      interactionPolicy={disabled ? 'passive' : interactionPolicy}
      testID={props.testID ? `${props.testID}-menu` : undefined}
      trigger={({ open, toggle }) => (
        <Button
          {...props}
          accessibilityHasPopup="menu"
          accessibilityState={{ ...props.accessibilityState, expanded: open }}
          disabled={disabled}
          interactionPolicy={interactionPolicy}
          trailingIcon={{ name: 'chevron-down' }}
          onPress={toggle}
        />
      )}
    />
  );
}
