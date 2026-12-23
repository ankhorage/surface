import { describe, expect, test } from 'bun:test';

import { COLOR_SWATCH_STEPS } from '@ankhorage/color-theory';

import {
  createTheme,
  isSwatchReference,
  resolveSurfaceColor,
  resolveTextColor,
} from '../features/theme/public.js';
import type { SurfaceColorValue } from '../types/surfaceColor.js';

const MALFORMED = [
  undefined,
  null,
  'primary',
  500,
  [],
  {},
  { base: 'primary' },
  { color: 'primary' },
  { step: 500 },
  { color: 1, step: 500 },
  { color: 'primary', step: '500' },
  { color: 'primary', step: 550 },
  { color: 'primary', step: 500, alpha: -0.1 },
  { alpha: 1.1, color: 'primary', step: 500 },
  { color: 'primary', step: 500, alpha: Number.NaN },
  { color: 'primary', step: 500, alpha: Number.POSITIVE_INFINITY },
  { alpha: '0.5', color: 'primary', step: 500 },
  { alpha: null, color: 'primary', step: 500 },
];

describe('isSwatchReference', () => {
  test('accepts every canonical step with omitted, zero, fractional and full alpha', () => {
    for (const step of COLOR_SWATCH_STEPS) {
      expect(isSwatchReference({ color: 'primary', step })).toBe(true);
    }
    for (const alpha of [undefined, 0, 0.5, 1]) {
      expect(isSwatchReference({ color: 'primary', step: 500, alpha })).toBe(true);
    }
  });

  test('checks the shape only and leaves the swatch name to resolution', () => {
    const reference = { color: 'unknown', step: 500 } as const;

    expect(isSwatchReference(reference)).toBe(true);
    expect(() => resolveTextColor(createTheme(), 'default', reference)).toThrow(
      'Unknown color swatch',
    );
  });

  test('rejects values that are not well-formed swatch references', () => {
    expect(MALFORMED.filter(isSwatchReference)).toEqual([]);
  });

  test('keeps resolvers failing on structured colors the guard rejects', () => {
    const theme = createTheme();
    const invalid = [
      { color: 'primary', step: 550 },
      { alpha: 2, color: 'primary', step: 500 },
    ] as unknown as SurfaceColorValue[];

    for (const reference of invalid) {
      expect(() => resolveSurfaceColor(theme, reference)).toThrow('[surface]');
      expect(() => resolveTextColor(theme, 'default', reference)).toThrow('[surface]');
    }
  });
});
