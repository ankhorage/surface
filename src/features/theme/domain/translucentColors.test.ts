import { expect, test } from 'bun:test';

import { composeSourceOver, getContrastRatio, parseHexColorOrThrow } from '@ankhorage/color-theory';
import type { ThemeColorManualRoleMappings, ThemeConfig } from '@ankhorage/contracts';

import { resolveButtonColors } from '../../../internal/resolvers/resolveInteractiveColors.js';
import { resolveSurfaceColor } from '../../../internal/resolvers/resolveSurfaceColor.js';
import { resolveSwatch } from '../../../utils/resolveSwatch.js';
import { createTheme } from '../application/use-cases/createTheme.js';

const hex = parseHexColorOrThrow;
const generated = createTheme();

/*** Apply the same manual mapping to both modes. */
function withRoles(roles: ThemeColorManualRoleMappings): ThemeConfig {
  const mapping = { strategy: 'manual', roles } as const;
  return {
    ...generated.config,
    colors: { definitions: {}, mapping: { light: mapping, dark: mapping } },
  };
}

/*** Find one recorded contrast measurement. */
function measured(theme: ReturnType<typeof createTheme>, id: string) {
  const diagnostic = theme.colorDiagnostics.contrasts.find((entry) => entry.id === id);
  if (!diagnostic) throw new Error(`Missing contrast ${id}.`);
  return diagnostic;
}

test('accepts every alpha on every mapping target except the root background', () => {
  const targets = [
    'action',
    'actionEmphasis',
    'border',
    'brand',
    'brandEmphasis',
    'danger',
    'disabledBg',
    'disabledText',
    'divider',
    'error',
    'info',
    'neutral',
    'primary',
    'quaternary',
    'secondary',
    'success',
    'surface',
    'surfaceRaised',
    'tertiary',
    'text',
    'textMuted',
    'warning',
  ] as const;

  for (const target of targets) {
    for (const alpha of [0, 0.5, 1]) {
      const config = withRoles({ [target]: { alpha, color: 'primary', step: 600 } });
      expect(() => createTheme(config, 'light')).not.toThrow();
      expect(() => createTheme(config, 'dark', null, true)).not.toThrow();
    }
  }
});

test('accepts an opaque root background with omitted or full alpha in both modes', () => {
  const background = { color: 'neutral', step: 50 } as const;

  for (const reference of [background, { ...background, alpha: 1 } as const]) {
    for (const mode of ['light', 'dark'] as const) {
      const theme = createTheme(withRoles({ background: reference }), mode);
      expect(theme.colors.background).toBe(resolveSwatch(theme.colorSwatches, 'neutral')[50]);
    }
  }
});

test('rejects a translucent root background, as the owner contract requires', () => {
  for (const alpha of [0, 0.5]) {
    // @ts-expect-error The contract only admits an opaque root background.
    const config = withRoles({ background: { alpha, color: 'neutral', step: 50 } });
    expect(() => createTheme(config)).toThrow('must be opaque');
  }
});

test('keeps role alpha on the referenced paint and measures it over both surfaces', () => {
  const theme = createTheme(withRoles({ primary: { alpha: 0.5, color: 'danger', step: 600 } }));
  const source = hex(resolveSwatch(theme.colorSwatches, 'danger')[600]);
  const { base, hover, onSolidText } = theme.semantics.action.primary;

  expect([base, theme.colors.primary, theme.semantics.brand.base]).toEqual([base, base, base]);
  expect(base).toMatch(/^rgba\(.*, 0\.5\)$/);
  expect(hover).toBe(resolveSwatch(theme.colorSwatches, 'danger')[700]);
  for (const [id, against] of [
    ['background', theme.semantics.neutral.bg],
    ['surface', theme.semantics.surface.default],
  ] as const) {
    const diagnostic = measured(theme, `brand.base@${id}`);
    expect(diagnostic.background).toBe(composeSourceOver(source, 0.5, hex(against)));
    expect(String(diagnostic.foreground)).toBe(onSolidText);
  }
});

test('composes translucent surfaces and content before measuring them', () => {
  const theme = createTheme(
    withRoles({
      surface: { alpha: 0.25, color: 'primary', step: 500 },
      text: { alpha: 0.75, color: 'neutral', step: 900 },
    }),
  );
  const background = hex(theme.semantics.neutral.bg);
  const surface = composeSourceOver(
    hex(resolveSwatch(theme.colorSwatches, 'primary')[500]),
    0.25,
    background,
  );
  const diagnostic = measured(theme, 'content.default/surface@background');
  const text = hex(resolveSwatch(theme.colorSwatches, 'neutral')[900]);

  expect(theme.semantics.surface.default).toMatch(/0\.25\)$/);
  expect(diagnostic.background).toBe(surface);
  expect(diagnostic.foreground).toBe(composeSourceOver(text, 0.75, surface));
  expect(
    theme.colorDiagnostics.selections
      .find(({ id }) => id === 'content.link')
      ?.result.candidates[0]?.contrasts.find(({ id }) => id === 'surface')?.against,
  ).toBe(surface);
});

test('measures a translucent disabled pair over each surface it can sit on', () => {
  const theme = createTheme(
    withRoles({
      disabledBg: { alpha: 0.4, color: 'neutral', step: 500 },
      disabledText: { alpha: 0, color: 'neutral', step: 900 },
    }),
  );

  for (const id of ['background', 'surface']) {
    const diagnostic = measured(theme, `brand.disabled@${id}`);
    expect(diagnostic.foreground).toBe(diagnostic.background);
    expect(diagnostic.passes).toBeFalse();
  }
});

test('carries reference alpha into rendered control states and contrast selection', () => {
  const state = { disabled: false, focused: false, hovered: false, pressed: false };
  const color = { alpha: 0, color: 'primary', step: 500 } as const;
  const solid = resolveButtonColors(generated, { color, state, variant: 'solid' });
  const hovered = resolveButtonColors(generated, {
    color,
    state: { ...state, hovered: true },
    variant: 'solid',
  });

  expect(solid.backgroundColor).toMatch(/^rgba\(.*, 0\)$/);
  expect(hovered.backgroundColor).toBe(generated.swatches.primary[600]);
  expect(
    getContrastRatio(hex(solid.contentColor), hex(generated.semantics.surface.default)),
  ).toBeGreaterThanOrEqual(4.5);
});

test('keeps mapped emphasis alpha on the hover paint', () => {
  const theme = createTheme(
    withRoles({ brandEmphasis: { alpha: 0.5, color: 'primary', step: 800 } }),
  );

  expect(theme.semantics.brand.hover).toMatch(/0\.5\)$/);
  expect(measured(theme, 'brand.hover@surface').foreground).toBe(
    hex(theme.semantics.brand.onHoverText),
  );
});

test('re-measures translucent role fills against inverted surfaces', () => {
  const reference = { alpha: 0, color: 'primary', step: 500 } as const;
  const inverted = createTheme(generated.config, 'light', null, true);
  const mapped = createTheme(withRoles({ primary: reference }), 'light', null, true);
  const surface = hex(inverted.semantics.surface.default);

  for (const role of [resolveSurfaceColor(inverted, reference), mapped.semantics.action.primary]) {
    expect(getContrastRatio(hex(role.onSolidText), surface)).toBeGreaterThanOrEqual(4.5);
  }
});
