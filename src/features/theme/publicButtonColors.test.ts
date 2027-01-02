import { describe, expect, test } from 'bun:test';

import { resolveButtonColors as canonicalResolveButtonColors } from '../../internal/resolvers/resolveInteractiveColors';

import {
  type ButtonVariant,
  createTheme,
  type InteractionState,
  resolveButtonColors,
  resolveSurfaceColor,
  type SurfaceColorValue,
  type SurfaceTheme,
} from './public';

const idle: InteractionState = { disabled: false, focused: false, hovered: false, pressed: false };
const hovered: InteractionState = { ...idle, hovered: true };
const pressed: InteractionState = { ...idle, hovered: true, pressed: true };
const variants: readonly ButtonVariant[] = ['solid', 'soft', 'outline', 'ghost'];
const colors: readonly SurfaceColorValue[] = [
  'primary',
  'secondary',
  'danger',
  'neutral',
  { color: 'primary', step: 500 },
  { alpha: 0.4, color: 'primary', step: 500 },
];

/*** Paint triple of one button state. */
const paint = (backgroundColor: string, borderColor: string, contentColor: string) => ({
  backgroundColor,
  borderColor,
  contentColor,
});

/*** List the expected idle, hovered and pressed paints of the filled variants. */
function expectedFilledColors(role: ReturnType<typeof resolveSurfaceColor>) {
  return {
    solid: [
      paint(role.base, role.strong, role.onSolidText),
      paint(role.hover, role.strong, role.onHoverText),
      paint(role.strong, role.base, role.onStrongText),
    ],
    soft: [
      paint(role.softBg, 'transparent', role.onSoftText),
      paint(role.softHover, 'transparent', role.onSoftHoverText),
      paint(role.softActive, 'transparent', role.onSoftActiveText),
    ],
  };
}

/*** List the expected idle, hovered and pressed paints of a transparent variant. */
function expectedTransparentColors(
  role: ReturnType<typeof resolveSurfaceColor>,
  borderColor: string,
) {
  return [
    paint('transparent', borderColor, role.onSurfaceText),
    paint(role.softHover, borderColor, role.onSoftHoverText),
    paint(role.softActive, borderColor, role.onSoftActiveText),
  ];
}

/*** Assert every variant and interaction state of one theme and color. */
function expectButtonColors(theme: SurfaceTheme, color: SurfaceColorValue): void {
  const role = resolveSurfaceColor(theme, color);
  const filled = expectedFilledColors(role);
  const expected = new Map<ButtonVariant, ReturnType<typeof paint>[]>([
    ['solid', filled.solid],
    ['soft', filled.soft],
    ['outline', expectedTransparentColors(role, role.outline)],
    ['ghost', expectedTransparentColors(role, 'transparent')],
  ]);

  for (const variant of variants) {
    const resolve = (state: InteractionState) =>
      resolveButtonColors(theme, { color, state, variant });

    expect([idle, hovered, pressed].map(resolve)).toEqual(expected.get(variant) ?? []);
    expect(resolve({ ...pressed, disabled: true })).toEqual(
      paint(
        theme.semantics.surface.disabled,
        theme.semantics.border.subtle,
        theme.semantics.content.disabled,
      ),
    );
  }
}

describe('public button color resolver', () => {
  test('is the same implementation Surface buttons use', () => {
    expect(resolveButtonColors).toBe(canonicalResolveButtonColors);
  });

  for (const mode of ['light', 'dark'] as const) {
    for (const inverted of [false, true]) {
      test(`keeps variant, state and role semantics (${mode}, inverted: ${inverted})`, () => {
        const theme = createTheme(undefined, mode, null, inverted);

        for (const color of colors) expectButtonColors(theme, color);
      });
    }
  }

  test('carries swatch alpha into the resolved paint', () => {
    const theme = createTheme();
    const solid = (alpha: number) =>
      resolveButtonColors(theme, {
        color: { color: 'primary', step: 500, alpha },
        state: idle,
        variant: 'solid',
      }).backgroundColor;

    expect(solid(0.4)).not.toBe(solid(1));
  });
});
