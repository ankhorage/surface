import { expect, test } from 'bun:test';

import type { ThemeRecipeOverrideValue } from '@ankhorage/contracts';

import { resolveResponsive } from '../core/responsive/resolve.js';
import { createTheme } from '../features/theme/application/use-cases/createTheme.js';
import { resolveButtonColors } from '../internal/resolvers/resolveInteractiveColors.js';
import { resolveSurfaceColor } from '../internal/resolvers/resolveSurfaceColor.js';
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

test('treats a swatch reference as a value, both responsively and as a view color', () => {
  const reference = { color: 'primary', step: 300 } as const;

  expect(resolveResponsive(reference, 'lg')).toBe(reference);
  expect(resolveViewStyles(theme, 'lg', { bg: reference }).backgroundColor).toBe(step);
  expect(resolveViewStyles(theme, 'lg', { borderColor: reference }).borderColor).toBe(step);
});

test('rejects color inputs that are neither strings nor swatch references', () => {
  const invalid: unknown[] = [
    { base: 'primary' },
    { sm: 'primary' },
    { md: 'primary' },
    { lg: 'primary' },
    { xl: 'primary' },
    { base: { color: 'primary', step: 300 } },
    {},
    { color: 'primary' },
    { step: 300 },
    { color: 'primary', step: '300' },
    ['primary'],
    null,
    0,
    false,
  ];
  const state = { disabled: false, focused: false, hovered: false, pressed: false };

  for (const value of invalid) {
    const color = value as never;
    for (const resolve of [
      () => resolveColorPaint(theme, color),
      () => resolveViewStyles(theme, 'lg', { bg: color }),
      () => resolveViewStyles(theme, 'lg', { borderColor: color }),
      () => resolveSurfaceColor(theme, color),
      () => resolveTextColor(theme, 'muted', color),
      () => resolveButtonColors(theme, { color, state, variant: 'solid' }),
    ]) {
      expect(resolve).toThrow(TypeError);
    }
  }
});

test('fails on a swatch reference with an invalid step or alpha instead of painting it', () => {
  for (const reference of [
    { color: 'primary', step: 550 },
    { alpha: 2, color: 'primary', step: 300 },
    { alpha: '0.5', color: 'primary', step: 300 },
  ]) {
    expect(() => resolveColorPaint(theme, reference as never)).toThrow('[surface]');
  }
});
