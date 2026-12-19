import { expect, test } from 'bun:test';

import type { RuntimeFontGlyphProps } from '../../../types/font.js';

import { getRuntimeFontGlyphPresentation } from './getRuntimeFontGlyphPresentation.js';
import { getRuntimeFontIdentity } from './getRuntimeFontIdentity.js';

const font = {
  asset: {
    id: 'brand-icons',
    kind: 'font',
    name: 'Brand icons',
    source: { kind: 'url', url: 'https://assets.example.test/brand-icons.woff2' },
  },
  kind: 'font',
  payload: 'https://assets.example.test/brand-icons.woff2',
  reference: { mediaId: 'brand-icons' },
} as const;

const props: RuntimeFontGlyphProps = {
  font,
  glyph: '\ue001',
  observation: {
    color: '#2c1749',
    fontFamily: 'Brand Icons',
    fontSize: '18px',
    fontStyle: 'normal',
    fontWeight: '400',
    pseudo: '::before',
    sourceRef: 'button::before',
    stateId: 'default',
    viewportId: 'desktop',
  },
};

test('derives one stable family from the verified canonical Runtime font identity', () => {
  expect(getRuntimeFontIdentity(font)).toBe('surface-runtime-font-brand-icons');
});

test('retains the selected glyph and structured observed typography', () => {
  expect(getRuntimeFontGlyphPresentation(props)).toEqual({
    color: '#2c1749',
    fontFamily: 'surface-runtime-font-brand-icons',
    fontSize: 18,
    fontStyle: 'normal',
    fontWeight: '400',
    glyph: '\ue001',
  });
});

test('refuses a missing, unverified, or unsupported source instead of selecting a substitute', () => {
  expect(
    getRuntimeFontGlyphPresentation({
      ...props,
      font: {
        ...font,
        kind: 'image',
      },
    }),
  ).toBeNull();
  expect(
    getRuntimeFontGlyphPresentation({
      ...props,
      observation: { ...props.observation, fontSize: '1rem' },
    }),
  ).toBeNull();
  expect(getRuntimeFontGlyphPresentation({ ...props, glyph: '' })).toBeNull();
});
