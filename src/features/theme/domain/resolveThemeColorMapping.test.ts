import { expect, test } from 'bun:test';

import {
  generateColorSwatch,
  getContrastRatio,
  parseHexColorOrThrow,
} from '@ankhorage/color-theory';
import type {
  ThemeColorConfig,
  ThemeColorManualRoleMappings,
  ThemeConfig,
} from '@ankhorage/contracts';

import { resolveSurfaceColor } from '../../../internal/resolvers/resolveSurfaceColor.js';
import { resolveSwatch } from '../../../utils/resolveSwatch.js';
import { createTheme } from '../application/use-cases/createTheme.js';
import { mergeThemeConfig } from '../utils/mergeThemeConfig.js';

const legacy: ThemeConfig = {
  id: 'mapping',
  name: 'Mapping',
  light: { harmony: 'triadic', primaryColor: '#3B82F6' },
  dark: { harmony: 'triadic', primaryColor: '#3B82F6' },
};
const definitions = { brandink: '#7c3aed', sand: '#C2A878' };

/*** Apply one manual light mapping while dark stays generated. */
function withLightRoles(roles: ThemeColorManualRoleMappings): ThemeConfig {
  const colors: ThemeColorConfig = {
    definitions,
    mapping: { light: { strategy: 'manual', roles }, dark: { strategy: 'generated' } },
  };
  return { ...legacy, colors };
}

test('keeps custom anchors exact beside untouched generated swatches', () => {
  const theme = createTheme(withLightRoles({}));
  const generated = createTheme(legacy);

  expect(String(theme.colorSwatches.brandink?.[500])).toBe('#7c3aed');
  expect(String(theme.colorSwatches.sand?.[500])).toBe('#C2A878');
  expect(theme.colorSwatches.sand).toEqual(
    generateColorSwatch(parseHexColorOrThrow('#C2A878')).swatch,
  );
  expect(theme.swatches).toEqual(generated.swatches);
  expect(theme.semantics).toEqual(generated.semantics);
  expect(theme.colors).toEqual(generated.colors);
});

test('rejects custom definitions that would replace a generated source', () => {
  const config = withLightRoles({});
  config.colors = {
    definitions: { primary: '#000000' },
    mapping: { light: { strategy: 'generated' }, dark: { strategy: 'generated' } },
  };

  expect(() => createTheme(config)).toThrow('reserved name');
});

test('maps a palette role through every dependent role semantic in one mode only', () => {
  const config = withLightRoles({ primary: { color: 'brandink', step: 700 } });
  const theme = createTheme(config);
  const swatch = resolveSwatch(theme.colorSwatches, 'brandink');

  expect(theme.semantics.action.primary).toBe(theme.semantics.brand);
  expect(theme.semantics.brand.base).toBe(swatch[700]);
  expect(theme.semantics.brand.hover).toBe(swatch[800]);
  expect(theme.semantics.brand.strong).toBe(swatch[800]);
  expect(theme.semantics.brand.softBg).toBe(swatch[100]);
  expect(theme.colors.primary).toBe(swatch[700]);
  expect(theme.semantics.border.focus).toBe(theme.semantics.brand.outline);
  expect(Object.values(swatch).map(String)).toContain(theme.semantics.content.link);
  expect(theme.semantics.secondary).toEqual(createTheme(legacy).semantics.secondary);
  expect(createTheme(config, 'dark').semantics).toEqual(createTheme(legacy, 'dark').semantics);
});

test('resolves a role mapped to its own generated swatch name without circularity', () => {
  const theme = createTheme(withLightRoles({ secondary: { color: 'secondary', step: 300 } }));

  expect(theme.semantics.secondary.base).toBe(String(theme.swatches.secondary?.[300]));
  expect(theme.colors.secondary).toBe(String(theme.swatches.secondary?.[300]));
});

test('lets brand and action diverge, including their emphasis tokens', () => {
  const theme = createTheme(
    withLightRoles({
      brand: { color: 'sand', step: 600 },
      brandEmphasis: { color: 'sand', step: 900 },
      action: { color: 'brandink', step: 500 },
      actionEmphasis: { color: 'brandink', step: 800 },
    }),
  );

  expect(theme.semantics.brand.base).toBe(resolveSwatch(theme.colorSwatches, 'sand')[600]);
  expect(theme.semantics.brand.hover).toBe(resolveSwatch(theme.colorSwatches, 'sand')[900]);
  expect(theme.semantics.action.primary.base).toBe('#7c3aed');
  expect(theme.semantics.action.primary.hover).toBe(
    resolveSwatch(theme.colorSwatches, 'brandink')[800],
  );

  const inverted = createTheme(theme.config, 'light', null, true);
  expect(inverted.semantics.action.primary.base).toBe('#7c3aed');
  expect(inverted.semantics.brand.base).toBe(theme.semantics.brand.base);
});

