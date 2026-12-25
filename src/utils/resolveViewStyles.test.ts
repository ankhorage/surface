import { describe, expect, test } from 'bun:test';

import type { ViewStyleProps } from '../types/layout';
import type { SurfaceTheme } from '../types/theme';

import { resolveViewStyles } from './resolveViewStyles';

const mockTheme = {
  spacing: { l: 16, m: 8, s: 4 },
  radii: { m: 8 },
  colors: { primary: '#007AFF', surface: '#FFFFFF' },
} as unknown as SurfaceTheme;

describe('resolveViewStyles spacing and responsive layout', () => {
  test('resolves padding and margins correctly', () => {
    const styles = resolveViewStyles(mockTheme, 'base', { p: 's', m: 8 });
    expect(styles.padding).toBe(4);
    expect(styles.margin).toBe(8);
  });

  test('resolves responsive properties', () => {
    const props = { p: { base: 's', lg: 'l' }, direction: { base: 'column', lg: 'row' } } as const;
    expect(resolveViewStyles(mockTheme, 'base', props).padding).toBe(4);
    expect(resolveViewStyles(mockTheme, 'base', props).flexDirection).toBe('column');
    expect(resolveViewStyles(mockTheme, 'lg', props).padding).toBe(16);
    expect(resolveViewStyles(mockTheme, 'lg', props).flexDirection).toBe('row');
  });

  test('resolves gap tokens with native flex layout props', () => {
    const styles = resolveViewStyles(mockTheme, 'base', {
      align: 'center',
      gap: 'm',
      justify: 'space-between',
      wrap: 'wrap',
    });
    expect(styles.alignItems).toBe('center');
    expect(styles.display).toBe('flex');
    expect(styles.gap).toBe(8);
    expect(styles.justifyContent).toBe('space-between');
    expect(styles.flexWrap).toBe('wrap');
  });
});

describe('resolveViewStyles visual and dimension styles', () => {
  test('resolves colors and border styles', () => {
    const styles = resolveViewStyles(mockTheme, 'base', {
      bg: 'primary',
      radius: 'm',
      borderWidth: 1,
      borderColor: 'surface',
    });
    expect(styles.backgroundColor).toBe('#007AFF');
    expect(styles.borderRadius).toBe(8);
    expect(styles.borderWidth).toBe(1);
    expect(styles.borderColor).toBe('#FFFFFF');
  });

  test('resolves spacing tokens for dimension props and preserves raw strings', () => {
    const styles = resolveViewStyles(mockTheme, 'base', {
      width: 'm',
      minHeight: 'l',
      maxWidth: '50%',
    });
    expect(styles.width).toBe(8);
    expect(styles.minHeight).toBe(16);
    expect(styles.maxWidth).toBe('50%');
  });

  test('supports portable raw dimensions across React Native versions', () => {
    const styles = resolveViewStyles(mockTheme, 'base', {
      width: '50%',
      height: 'auto',
      flexBasis: '25%',
    });
    expect(styles.width).toBe('50%');
    expect(styles.height).toBe('auto');
    expect(styles.flexBasis).toBe('25%');
  });

  test('rejects raw dimensions that are not portable React Native values', () => {
    expect(() => resolveViewStyles(mockTheme, 'base', { width: '100vh' })).toThrow(
      'Unsupported Surface dimension',
    );
  });

  test('handles undefined props gracefully', () => {
    const styles = resolveViewStyles(mockTheme, 'base', {});
    expect(styles.padding).toBeUndefined();
    expect(styles.margin).toBeUndefined();
  });
});

describe('resolveViewStyles color contract', () => {
  test('resolves scalar colors identically at every breakpoint', () => {
    for (const breakpoint of ['base', 'sm', 'md', 'lg', 'xl'] as const) {
      const styles = resolveViewStyles(mockTheme, breakpoint, {
        bg: 'primary',
        borderColor: '#12345678',
      });
      expect(styles.backgroundColor).toBe('#007AFF');
      expect(styles.borderColor).toBe('#12345678');
    }
  });

  test('keeps radius and border width responsive beside scalar colors', () => {
    const props = {
      bg: 'surface',
      borderWidth: { base: 1, lg: 2 },
      radius: { base: 0, lg: 'm' },
    } as const;

    expect(resolveViewStyles(mockTheme, 'base', props)).toMatchObject({
      backgroundColor: '#FFFFFF',
      borderRadius: 0,
      borderWidth: 1,
    });
    expect(resolveViewStyles(mockTheme, 'lg', props)).toMatchObject({
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      borderWidth: 2,
    });
  });

  test('rejects breakpoint color records at the type boundary', () => {
    // @ts-expect-error bg accepts scalar colors and swatch references only
    const bg: ViewStyleProps['bg'] = { base: 'primary' };
    // @ts-expect-error borderColor accepts scalar colors and swatch references only
    const borderColor: ViewStyleProps['borderColor'] = { md: 'surface' };

    expect([bg, borderColor]).toHaveLength(2);
  });
});
