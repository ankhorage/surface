import React from 'react';
import type { FlatList } from 'react-native';

import type { ListOptions } from '../../../../types/list.js';

type NativeViewToken = Parameters<
  NonNullable<React.ComponentProps<typeof FlatList>['onViewableItemsChanged']>
>[0]['viewableItems'][number];

/*** Keeps native visibility callbacks stable and emits only serializable item keys. */
export function useListVisibility(
  onVisibleItemsChange: ListOptions['onVisibleItemsChange'],
  passive: boolean,
) {
  const handler = React.useRef(onVisibleItemsChange);
  const disabled = React.useRef(passive);
  React.useEffect(() => {
    handler.current = onVisibleItemsChange;
    disabled.current = passive;
  }, [onVisibleItemsChange, passive]);

  return React.useCallback(({ viewableItems }: { viewableItems: NativeViewToken[] }) => {
    if (!disabled.current) {
      handler.current?.({
        keys: viewableItems
          .filter((item) => item.isViewable && typeof item.index === 'number' && item.index >= 0)
          .map((item) => item.key),
      });
    }
  }, []);
}
