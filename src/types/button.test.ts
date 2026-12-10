import { expect, test } from 'bun:test';

import type { ButtonProps } from './button.js';

/*** Accepts only props that satisfy the Button accessible-name contract. */
function accept(props: ButtonProps): ButtonProps {
  return props;
}

/*** Returns a value whose type may be nullish, to model conditional children. */
function maybe<T>(value: T): T | null | undefined {
  return value;
}

test('accepts text and other always-visible children without an accessibilityLabel', () => {
  accept({ children: 'Save' });
  accept({ children: 42 });
  accept({ children: ['Save', ' now'] });
  accept({ children: 'Save', accessibilityLabel: 'Save changes' });
});

test('accepts explicitly labelled buttons with optional children', () => {
  accept({ accessibilityLabel: 'Open home', leadingIcon: { name: 'home' } });
  accept({ accessibilityLabel: 'Open home', children: undefined });
  accept({ accessibilityLabel: 'Open home', children: null });
  accept({ accessibilityLabel: 'Open home', children: false });
  accept({ accessibilityLabel: 'Open home', children: maybe('Save') });
});

test('requires accessibilityLabel when children can be null, undefined or boolean', () => {
  // @ts-expect-error children omitted without an accessibilityLabel
  accept({ leadingIcon: { name: 'home' } });
  // @ts-expect-error children undefined without an accessibilityLabel
  accept({ children: undefined });
  // @ts-expect-error children null without an accessibilityLabel
  accept({ children: null });
  // @ts-expect-error children boolean without an accessibilityLabel
  accept({ children: false });
  // @ts-expect-error conditional children without an accessibilityLabel
  accept({ children: maybe('Save') });
  // @ts-expect-error conditional boolean children without an accessibilityLabel
  accept({ children: Math.random() > 0.5 && 'Save' });
  expect(true).toBe(true);
});
