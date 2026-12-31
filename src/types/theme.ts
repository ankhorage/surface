import type { ReactNode } from 'react';

import type {
  ColorSwatch,
  ColorSwatchDiagnostics,
  ColorSwatchSelectionResult,
  DefaultSemanticStatusRole,
  GeneratedThemeModeColors,
  GeneratedThemeSwatches,
  HexColor,
  SemanticColorReferenceMap,
  ThemeColorMode,
} from '@ankhorage/color-theory';
import type { ThemeConfig as ContractsThemeConfig } from '@ankhorage/contracts';

export interface NeutralSemantics {
  bg: string;
  bgSubtle: string;
  border: string;
  borderStrong: string;
  disabledBg: string;
  disabledText: string;
  divider: string;
  surface: string;
  surfaceActive: string;
  surfaceHover: string;
  text: string;
  textMuted: string;
  textSubtle: string;
}

export interface RoleSemantics {
  base: string;
  disabledBg: string;
  hover: string;
  onDisabledText: string;
  onHoverText: string;
  onSoftActiveText: string;
  onSoftHoverText: string;
  onSoftText: string;
  onSolidText: string;
  onStrongText: string;
  onSurfaceText: string;
  outline: string;
  softActive: string;
  softBg: string;
  softHover: string;
  strong: string;
}

export interface SurfaceSemantics {
  default: string;
  disabled: string;
  inverse: string;
  overlay: string;
  raised: string;
  scrim: string;
  subtle: string;
  sunken: string;
}

export interface ContentSemantics {
  default: string;
  disabled: string;
  icon: string;
  inverse: string;
  link: string;
  muted: string;
  subtle: string;
  visited: string;
}

export interface BorderSemantics {
  default: string;
  divider: string;
  focus: string;
  strong: string;
  subtle: string;
}

export interface SelectionSemantics {
  background: string;
  border: string;
  content: string;
}

export interface ActionSemantics {
  danger: RoleSemantics;
  neutral: RoleSemantics;
  primary: RoleSemantics;
}

export interface ThemeSemantics {
  accent: RoleSemantics;
  action: ActionSemantics;
  border: BorderSemantics;
  brand: RoleSemantics;
  content: ContentSemantics;
  danger: RoleSemantics;
  error: RoleSemantics;
  highlight: RoleSemantics;
  info: RoleSemantics;
  neutral: NeutralSemantics;
  secondary: RoleSemantics;
  selection: SelectionSemantics;
  success: RoleSemantics;
  surface: SurfaceSemantics;
  warning: RoleSemantics;
}

export interface SurfaceContrastDiagnostic {
  background: HexColor;
  contrast: number;
  foreground: HexColor;
  id: string;
  minimumContrast: number;
  passes: boolean;
}

/** A Color Theory swatch selection together with its stable Surface purpose. */
export interface SurfaceColorSelectionDiagnostic {
  id: string;
  result: ColorSwatchSelectionResult;
}

/** Owner-produced color evidence used to explain a resolved Surface theme. */
export interface SurfaceColorDiagnostics {
  contrasts: readonly SurfaceContrastDiagnostic[];
  generated: GeneratedThemeModeColors;
  mode: ThemeColorMode;
  selections: readonly SurfaceColorSelectionDiagnostic[];
  semanticReferences: SemanticColorReferenceMap;
  statusSwatches: Record<DefaultSemanticStatusRole, ColorSwatchDiagnostics>;
  surfaceSeparation: readonly SurfaceContrastDiagnostic[];
}

export type FontWeight =
  '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | 'bold' | 'normal';

/** Effective source swatch of every semantic color role after manual mapping. */
export interface ThemeRoleSwatches {
  action: ColorSwatch;
  brand: ColorSwatch;
  danger: ColorSwatch;
  info: ColorSwatch;
  neutral: ColorSwatch;
  primary: ColorSwatch;
  quaternary: ColorSwatch;
  secondary: ColorSwatch;
  success: ColorSwatch;
  tertiary: ColorSwatch;
  warning: ColorSwatch;
}

export interface ThemeTokens {
  /** Generated owner evidence; this is runtime output and is not persisted in ThemeConfig. */
  colorDiagnostics: SurfaceColorDiagnostics;
  colors: {
    accent: string;
    background: string;
    border: string;
    error: string;
    highlight: string;
    info: string;
    primary: string;
    quaternary: string;
    secondary: string;
    success: string;
    surface: string;
    tertiary: string;
    text: string;
    textSecondary: string;
    warning: string;
    [key: string]: string;
  };
  /** Named source swatches: generated palette, status, and custom definitions. */
  colorSwatches: Readonly<Record<string, ColorSwatch>>;
  radii: {
    full: number;
    l: number;
    m: number;
    none: 0;
    s: number;
    [key: string]: number;
  };
  roleSwatches: ThemeRoleSwatches;
  semantics: ThemeSemantics;
  shadows: {
    hard: number;
    medium: number;
    soft: number;
    [key: string]: number;
  };
  spacing: {
    l: number;
    m: number;
    none: 0;
    s: number;
    sm: number;
    xl: number;
    xs: number;
    xxl: number;
    xxs: number;
    [key: string]: number;
  };
  swatches: GeneratedThemeSwatches;
  typography: {
    fonts: {
      /** Map of weight -> fontFamily name for italic style */
      italic: Record<FontWeight, string | undefined>;
      /** Map of weight -> fontFamily name for normal style */
      normal: Record<FontWeight, string | undefined>;
    };
    headings: Record<
      1 | 2 | 3 | 4 | 5 | 6,
      {
        lineHeight: number;
        size: number;
        weight: 'bold' | 'medium' | 'regular' | 'semiBold';
      }
    >;
    sizes: {
      '3xl': number;
      h1: number;
      h2: number;
      h3: number;
      h4: number;
      h5: number;
      h6: number;
      l: number;
      m: number;
      s: number;
      xl: number;
      xs: number;
      xxl: number;
      [key: string]: number;
    };
    weights: {
      black: FontWeight;
      bold: FontWeight;
      extraBold: FontWeight;
      extraLight: FontWeight;
      light: FontWeight;
      medium: FontWeight;
      regular: FontWeight;
      semiBold: FontWeight;
      thin: FontWeight;
    };
  };
}

export interface SurfaceTheme extends ThemeTokens {
  config: ContractsThemeConfig;
  inverted?: boolean;
}

export type ThemeMode = 'dark' | 'light';

export interface ThemeRuntime {
  mode: ThemeMode;
  theme: SurfaceTheme;
  inverted?: boolean;
  setMode: (mode: ThemeMode) => void;
  setThemeConfig: (config: Partial<ContractsThemeConfig>) => void;
}

export interface ThemeProviderProps {
  children: ReactNode;
  initialConfig?: Partial<ContractsThemeConfig>;
  initialMode?: ThemeMode;
}

export interface ThemeScopeProps {
  children: ReactNode;
  inverted?: boolean;
  mode?: ThemeMode;
  themeConfig?: Partial<ContractsThemeConfig>;
}
