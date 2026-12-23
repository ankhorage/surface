import { hasSwatchReferenceShape } from '../../utils/hasSwatchReferenceShape.js';

import { BREAKPOINT_ORDER } from './breakpoints.js';
import type { Breakpoint, Responsive } from './types.js';

/*** Recognize breakpoint records; swatch reference objects are plain values. */
function isResponsiveRecord<T>(value: Responsive<T>): value is Partial<Record<Breakpoint, T>> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    !hasSwatchReferenceShape(value)
  );
}

/*** Resolve a responsive value for the active breakpoint. */
export function resolveResponsive<T>(
  value: Responsive<T> | undefined,
  breakpoint: Breakpoint,
): T | undefined {
  if (value === undefined) return undefined;
  if (!isResponsiveRecord(value)) return value;

  const activeIndex = BREAKPOINT_ORDER.indexOf(breakpoint);
  for (let i = activeIndex; i >= 0; i -= 1) {
    const key = BREAKPOINT_ORDER[i];
    if (!key) continue;
    const candidate = value[key];
    if (candidate !== undefined) return candidate;
  }

  return undefined;
}
