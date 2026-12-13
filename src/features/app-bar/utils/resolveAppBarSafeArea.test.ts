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
