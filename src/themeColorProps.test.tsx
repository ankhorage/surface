import { expect, test } from 'bun:test';

import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';

import { RuntimeFontGlyphContent } from './features/font/adapters/inbound/RuntimeFontGlyphContent.js';
import { View } from './features/layout/public.js';
import { createTheme } from './features/theme/application/use-cases/createTheme.js';
import { ThemeProvider } from './features/theme/runtime.js';
import { Heading, Text } from './features/typography/public.js';
import { resolveButtonColors } from './internal/resolvers/resolveInteractiveColors.js';
import { resolveSelectionControlColors } from './internal/resolvers/resolveSelectionControlColors.js';
import type { RuntimeFontGlyphProps } from './types/font.js';
import { resolveSwatch } from './utils/resolveSwatch.js';

const theme = createTheme();
const reference = { color: 'danger', step: 700 } as const;
const paint = resolveSwatch(theme.colorSwatches, 'danger')[700];
const idle = { disabled: false, focused: false, hovered: false, pressed: false };

/*** Express one six-digit hex paint the way React Native Web serializes it. */
function webColor(hex: string): string {
  const channels = [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
  return `rgba(${channels.join(',')},1.00)`;
}

test('renders swatch references on text, headings, surfaces and borders', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <View bg={{ ...reference, alpha: 0.5 }} borderColor={reference} borderWidth={1}>
        <Text color={reference}>text</Text>
        <Heading color={reference}>heading</Heading>
      </View>
    </ThemeProvider>,
  );

  expect(markup).toContain(webColor(paint).replace('1.00', '0.50'));
  expect(markup.split(webColor(paint)).length).toBeGreaterThan(2);
  expect(markup).not.toContain('opacity:0.5');
});

test('derives interactive, selection and disabled colors from a role reference', () => {
  const solid = resolveButtonColors(theme, { variant: 'solid', color: reference, state: idle });
  const disabled = resolveButtonColors(theme, {
    variant: 'solid',
    color: reference,
    state: { ...idle, disabled: true },
  });
  const checked = resolveSelectionControlColors(theme, {
    checked: true,
    color: reference,
    fieldState: {
      disabled: false,
      focused: false,
      invalid: false,
      name: 'default',
      readOnly: false,
    },
  });

  expect(solid.backgroundColor).toBe(paint);
  expect(disabled.backgroundColor).toBe(theme.semantics.surface.disabled);
  expect(checked.backgroundColor).toBe(paint);
});

test('overrides the painted glyph color without touching the recognition observation', async () => {
  const props: RuntimeFontGlyphProps = {
    color: reference,
    font: {
      asset: {
        id: 'icons',
        kind: 'font',
        name: 'Icons',
        source: { kind: 'url', url: 'https://assets.example.test/icons.woff2' },
      },
      kind: 'font',
      payload: 'https://assets.example.test/icons.woff2',
      reference: { mediaId: 'icons' },
    },
    glyph: 'a',
    observation: {
      color: '#2c1749',
      fontFamily: 'Icons',
      fontSize: '18px',
      fontStyle: 'normal',
      fontWeight: '400',
      pseudo: '::before',
      sourceRef: 'button::before',
      stateId: 'default',
      viewportId: 'desktop',
    },
  };
  const observation = { ...props.observation };
  const container = document.createElement('div');
  const root = createRoot(container);
  const register = () => Promise.resolve();

  await act(async () => {
    root.render(<RuntimeFontGlyphContent props={props} registerRuntimeFontAsync={register} />);
    await Promise.resolve();
  });

  expect(container.innerHTML.replaceAll(', ', ',')).toContain(webColor(paint));
  expect(props.observation).toEqual(observation);
  act(() => root.unmount());
});
