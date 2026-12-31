import { describe, expect, it } from 'bun:test';

import { createTheme } from '../../features/theme/application/use-cases/createTheme';

import { resolveDensityRecipe } from './resolveDensityRecipe';
import { resolveInteractionTarget } from './resolveInteractionTarget';
import { resolvePageGutter } from './resolvePageGutter';
import { resolveTextStyles } from './resolveTextStyles';

const theme = createTheme();

describe('canonical design geometry', () => {
  it('provides the canonical spacing scale and accepts overrides', () => {
    expect(theme.spacing).toEqual({
      none: 0,
      xxs: 2,
      xs: 4,
      s: 8,
      sm: 12,
      m: 16,
      l: 24,
      xl: 32,
      xxl: 48,
    });
    const overridden = createTheme({ ...theme.config, tokens: { spacing: { sm: 10 } } });
    expect(overridden.spacing.sm).toBe(10);
  });

  it('keeps display larger than the large title', () => {
    const display = resolveTextStyles(theme, { variant: 'display' });

    expect([display.fontSize, display.lineHeight]).toEqual([40, 48]);
    expect(theme.typography.headings[1]).toMatchObject({ size: 32, lineHeight: 40 });
  });

  it('selects size and spacing roles by density without rescaling tokens', () => {
    expect(resolveDensityRecipe(theme)).toEqual({
      cardPadding: 16,
      cardRadius: 16,
      controlSize: 'm',
      fieldSize: 'm',
      groupGap: 16,
      relatedGap: 8,
      sectionGap: 24,
    });
    expect(resolveDensityRecipe(theme, 'compact')).toEqual({
      cardPadding: 12,
      cardRadius: 8,
      controlSize: 's',
      fieldSize: 'm',
      groupGap: 12,
      relatedGap: 8,
      sectionGap: 24,
    });
  });
});

describe('canonical target and gutter geometry', () => {
  it.each([
    [undefined, 48],
    ['unknown', 48],
    ['mixed', 48],
    ['pen', 48],
    ['coarse', 48],
    ['fine', 28],
  ] as const)('resolves the %s pointer target', (modality, size) => {
    expect(resolveInteractionTarget(modality)).toMatchObject({ floor: 24, size });
  });

  it.each([
    [0, 16],
    [479, 16],
    [480, 16],
    [767, 16],
    [768, 24],
    [1023, 24],
    [1024, 32],
    [1280, 32],
  ])('resolves the page gutter at %p available', (width, gutter) => {
    expect(resolvePageGutter(theme, width)).toBe(gutter);
  });
});
