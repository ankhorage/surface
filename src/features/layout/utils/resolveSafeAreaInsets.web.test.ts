import { expect, test } from 'bun:test';

import { resolveSafeAreaInsets } from './resolveSafeAreaInsets.web';

test('adds CSS safe-area environment values to responsive padding on selected edges', () => {
  expect(
    resolveSafeAreaInsets({
      inheritedEdges: [],
      safeArea: ['top', 'bottom'],
      style: { paddingBottom: 12, paddingTop: 8 },
    }),
  ).toEqual({
    consumedEdges: ['top', 'bottom'],
    style: {
      paddingBottom: 'calc(12px + env(safe-area-inset-bottom, 0px))',
      paddingTop: 'calc(8px + env(safe-area-inset-top, 0px))',
    },
  });
});

test('uses a zero CSS fallback and does not reapply an ancestor-consumed edge', () => {
  expect(
    resolveSafeAreaInsets({
      inheritedEdges: ['top'],
      safeArea: ['top', 'left'],
      style: {},
    }),
  ).toEqual({
    consumedEdges: ['top', 'left'],
    style: { paddingLeft: 'calc(0px + env(safe-area-inset-left, 0px))' },
  });
});
