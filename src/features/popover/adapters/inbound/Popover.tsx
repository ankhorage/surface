import React from 'react';
import { View } from 'react-native';

import { useControllableState } from '../../../../internal/useControllableState.js';
import type { PopoverProps } from '../../../../types/popover.js';

import { PopoverOverlay } from './PopoverOverlay.js';

/*** Renders anchored overlay content through the shared Surface overlay stack. */
export function Popover(props: PopoverProps) {
  const anchorRef = React.useRef<null | React.ElementRef<typeof View>>(null);
  const [resolvedOpen, setResolvedOpen] = useControllableState<boolean>({
    defaultValue: props.defaultOpen ?? false,
    onChange: props.onOpenChange,
    value: props.open,
  });
  const passive = props.interactionPolicy === 'passive';

  const close = React.useCallback(() => {
    if (!passive) setResolvedOpen(false);
  }, [passive, setResolvedOpen]);
  const toggle = React.useCallback(() => {
    if (!passive) setResolvedOpen(!resolvedOpen);
  }, [passive, resolvedOpen, setResolvedOpen]);

  return (
    <>
      <View
        collapsable={false}
        ref={anchorRef}
        testID={props.testID ? `${props.testID}-anchor` : undefined}
      >
        {props.anchor({ close, open: resolvedOpen, toggle })}
      </View>
      {resolvedOpen ? (
        <PopoverOverlay
          anchorRef={anchorRef}
          closeOnOutsidePress={props.closeOnOutsidePress ?? true}
          offset={props.offset ?? 8}
          passive={passive}
          placement={props.placement ?? 'bottom-start'}
          testID={props.testID}
          onClose={close}
        >
          {props.children}
        </PopoverOverlay>
      ) : null}
    </>
  );
}
