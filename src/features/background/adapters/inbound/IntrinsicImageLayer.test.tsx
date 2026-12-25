import { expect, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { ImageBackgroundLayer } from '../../../../types/background.js';
import { View } from '../../../layout/public.js';
import { ThemeProvider } from '../../../theme/runtime.js';
import { resolveIntrinsicImageStyle } from '../../utils/resolveIntrinsicImageStyle.js';

const source = { height: 40, uri: 'https://example.test/shape.png', width: 120 };

/*** Renders a View with one image layer under the production theme. */
function render(layer: ImageBackgroundLayer) {
  return renderToStaticMarkup(
    <ThemeProvider>
      <View backgroundLayers={[layer]} />
    </ThemeProvider>,
  );
}

test('paints an unscaled image at its intrinsic size', () => {
  const html = render({ type: 'image', source, fit: 'none', position: { x: 1, y: 0 } });
  expect(html).toContain('role="img"');
  expect(html).toContain('width:120px');
  expect(html).toContain('height:40px');
  expect(html).toContain('left:100%');
  expect(html).not.toContain('width:100%');
});

test('keeps an unmeasured remote image unpainted until its size is known', () => {
  const html = render({ type: 'image', source: source.uri, fit: 'none' });
  expect(html).not.toContain('role="img"');
});

test('keeps the filled box for the default fit', () => {
  expect(render({ type: 'image', source })).toContain('width:100%');
});

test('places the image like CSS background-position percentages', () => {
  expect(resolveIntrinsicImageStyle({ x: 1, y: 0 })).toEqual({
    left: '100%',
    position: 'absolute',
    top: '0%',
    transform: [{ translateX: '-100%' }, { translateY: '0%' }],
  });
  expect(resolveIntrinsicImageStyle()).toEqual(resolveIntrinsicImageStyle({ x: 0.5, y: 0.5 }));
});
