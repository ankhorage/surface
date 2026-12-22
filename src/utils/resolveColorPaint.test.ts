import { expect, test } from 'bun:test';

import type { ThemeRecipeOverrideValue } from '@ankhorage/contracts';

import { resolveResponsive } from '../core/responsive/resolve.js';
import { createTheme } from '../features/theme/application/use-cases/createTheme.js';
import { resolveTextColor } from '../internal/resolvers/resolveTextColor.js';

import { resolveColorPaint } from './resolveColorPaint.js';
import { resolveSwatch } from './resolveSwatch.js';
import { resolveViewStyles } from './resolveViewStyles.js';

const theme = createTheme();
const step = theme.swatches.primary[300];

test('preserves scalar tokens, raw strings and transparent colors', () => {
  expect(resolveColorPaint(theme, 'primary')).toBe(theme.colors.primary);
  expect(resolveColorPaint(theme, 'transparent')).toBe('transparent');
  expect(resolveColorPaint(theme, '#12345678')).toBe('#12345678');
  expect(resolveColorPaint(theme, undefined)).toBeUndefined();
});

test('applies alpha to the selected paint without rounding', () => {
  const rgb = [1, 3, 5].map((at) => Number.parseInt(step.slice(at, at + 2), 16)).join(', ');
  const paint = (alpha?: number) =>
    resolveColorPaint(theme, { color: 'primary', step: 300, alpha });

  expect(paint()).toBe(step);
  expect(paint(1)).toBe(step);
  expect(paint(0)).toBe(`rgba(${rgb}, 0)`);
  expect(paint(0.123456789)).toBe(`rgba(${rgb}, 0.123456789)`);
  expect(paint(1e-7)).not.toContain('e-');
  expect(() => paint(1.5)).toThrow(RangeError);
});

test('never substitutes another color for an unknown reference', () => {
  expect(() => resolveColorPaint(theme, { color: 'missing', step: 500 })).toThrow('Unknown');
  expect(() => resolveColorPaint(theme, { color: 'secondary', step: 500 })).toThrow('Unknown');
});

test('resolves a recipe color reference at the text boundary', () => {
  const recipe: ThemeRecipeOverrideValue = { color: 'danger', step: 700 };
  if (typeof recipe !== 'object') throw new Error('Expected a reference.');

  expect(resolveTextColor(theme, 'muted', recipe)).toBe(
    resolveSwatch(theme.colorSwatches, 'danger')[700],
  );
});

test('treats a swatch reference as a value, both directly and per breakpoint', () => {
  const reference = { color: 'primary', step: 300 } as const;

  expect(resolveResponsive(reference, 'lg')).toBe(reference);
  expect(resolveViewStyles(theme, 'lg', { bg: reference }).backgroundColor).toBe(step);
  expect(
    resolveViewStyles(theme, 'lg', { borderColor: { base: 'border', md: reference } }).borderColor,
  ).toBe(step);
});
