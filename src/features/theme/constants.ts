import type { FontWeight, ThemeTokens } from '../../types/theme.js';

const EMPTY_FONT_MAP: Record<FontWeight, string | undefined> = {
  '100': undefined,
  '200': undefined,
  '300': undefined,
  '400': undefined,
  '500': undefined,
  '600': undefined,
  '700': undefined,
  '800': undefined,
  '900': undefined,
  bold: undefined,
  normal: undefined,
};

const DEFAULT_TOKENS: Pick<ThemeTokens, 'radii' | 'shadows' | 'spacing' | 'typography'> = {
  spacing: { l: 24, m: 16, none: 0, s: 8, sm: 12, xl: 32, xs: 4, xxl: 48, xxs: 2 },
  radii: { full: 9999, l: 16, m: 8, none: 0, s: 4 },
  typography: {
    headings: {
      1: { size: 32, lineHeight: 40, weight: 'bold' },
      2: { size: 24, lineHeight: 32, weight: 'bold' },
      3: { size: 20, lineHeight: 28, weight: 'bold' },
      4: { size: 18, lineHeight: 24, weight: 'semiBold' },
      5: { size: 16, lineHeight: 22, weight: 'semiBold' },
      6: { size: 14, lineHeight: 20, weight: 'semiBold' },
    },
    sizes: {
      '3xl': 40,
      h1: 32,
      h2: 24,
      h3: 20,
      h4: 18,
      h5: 16,
      h6: 14,
      l: 18,
      m: 16,
      s: 14,
      xl: 20,
      xs: 12,
      xxl: 24,
    },
    weights: {
      black: '900',
      bold: '700',
      extraBold: '800',
      extraLight: '200',
      light: '300',
      medium: '500',
      regular: '400',
      semiBold: '600',
      thin: '100',
    },
    fonts: { normal: { ...EMPTY_FONT_MAP }, italic: { ...EMPTY_FONT_MAP } },
  },
  shadows: { hard: 8, medium: 4, soft: 2 },
};

export const SURFACE_COLOR_POLICY = {
  disabledContrast: 3,
  surfaceSeparation: 1.05,
  textContrast: 4.5,
  uiContrast: 3,
} as const;

/** Perceptual swatch targets shared by generated, mapped, and referenced color roles. */
export const SURFACE_SELECTION_TARGETS = {
  role: { dark: { chroma: 0.15, lightness: 0.65 }, light: { chroma: 0.15, lightness: 0.5 } },
  text: { dark: { chroma: 0.15, lightness: 0.75 }, light: { chroma: 0.15, lightness: 0.45 } },
} as const;

export { DEFAULT_TOKENS };
