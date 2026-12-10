import { expect, mock, test } from 'bun:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as ReactNativeWeb from 'react-native-web';

await mock.module('react-native', () => ReactNativeWeb);

const { Button } = await import('./Button.web');
const { ThemeProvider } = await import('../../../theme/runtime');

/*** Renders a public Button against the browser adapter to inspect its resolved typography. */
function renderButton(labelWeight?: 'semiBold' | 'bold') {
  return renderToStaticMarkup(
    <ThemeProvider>
      <Button labelWeight={labelWeight}>Continue</Button>
    </ThemeProvider>,
  );
}

test('uses the semantic semiBold button label weight by default', () => {
  expect(renderButton()).toContain('font-weight:600');
});

test('uses the semantic bold button label weight when requested', () => {
  expect(renderButton('bold')).toContain('font-weight:700');
});

const { IconButton } = await import('./IconButton.web');

/*** Renders arbitrary Button markup inside the theme provider. */
function render(node: React.ReactNode) {
  return renderToStaticMarkup(<ThemeProvider>{node}</ThemeProvider>);
}

test('arranges icon and label in a column when orientation is vertical', () => {
  const html = render(
    <Button orientation="vertical" leadingIcon={{ name: 'home' }}>
      Home
    </Button>,
  );
  expect(html).toContain('flex-direction:column');
  expect(html).toContain('Home');
});

test('arranges icon and label in a row by default', () => {
  const html = render(<Button leadingIcon={{ name: 'home' }}>Home</Button>);
  expect(html).toContain('flex-direction:row');
});

test('IconButton renders icon-only through the shared Button with its accessible label', () => {
  const html = render(<IconButton accessibilityLabel="Open home" icon={{ name: 'home' }} />);
  expect(html).toContain('aria-label="Open home"');
  expect(html).not.toContain('font-weight');
});
