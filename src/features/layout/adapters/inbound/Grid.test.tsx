import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as ReactNativeWeb from 'react-native-web';

await mock.module('react-native', () => ReactNativeWeb);

const { ResponsiveProvider } = await import('../../../../core/responsive/index');
const { ThemeProvider } = await import('../../../theme/runtime');
const { Grid } = await import('./Grid');
const { View } = await import('./View');

test('derives columns from the item minimum, gap and available width without trailing space', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <ResponsiveProvider>
        <Grid gap="sm" minItemWidth={280}>
          <View />
        </Grid>
      </ResponsiveProvider>
    </ThemeProvider>,
  );

  expect(markup).toContain('flex-basis:292px');
  expect(markup).toContain('max-width:100%');
  expect(markup).toContain('margin-bottom:-6px');
});
