import type { ThemeColorSwatchReference } from '@ankhorage/contracts';
import { isRecord } from '@ankhorage/utility/object';

/*** Distinguish a structured swatch reference from scalar colors and responsive records. */
export function isSwatchReference(value: unknown): value is ThemeColorSwatchReference {
  return isRecord(value) && typeof value.color === 'string' && typeof value.step === 'number';
}