test('feeds semantic token mappings into surfaces, content, borders and disabled states', () => {
  const sand = resolveSwatch(createTheme(withLightRoles({})).colorSwatches, 'sand');
  const theme = createTheme(
    withLightRoles({
      background: { color: 'sand', step: 50 },
      surface: { color: 'sand', step: 100 },
      surfaceRaised: { color: 'sand', step: 200 },
      border: { color: 'sand', step: 400 },
      divider: { alpha: 0.375, color: 'sand', step: 300 },
      text: { color: 'sand', step: 950 },
      textMuted: { color: 'sand', step: 800 },
      disabledBg: { color: 'sand', step: 300 },
      disabledText: { color: 'sand', step: 700 },
    }),
  );
  const { semantics, colors } = theme;

  expect([colors.background, semantics.surface.sunken]).toEqual([sand[50], sand[50]]);
  expect([colors.surface, semantics.neutral.surface]).toEqual([sand[100], sand[100]]);
  expect(semantics.surface.overlay).toBe(sand[200]);
  expect([colors.border, semantics.border.subtle]).toEqual([sand[400], sand[400]]);
  expect(semantics.border.divider).toMatch(/^rgba\(\d+, \d+, \d+, 0\.375\)$/);
  expect([colors.text, semantics.content.icon]).toEqual([sand[950], sand[950]]);
  expect(colors.textSecondary).toBe(sand[800]);
  expect(semantics.brand.disabledBg).toBe(sand[300]);
  expect(semantics.content.disabled).toBe(sand[700]);
});

test('lets the neutral mapping drive unmapped neutral tokens', () => {
  const theme = createTheme(withLightRoles({ neutral: { color: 'sand', step: 600 } }));
  const sand = resolveSwatch(theme.colorSwatches, 'sand');

  expect(theme.colors.background).toBe(sand[50]);
  expect(theme.colors.text).toBe(sand[900]);
  expect(theme.semantics.action.neutral.base).toBe(sand[600]);
});

test('maps status roles and treats error as the danger alias', () => {
  const viaError = createTheme(withLightRoles({ error: { color: 'brandink', step: 600 } }));
  const viaDanger = createTheme(withLightRoles({ danger: { color: 'brandink', step: 600 } }));

  expect(viaError.semantics).toEqual(viaDanger.semantics);
  expect(viaError.semantics.error).toBe(viaError.semantics.action.danger);
  expect(viaError.colors.error).toBe(resolveSwatch(viaError.colorSwatches, 'brandink')[600]);
  expect(() =>
    createTheme(
      withLightRoles({
        danger: { color: 'sand', step: 600 },
        error: { color: 'sand', step: 600 },
      }),
    ),
  ).toThrow('both');
});

test('keeps foregrounds readable and records failures for hostile manual choices', () => {
  const theme = createTheme(
    withLightRoles({
      background: { color: 'sand', step: 950 },
      surface: { color: 'sand', step: 500 },
      primary: { color: 'sand', step: 500 },
    }),
  );
  const { base, onSolidText } = theme.semantics.brand;

  expect(
    getContrastRatio(parseHexColorOrThrow(base), parseHexColorOrThrow(onSolidText)),
  ).toBeGreaterThanOrEqual(4.5);
  expect(theme.colorDiagnostics.selections.some(({ result }) => !result.selected)).toBe(true);
});

test('fails explicitly for translucent paints that contrast policy would have to compose', () => {
  expect(() =>
    createTheme(withLightRoles({ primary: { alpha: 0.5, color: 'sand', step: 500 } })),
  ).toThrow('composition');
  expect(() =>
    resolveSurfaceColor(createTheme(), { color: 'primary', step: 500, alpha: 0 }),
  ).toThrow('composition');
});

test('derives complete role semantics for an exact reference on normal and inverted surfaces', () => {
  const reference = { alpha: 1, color: 'primary', step: 800 } as const;
  const theme = createTheme(legacy);
  const inverted = createTheme(legacy, 'light', null, true);
  const role = resolveSurfaceColor(theme, reference);
  const inverse = resolveSurfaceColor(inverted, reference);

  expect(role.base).toBe(theme.swatches.primary[800]);
  expect(role.hover).toBe(theme.swatches.primary[900]);
  expect(role.disabledBg).toBe(theme.semantics.neutral.disabledBg);
  expect(inverse.base).toBe(role.base);
  expect(inverse.onSurfaceText).not.toBe(role.onSurfaceText);
  expect(
    getContrastRatio(
      parseHexColorOrThrow(inverse.onSurfaceText),
      parseHexColorOrThrow(inverted.semantics.surface.default),
    ),
  ).toBeGreaterThanOrEqual(4.5);
});

test('replaces overriding references whole instead of inheriting their alpha', () => {
  const base = withLightRoles({
    divider: { alpha: 0.2, color: 'sand', step: 300 },
    error: { color: 'sand', step: 600 },
  });
  const merged = mergeThemeConfig(base, {
    colors: {
      definitions: {},
      mapping: {
        light: {
          strategy: 'manual',
          roles: {
            divider: { color: 'brandink', step: 200 },
            danger: { color: 'brandink', step: 600 },
          },
        },
        dark: { strategy: 'generated' },
      },
    },
  });

  expect(merged.colors?.mapping.light).toEqual({
    strategy: 'manual',
    roles: { divider: { color: 'brandink', step: 200 }, danger: { color: 'brandink', step: 600 } },
  });
  expect(merged.colors?.definitions).toEqual(definitions);
});
