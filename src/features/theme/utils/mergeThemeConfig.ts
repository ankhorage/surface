import type { ThemeConfig } from '@ankhorage/contracts';
import { deepMerge, isRecord } from '@ankhorage/utility/object';

import { hasSwatchReferenceShape } from '../../../utils/hasSwatchReferenceShape.js';

/*** Merge theme overrides while replacing each swatch reference as one indivisible value. */
export function mergeThemeConfig(base: ThemeConfig, override: Partial<ThemeConfig>): ThemeConfig {
  return replaceSwatchReferences(deepMerge(base, override), override) as ThemeConfig;
}

/*** Restore overriding references whole, so omitted alpha is never inherited. */
function replaceSwatchReferences(merged: unknown, override: unknown): unknown {
  if (hasSwatchReferenceShape(override)) return override;
  if (!isRecord(merged) || !isRecord(override)) return merged;
  // The legacy `error` alias and `danger` name one role; the override wins.
  const replaced = override.danger ? 'error' : override.error ? 'danger' : undefined;
  const overrides = new Map(Object.entries(override));
  return Object.fromEntries(
    Object.entries(merged)
      .filter(([key, value]) => key !== replaced || !hasSwatchReferenceShape(value))
      .map(([key, value]) => [key, replaceSwatchReferences(value, overrides.get(key))]),
  );
}
