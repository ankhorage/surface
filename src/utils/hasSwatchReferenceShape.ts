import type { ThemeColorSwatchReference } from '@ankhorage/contracts';
import { isRecord } from '@ankhorage/utility/object';

/***
 * Decide whether a color input is structured as a swatch reference rather than a scalar color or a
 * responsive record. It selects the resolution path only, so that an invalid step or alpha reaches
 * the paint resolver and fails there instead of being read as something else.
 */
export function hasSwatchReferenceShape(value: unknown): value is ThemeColorSwatchReference {
  return isRecord(value) && typeof value.color === 'string' && typeof value.step === 'number';
}
