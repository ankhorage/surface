import { expect, test } from 'bun:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { View } from '../../../layout/public.js';
import { ThemeProvider } from '../../../theme/runtime.js';
import { GradientRendererProvider } from './GradientRendererProvider.js';

/*** Renders a View with layers under the production theme and a marker gradient renderer. */
function render(layers: React.ComponentProps<typeof View>['backgroundLayers'], withHost = true) {
  const view = (
    <View backgroundLayers={layers} bg="surface" radius={8}>
      <span data-testid="child" />
    </View>
  );
  return renderToStaticMarkup(
    <ThemeProvider>
      {withHost ? (
        <GradientRendererProvider renderer={({ colors }) => <i data-gradient={colors.join('|')} />}>
          {view}
        </GradientRendererProvider>
      ) : (
        view
      )}
    </ThemeProvider>,
  );
}

test('renders no layer container without layers', () => {
  expect(render(undefined)).not.toContain('aria-hidden');
  expect(render([])).not.toContain('aria-hidden');
});

test('renders a color-only layer', () => {
  const html = render([{ type: 'color', color: '#112233' }]);
  expect(html).toContain('background-color:rgba(17,34,51,1.00)');
});

test('renders an image-only layer through the Surface Image renderer', () => {
  const html = render([{ type: 'image', source: 'https://example.test/a.png' }]);
  expect(html).toContain('role="img"');
});

test('renders a gradient-only layer through the host renderer with resolved colors', () => {
  const html = render([{ type: 'gradient', colors: ['#000000', '#ffffff'] }]);
  expect(html).toContain('data-gradient="#000000|#ffffff"');
});

test('orders image below gradient below children and keeps layers decorative', () => {
  const html = render([
    { type: 'image', source: 'https://example.test/a.png' },
    { type: 'gradient', colors: ['#000000', '#ffffff'] },
  ]);
  expect(html.indexOf('role="img"')).toBeLessThan(html.indexOf('data-gradient'));
  expect(html.indexOf('data-gradient')).toBeLessThan(html.indexOf('data-testid="child"'));
  expect(html).toContain('aria-hidden="true"');
});

test('skips gradient layers when the host supplies no renderer', () => {
  const html = render([{ type: 'gradient', colors: ['#000000', '#ffffff'] }], false);
  expect(html).not.toContain('data-gradient');
  expect(html).toContain('data-testid="child"');
});
