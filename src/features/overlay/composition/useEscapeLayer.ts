import React from 'react';

import { pushEscapeLayer } from '../../../internal/overlay/pushEscapeLayer.js';

/***
 * While `active`, holds one layer of the shared Escape stack. Without `onEscape` the layer only
 * shields the layers beneath it.
 */
export function useEscapeLayer(active: boolean, onEscape?: () => void): void {
  const onEscapeRef = React.useRef(onEscape);
  const handles = onEscape !== undefined;

  React.useEffect(() => {
    onEscapeRef.current = onEscape;
  });

  React.useEffect(() => {
    if (!active) return;
    return pushEscapeLayer(handles ? () => onEscapeRef.current?.() : undefined);
  }, [active, handles]);
}
