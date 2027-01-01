import React from 'react';

import type { ListRendererProps } from '../../../../types/list.js';
import { Divider, View } from '../../../layout/public.js';

import { ListSectionHeader } from './ListSectionHeader.js';

/*** Renders the same list without a scroll viewport when its enclosing screen owns scrolling. */
export function StaticList<T>(props: ListRendererProps<T>) {
  const isEmpty =
    props.sections !== undefined
      ? props.sections.every((section) => section.data.length === 0)
      : props.data.length === 0;

  return (
    <View
      direction={props.horizontal ? 'row' : 'column'}
      style={[props.style, props.contentContainerStyle]}
      testID={props.testID}
    >
      {props.header}
      {props.sections !== undefined
        ? props.sections.map((section) => (
            <View direction={props.horizontal ? 'row' : 'column'} key={section.key}>
              <ListSectionHeader title={section.title} />
              {renderRows(props, section.data)}
            </View>
          ))
        : renderRows(props, props.data)}
      {isEmpty ? props.empty : null}
      {props.footer}
    </View>
  );
}

/*** Renders an ordered list of keyed rows with optional between-item separators. */
function renderRows<T>(props: ListRendererProps<T>, data: readonly T[]) {
  return data.map((item, index) => (
    <React.Fragment key={props.keyExtractor(item, index)}>
      {props.showSeparators && index > 0 ? (
        <Divider color="border" orientation={props.horizontal ? 'vertical' : 'horizontal'} />
      ) : null}
      {props.renderItem(item, index)}
    </React.Fragment>
  ));
}
