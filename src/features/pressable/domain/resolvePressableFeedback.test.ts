import { describe, expect, it } from 'bun:test';

import { resolvePressableFeedback } from './resolvePressableFeedback';

const highlightColor = '#d6e4ff';

describe('resolvePressableFeedback', () => {
  it('uses native Android ripple for auto and explicit ripple feedback', () => {
    for (const feedback of ['auto', 'ripple'] as const) {
      expect(
        resolvePressableFeedback({
          disabled: false,
          feedback,
          highlightColor,
          platform: 'android',
          pressed: true,
        }),
      ).toEqual({ androidRipple: { color: highlightColor }, style: undefined });
    }
  });

  it('uses opacity where native Android ripple is unavailable', () => {
    for (const feedback of ['auto', 'ripple', 'opacity'] as const) {
      expect(
        resolvePressableFeedback({
          disabled: false,
          feedback,
          highlightColor,
          platform: 'web',
          pressed: true,
        }),
      ).toEqual({ androidRipple: undefined, style: { opacity: 0.64 } });
    }
  });

  it('uses the theme highlight color for highlight feedback', () => {
    expect(
      resolvePressableFeedback({
        disabled: false,
        feedback: 'highlight',
        highlightColor,
        platform: 'ios',
        pressed: true,
      }),
    ).toEqual({ androidRipple: undefined, style: { backgroundColor: highlightColor } });
  });

  it('suppresses every feedback mechanism for disabled input', () => {
    expect(resolveDisabledOpacity()).toEqual({ androidRipple: undefined, style: undefined });
    expect(resolveDisabledRipple()).toEqual({ androidRipple: undefined, style: undefined });
    expect(resolveNoneFeedback()).toEqual({ androidRipple: undefined, style: undefined });
  });
});

function resolveDisabledOpacity() {
  return resolvePressableFeedback({
    disabled: true,
    feedback: 'opacity',
    highlightColor,
    platform: 'ios',
    pressed: true,
  });
}

function resolveNoneFeedback() {
  return resolvePressableFeedback({
    disabled: false,
    feedback: 'none',
    highlightColor,
    platform: 'ios',
    pressed: true,
  });
}

function resolveDisabledRipple() {
  return resolvePressableFeedback({
    disabled: true,
    feedback: 'ripple',
    highlightColor,
    platform: 'android',
    pressed: true,
  });
}
