import { useCallback, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';

import { getBreakpointFromWidth } from './getBreakpointFromWidth.js';
import type { Breakpoint } from './types.js';
import { useBreakpoint } from './useBreakpoint.js';

/***
 * Resolves the breakpoint from the measured width of the element receiving `onLayout`, minus
 * `inset`. Until it is measured the hydration-stable window breakpoint applies.
 */
export function useContainerBreakpoint(inset = 0): ContainerBreakpoint {
  const windowBreakpoint = useBreakpoint();
  const [width, setWidth] = useState<number>();
  const onLayout = useCallback(
    (event: LayoutChangeEvent) => setWidth(Math.max(0, event.nativeEvent.layout.width - inset)),
    [inset],
  );
  const breakpoint = width === undefined ? windowBreakpoint : getBreakpointFromWidth(width);

  return { breakpoint, onLayout, width };
}

interface ContainerBreakpoint {
  breakpoint: Breakpoint;
  width: number | undefined;
  onLayout: (event: LayoutChangeEvent) => void;
}
