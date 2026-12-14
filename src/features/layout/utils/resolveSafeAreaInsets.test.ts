import { expect, test } from 'bun:test';

import { resolveSafeAreaInsets } from './resolveSafeAreaInsets';

const insets = { bottom: 16, left: 4, right: 4, top: 24 };

test('resolveSafeAreaInsets adds selected system edges to responsive padding', () => {
  expect(
    resolveSafeAreaInsets({
      inheritedEdges: [],
      insets,
      safeArea: ['top', 'right', 'bottom', 'left'],
      style: { padding: 8, paddingTop: 12 },
    }),
  ).toEqual({
    consumedEdges: ['top', 'right', 'bottom', 'left'],
    style: { paddingBottom: 24, paddingLeft: 12, paddingRight: 12, paddingTop: 36 },
  });
});

test('resolveSafeAreaInsets only applies the selected edges', () => {
  expect(
    resolveSafeAreaInsets({
      inheritedEdges: [],
      insets,
      safeArea: ['top', 'bottom'],
      style: { paddingVertical: 6 },
    }),
  ).toEqual({
    consumedEdges: ['top', 'bottom'],
    style: { paddingBottom: 22, paddingTop: 30 },
  });
});

test('resolveSafeAreaInsets preserves the parent boundary and skips already consumed inset edges', () => {
  expect(
    resolveSafeAreaInsets({
      inheritedEdges: ['top'],
      insets,
      safeArea: ['top', 'bottom'],
      style: { padding: 8 },
    }),
  ).toEqual({
    consumedEdges: ['top', 'bottom'],
    style: { paddingBottom: 24 },
  });
});

test('resolveSafeAreaInsets leaves View layout unchanged with no selected safe-area edges', () => {
  expect(
    resolveSafeAreaInsets({
      inheritedEdges: ['top'],
      insets,
      safeArea: [],
      style: { padding: 8 },
    }),
  ).toEqual({ consumedEdges: ['top'], style: undefined });
});
