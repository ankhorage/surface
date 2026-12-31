import { describe, expect, it } from 'bun:test';

import { createTheme } from '../../../theme/application/use-cases/createTheme';

import { resolveTextInputPresentation } from './resolveTextInputPresentation';

const theme = createTheme();

describe('resolveTextInputPresentation accessory geometry', () => {
  it('takes no space for an absent, unreserved accessory', () => {
    const presentation = resolveTextInputPresentation(theme, {}, false);

    expect(presentation.leadingAccessoryStyle).toBeNull();
    expect(presentation.trailingAccessoryStyle).toBeNull();
  });

  it('keeps a reserved slot identical across accessory transitions', () => {
    const props = { leadingAccessoryWidth: 20, trailingAccessoryWidth: 32 };
    const empty = resolveTextInputPresentation(theme, props, false);
    const filled = resolveTextInputPresentation(
      theme,
      { ...props, leadingAccessory: 'a', trailingAccessory: 'b' },
      false,
    );

    expect(filled.leadingAccessoryStyle).toEqual(empty.leadingAccessoryStyle);
    expect(filled.trailingAccessoryStyle).toEqual(empty.trailingAccessoryStyle);
    expect(filled.containerStyle).toEqual(empty.containerStyle);
    expect(empty.leadingAccessoryStyle?.width).toBe(20);
    expect(empty.trailingAccessoryStyle?.width).toBe(32);
  });

  it('gives accessories the control height without adding layout height', () => {
    for (const size of ['s', 'm', 'l'] as const) {
      const presentation = resolveTextInputPresentation(
        theme,
        { size, trailingAccessory: 'x' },
        false,
      );
      const slot = presentation.trailingAccessoryStyle;

      expect(slot?.height).toBe(Number(presentation.containerStyle.minHeight) - 2);
      expect(Number(slot?.height) + Number(slot?.marginVertical) * 2).toBe(
        Number(presentation.inputStyle.minHeight),
      );
    }
  });

  it('lets the field and its text shrink inside flex parents', () => {
    const presentation = resolveTextInputPresentation(theme, {}, false);

    expect(presentation.containerStyle.minWidth).toBe(0);
    expect(presentation.inputStyle.minWidth).toBe(0);
  });
});

describe('resolveTextInputPresentation control geometry', () => {
  it('keeps the bordered field at the canonical visible height', () => {
    for (const [size, height, padding] of [
      ['s', 32, 8],
      ['m', 40, 12],
      ['l', 48, 16],
    ] as const) {
      const { containerStyle, inputStyle } = resolveTextInputPresentation(theme, { size }, false);

      expect(containerStyle.minHeight).toBe(height);
      expect(containerStyle.paddingHorizontal).toBe(padding);
      expect(
        Number(inputStyle.minHeight) +
          (Number(containerStyle.paddingVertical) + Number(containerStyle.borderWidth)) * 2,
      ).toBe(height);
    }
  });
});

describe('shared field frame presentation', () => {
  it('resolves focus, invalid, disabled and read-only through the same frame', () => {
    const normal = resolveTextInputPresentation(theme, {}, false);
    const focused = resolveTextInputPresentation(theme, {}, true);
    const invalid = resolveTextInputPresentation(theme, { invalid: true }, true);
    const disabled = resolveTextInputPresentation(theme, { disabled: true }, true);
    const readOnly = resolveTextInputPresentation(theme, { readOnly: true }, false);

    expect(focused.containerStyle.borderColor).not.toBe(normal.containerStyle.borderColor);
    expect(invalid.containerStyle.borderColor).not.toBe(focused.containerStyle.borderColor);
    expect(disabled.containerStyle.backgroundColor).not.toBe(normal.containerStyle.backgroundColor);
    expect(readOnly.containerStyle.backgroundColor).not.toBe(normal.containerStyle.backgroundColor);
  });
});
