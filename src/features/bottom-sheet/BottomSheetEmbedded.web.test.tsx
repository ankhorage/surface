import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as ReactNativeWeb from 'react-native-web';

await mock.module('react-native', () => ReactNativeWeb);

const { BottomSheetEmbedded } = await import('./BottomSheetEmbedded.web');
const { ThemeProvider } = await import('../theme/runtime');

test('embedded web sheet renders content in its parent with the shared surface and no modal', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <BottomSheetEmbedded snapPoints={['40%']}>
        <span>Details</span>
      </BottomSheetEmbedded>
    </ThemeProvider>,
  );

  expect(markup).toContain('Details');
  expect(markup).toContain('height:40%');
  expect(markup).not.toContain('Close bottom sheet');
});
