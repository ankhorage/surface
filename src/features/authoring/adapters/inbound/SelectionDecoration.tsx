import React from 'react';

import type { ViewProps } from '../../../../types/layout.js';
import type { SelectionDecoration as SelectionDecorationTarget } from '../../../../types/selectionDecoration.js';

export interface SelectionDecorationProps extends SelectionDecorationTarget {
  children: React.ReactElement<Pick<ViewProps, 'selectionDecoration'>>;
}

/*** Attaches authoring selection input and highlighting to one View-compatible Surface target without adding a wrapper. */
export function SelectionDecoration({
  children,
  ...selectionDecoration
}: SelectionDecorationProps) {
  return React.cloneElement(children, { selectionDecoration });
}
