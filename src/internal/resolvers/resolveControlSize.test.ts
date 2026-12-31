import { describe, expect, it } from 'bun:test';

import { createTheme } from '../../features/theme/application/use-cases/createTheme';
import type { ControlSize } from '../../types/control';

import { resolveControlSize } from './resolveControlSize';
import { resolveTextStyles } from './resolveTextStyles';

const theme = createTheme();
const sizes: readonly ControlSize[] = ['s', 'm', 'l'];

describe('resolveControlSize', () => {
  it('resolves the canonical height, padding, radius, glyph and gap of each size', () => {
    const resolved = sizes.map((size) => resolveControlSize(theme, size));

    expect(resolved.map((entry) => entry.minHeight)).toEqual([32, 40, 48]);
    expect(resolved.map((entry) => entry.paddingHorizontal)).toEqual([8, 12, 16]);
    expect(resolved.map((entry) => entry.borderRadius)).toEqual([8, 8, 8]);
    expect(resolved.map((entry) => entry.iconSize)).toEqual([16, 18, 20]);
    expect(resolved.map((entry) => entry.iconGap)).toEqual([4, 8, 8]);
    expect(resolveControlSize(theme).minHeight).toBe(40);
  });

  it.each(['label', 'input'] as const)(
    'includes the border in the height of %s text',
    (content) => {
      for (const size of sizes) {
        const resolved = resolveControlSize(theme, size, content);
        const { lineHeight = 0 } = resolveTextStyles(theme, { variant: resolved.textVariant });

        expect(lineHeight + (resolved.paddingVertical + resolved.borderWidth) * 2).toBe(
          resolved.minHeight,
        );
      }
    },
  );

  it('keeps token overrides as the single spacing source', () => {
    const overridden = { ...theme, spacing: { ...theme.spacing, sm: 10 } };

    expect(resolveControlSize(overridden, 'm').paddingHorizontal).toBe(10);
  });
});
