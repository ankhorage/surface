import React from 'react';
import type { Pressable } from 'react-native';

import { useTabsContext } from './useTabsContext.js';

/*** Registers one focusable tab with the owning Tabs context. */
export function useTabRegistration({
  disabled,
  value,
}: {
  disabled: boolean;
  value: string;
}): React.RefObject<null | React.ElementRef<typeof Pressable>> {
  const { registerTab, unregisterTab } = useTabsContext();
  const pressableRef = React.useRef<null | React.ElementRef<typeof Pressable>>(null);

  React.useEffect(() => {
    registerTab({
      disabled,
      focus: () => {
        const focusable = pressableRef.current as unknown as null | {
          focus?: (() => void) | undefined;
        };
        focusable?.focus?.();
      },
      value,
    });

    return () => unregisterTab(value);
  }, [disabled, registerTab, unregisterTab, value]);

  return pressableRef;
}
