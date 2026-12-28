import { expect, test } from 'bun:test';

import { renderToStaticMarkup } from 'react-dom/server';

import { ThemeProvider } from '../../../theme/runtime';

import { Surface } from './Surface';

test('keeps raised surfaces elevated and visibly bounded', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <Surface variant="raised" />
    </ThemeProvider>,
  );

  expect(markup).toContain('border-top-width:1px');
  expect(markup).toContain('box-shadow:0px 2px 8px rgba(0,0,0,0.08)');
});
