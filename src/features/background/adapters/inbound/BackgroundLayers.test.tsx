import { expect, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { GradientRendererProps } from '../../../../types/background.js';
import { View } from '../../../layout/public.js';
import { ThemeProvider } from '../../../theme/runtime.js';

import { GradientRendererProvider } from './GradientRendererProvider.js';

/*** Hook-using function component, which must be rendered as an element rather than called. */
function MarkerGradient({ colors }: GradientRendererProps) {
  const [joined] = React.useState(() => colors.join('|'));
  return <i data-gradient={joined} />;
}

/*** Renders a View with layers under the production theme and a marker gradient renderer. */
function render(
  layers: React.ComponentProps<typeof View>['backgroundLayers'],
  withHost = true,
  viewProps: Partial<React.ComponentProps<typeof View>> = { radius: 8 },
) {
  const view = (
    <View backgroundLayers={layers} bg="surface" {...viewProps}>
      <span data-testid="child" />
    </View>
  );
  return renderToStaticMarkup(
    <ThemeProvider>
      {withHost ? (
        <GradientRendererProvider renderer={MarkerGradient}>{view}</GradientRendererProvider>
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

test('renders hook-using renderers as elements and survives adding a gradient layer', () => {
  const color = { color: '#112233', type: 'color' } as const;
  const gradient = { type: 'gradient', colors: ['#000000', 'accent', '#ffffff'] } as const;
  expect(render([color, gradient])).toContain('data-gradient="#000000|');
  expect(render([color])).not.toContain('data-gradient');
});

/*** Returns the style attribute of the decorative layer container. */
function containerStyle(html: string) {
  return /aria-hidden="true"[^>]*style="([^"]*)"/.exec(html)?.[1] ?? '';
}

test('clips layers to the token radius', () => {
  expect(containerStyle(render([{ type: 'color', color: '#112233' }]))).toContain(
    'border-top-left-radius:8px',
  );
});

test('clips layers to a caller style radius override', () => {
  const style = containerStyle(
    render([{ type: 'color', color: '#112233' }], true, { radius: 8, style: { borderRadius: 24 } }),
  );
  expect(style).toContain('border-top-left-radius:24px');
  expect(style).not.toContain('8px');
});

test('clips layers to style-only and per-corner radii', () => {
  const only = containerStyle(
    render([{ type: 'color', color: '#112233' }], true, { style: { borderRadius: 12 } }),
  );
  expect(only).toContain('border-bottom-right-radius:12px');
  const corner = containerStyle(
    render([{ type: 'color', color: '#112233' }], true, { style: { borderTopLeftRadius: 30 } }),
  );
  expect(corner).toContain('border-top-left-radius:30px');
  expect(corner).not.toContain('border-top-right-radius');
});
