import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as ReactNativeWeb from 'react-native-web';

await mock.module('react-native', () => ReactNativeWeb);

const { Heading } = await import('./Heading');
const { Text } = await import('./Text');
const { ThemeProvider } = await import('../../../theme/runtime');
const recipeStyle = { letterSpacing: 2 };

test('renders a semantic heading with inline text and responsive presentation', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <Heading level={2} numberOfLines={2} size={{ base: 3, md: 1 }} style={recipeStyle}>
        Title <Text inline text="segment" weight="bold" />
      </Heading>
    </ThemeProvider>,
  );

  expect(markup).toContain('<h2');
  expect(markup).toContain('letter-spacing:2');
  expect(markup).toContain('-webkit-line-clamp:2');
  expect(markup).toContain('<span');
  expect(markup).not.toMatch(/<span[^>]*font-size:/u);
  expect(markup).toContain('segment</span>');
});

test('renders text content and accessibility props through the shared host', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <Text selectable accessibilityLabel="Copy" text="Details" variant="caption" />
    </ThemeProvider>,
  );

  expect(markup).toContain('aria-label="Copy"');
  expect(markup).toContain('Details');
});
