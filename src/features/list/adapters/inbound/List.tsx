import React from 'react';

import type { ListProps } from '../../../../types/list.js';

import { ListRenderer } from './ListRenderer.js';

/***
 * Renders ordered or grouped items with one Surface list API. Data lists scroll and
 * virtualize by default; embedded children use the same row presentation without owning
 * a scroll container. Use scrollEnabled to explicitly designate the scroll owner.
 */
export function List<T>(props: ListProps<T>) {
  if (props.items !== undefined) {
    return (
      <ListRenderer {...props} data={props.items} scrollEnabled={props.scrollEnabled ?? true} />
    );
  }
  if (props.sections !== undefined) {
    return <ListRenderer {...props} scrollEnabled={props.scrollEnabled ?? true} />;
  }

  return (
    <ListRenderer
      {...props}
      data={React.Children.toArray(props.children)}
      keyExtractor={getChildKey}
      renderItem={(item) => item}
      scrollEnabled={props.scrollEnabled ?? false}
    />
  );
}

/*** Uses authored React child identities for native list keys, including Runtime repeats. */
function getChildKey(item: React.ReactNode, index: number): string {
  return React.isValidElement(item) && item.key !== null ? String(item.key) : String(index);
}
