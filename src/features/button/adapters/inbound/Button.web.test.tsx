import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as ReactNativeWeb from 'react-native-web';

await mock.module('react-native', () => ReactNativeWeb);

const { Button } = await import('./Button.web');
const { ThemeProvider } = await import('../../../theme/runtime');

/*** Renders a public Button against the browser adapter to inspect its resolved typography. */
function renderButton(labelWeight?: 'bold' | 'semiBold') {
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
    <Button leadingIcon={{ name: 'home' }} orientation="vertical">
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

test('renders the icon glyph before the label inside a row container', () => {
  const html = render(<Button leadingIcon={{ name: 'home' }}>Home</Button>);
  const glyphIndex = html.indexOf('aria-hidden');
  expect(glyphIndex).toBeGreaterThan(-1);
  expect(glyphIndex).toBeLessThan(html.indexOf('>Home<'));
  expect(html).toMatch(/flex-direction:row[^"]*"[^>]*>.*aria-hidden/);
});

test('renders the trailing icon glyph after the label', () => {
  const html = render(<Button trailingIcon={{ name: 'home' }}>Home</Button>);
  expect(html.indexOf('>Home<')).toBeGreaterThan(-1);
  expect(html.lastIndexOf('aria-hidden')).toBeGreaterThan(html.indexOf('>Home<'));
});

test('renders a vertical Button with the glyph above the label', () => {
  const html = render(
    <Button leadingIcon={{ name: 'home' }} orientation="vertical">
      Home
    </Button>,
  );
  expect(html).toMatch(/flex-direction:column[^"]*"[^>]*>.*aria-hidden.*>Home</);
});

test('renders a compact icon-only Button with glyph, accessible name and no label text', () => {
  const html = render(<Button accessibilityLabel="Open home" leadingIcon={{ name: 'home' }} />);
  expect(html).toContain('aria-label="Open home"');
  expect(html).toContain('aria-hidden');
  expect(html).not.toContain('font-weight');
  expect(html).toContain('min-width:');
});

test('reserves the unknown-pointer target around the unchanged small control', () => {
  const html = render(<Button size="s">Go</Button>);

  expect(html).toContain('min-height:48px');
  expect(html).toContain('min-height:32px');
  expect(html).toContain('border-top-width:1px');
});

test('keeps label and glyph geometry while loading', () => {
  const labelled = render(<Button loading>Save</Button>);
  const iconLeading = render(
    <Button loading leadingIcon={{ name: 'home' }}>
      Save
    </Button>,
  );

  expect(labelled).toContain('>Save<');
  expect(labelled).toContain('opacity:0');
  expect(iconLeading).toContain('width:18px');
  expect(iconLeading).toContain('>Save<');
});

test('renders a selected compact pill with the shared accessible and loading behavior', () => {
  const selected = render(
    <Button selected presentation="pill" variant="outline">
      Filter
    </Button>,
  );
  const loading = render(
    <Button loading selected presentation="pill">
      Filter
    </Button>,
  );

  expect(selected).toContain('aria-pressed="true"');
  expect(selected).toContain('border-top-left-radius:9999px');
  expect(selected).toContain('min-height:48px');
  expect(selected).not.toContain('min-height:32px');
  expect(loading).toContain('aria-disabled="true"');
  expect(loading).toContain('>Filter<');
  expect(loading).toContain('opacity:0');
});
