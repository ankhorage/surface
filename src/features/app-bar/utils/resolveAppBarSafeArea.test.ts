import { expect, test } from 'bun:test';

import { resolveSafeAreaInsets } from '../../layout/utils/resolveSafeAreaInsets';

import { resolveAppBarSafeArea } from './resolveAppBarSafeArea';

test('delegates AppBar top safe-area padding to View without reapplying an ancestor inset', () => {
  const safeArea = resolveAppBarSafeArea(undefined, true);

  expect(safeArea).toEqual(['top']);
  expect(
    resolveSafeAreaInsets({
      inheritedEdges: ['top'],
      insets: { bottom: 16, left: 4, right: 4, top: 24 },
      safeArea,
      style: {},
    }),
  ).toEqual({ consumedEdges: ['top'], style: undefined });
});

test('delegates an empty edge array when AppBar top safe-area padding is disabled', () => {
  expect(resolveAppBarSafeArea(undefined, false)).toEqual([]);
});

test('adds AppBar top safe-area padding to explicitly selected edges', () => {
  expect(resolveAppBarSafeArea(['bottom'], true)).toEqual(['top', 'bottom']);
});
