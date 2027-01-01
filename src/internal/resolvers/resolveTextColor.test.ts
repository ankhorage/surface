import { getContrastRatio, parseHexColorOrThrow } from '@ankhorage/color-theory';
import type { ThemeConfig } from '@ankhorage/contracts';
import { describe, expect, it } from 'bun:test';

import { createTheme } from '../../features/theme/application/use-cases/createTheme';

import { resolveSurfaceColor } from './resolveSurfaceColor';
import { resolveTextColor } from './resolveTextColor';

describe('resolveTextColor', () => {
  it('uses inverse-surface role foregrounds for semantic text inside inverted scopes', () => {
    const theme = createTheme(undefined, 'light', undefined, true);
    expect(resolveTextColor(theme, 'default', 'primary')).toBe(theme.semantics.brand.onSurfaceText);
    expect(resolveTextColor(theme, 'inverse', 'primary')).toBe(theme.semantics.brand.onSolidText);
  });
  it('maps semantic text emphases through content aliases', () => {
    const theme = createTheme();

    expect(resolveTextColor(theme, 'default')).toBe(theme.semantics.content.default);
    expect(resolveTextColor(theme, 'muted')).toBe(theme.semantics.content.muted);
    expect(resolveTextColor(theme, 'subtle')).toBe(theme.semantics.content.subtle);
    expect(resolveTextColor(theme, 'inverse')).toBe(theme.semantics.content.inverse);
  });

  it('supports semantic colors for shared field and messaging copy', () => {
    const theme = createTheme();

    expect(resolveTextColor(theme, 'default', 'danger')).toBe(
      theme.semantics.action.danger.onSurfaceText,
    );
    expect(resolveTextColor(theme, 'default', 'success')).toBe(
      theme.semantics.success.onSurfaceText,
    );
    expect(resolveTextColor(theme, 'default', 'warning')).toBe(
      theme.semantics.warning.onSurfaceText,
    );
    expect(resolveTextColor(theme, 'default', 'error')).toBe(theme.semantics.error.onSurfaceText);
    expect(resolveTextColor(theme, 'default', 'info')).toBe(theme.semantics.info.onSurfaceText);
  });

  it('uses contrast-selected named foregrounds on the header surface in both modes and polarities', () => {
    const config: ThemeConfig = {
      id: 'violet',
      name: 'Violet',
      light: { primaryColor: '#6D28D9', harmony: 'analogous' },
      dark: { primaryColor: '#6D28D9', harmony: 'analogous' },
    };
    for (const mode of ['light', 'dark'] as const) {
      for (const inverted of [false, true]) {
        const theme = createTheme(config, mode, undefined, inverted);
        const background = parseHexColorOrThrow(theme.semantics.surface.default);
        for (const color of ['primary', 'secondary', 'neutral'] as const) {
          const foreground = resolveTextColor(theme, 'default', color);
          expect(foreground).toBe(resolveSurfaceColor(theme, color).onSurfaceText);
          expect(
            getContrastRatio(parseHexColorOrThrow(foreground), background),
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  it('maps inverse emphasis with a semantic color to role foreground text', () => {
    const theme = createTheme();

    expect(resolveTextColor(theme, 'inverse', 'primary')).toBe(
      theme.semantics.action.primary.onSolidText,
    );
    expect(resolveTextColor(theme, 'inverse', 'error')).toBe(theme.semantics.error.onSolidText);
  });
});
