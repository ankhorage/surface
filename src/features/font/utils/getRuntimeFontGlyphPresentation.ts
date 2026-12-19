import type { TextStyle } from 'react-native';

import type { RuntimeFontGlyphProps } from '../../../types/font.js';

import { getRuntimeFontIdentity } from './getRuntimeFontIdentity.js';

interface RuntimeFontGlyphPresentation {
  readonly color: string;
  readonly fontFamily: string;
  readonly fontSize: number;
  readonly fontStyle: 'italic' | 'normal';
  readonly fontWeight: NonNullable<TextStyle['fontWeight']>;
  readonly glyph: string;
}

/*** Validates one selected glyph's structured typography for native and web text rendering. */
export function getRuntimeFontGlyphPresentation(
  props: RuntimeFontGlyphProps,
): null | RuntimeFontGlyphPresentation {
  const fontFamily = getRuntimeFontIdentity(props.font);
  const fontSize = getPixelFontSize(props.observation.fontSize);
  const fontStyle = getFontStyle(props.observation.fontStyle);
  const fontWeight = getFontWeight(props.observation.fontWeight);

  if (
    fontFamily === null ||
    fontSize === null ||
    fontStyle === null ||
    fontWeight === null ||
    props.glyph.length === 0
  ) {
    return null;
  }

  return {
    color: props.observation.color,
    fontFamily,
    fontSize,
    fontStyle,
    fontWeight,
    glyph: props.glyph,
  };
}

/*** Converts the serialized computed pixel font size into React Native's numeric text size. */
function getPixelFontSize(value: string): null | number {
  const match = /^(?<size>(?:0|[1-9]\d*)(?:\.\d+)?)px$/u.exec(value);
  const size = match?.groups?.size;
  const parsed = size === undefined ? Number.NaN : Number.parseFloat(size);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

/*** Restricts observed font style to the cross-platform text style vocabulary. */
function getFontStyle(value: string): 'italic' | 'normal' | null {
  return value === 'italic' || value === 'normal' ? value : null;
}

/*** Restricts observed font weight to the cross-platform text style vocabulary. */
function getFontWeight(value: string): NonNullable<TextStyle['fontWeight']> | null {
  switch (value) {
    case 'normal':
    case 'bold':
    case '100':
    case '200':
    case '300':
    case '400':
    case '500':
    case '600':
    case '700':
    case '800':
    case '900':
      return value;
    default:
      return null;
  }
}
