import type { ReactNode } from 'react';

import type { WebsiteRecognizedFontGlyphObservation } from '@ankhorage/contracts';
import type { RuntimeResolvedMediaAsset } from '@ankhorage/runtime';

import type { ColorValue } from './layout.js';

export interface FontRuntime {
  activeFontId: null | string;
  fontsLoaded: boolean;
  registerRuntimeFont?: RuntimeFontRegistration;
  setActiveFontId: (id: string) => void;
}

/*** Registers one verified Runtime font with the native host under Surface's stable family name. */
export type RuntimeFontRegistration = (args: {
  readonly font: RuntimeResolvedMediaAsset;
  readonly fontFamily: string;
}) => Promise<void> | void;

/*** Renders a selected observed glyph only after its verified Runtime font is registered. */
export interface RuntimeFontGlyphProps {
  readonly font: RuntimeResolvedMediaAsset;
  readonly glyph: string;
  readonly observation: WebsiteRecognizedFontGlyphObservation;
  /** Overrides the painted color without changing the recognition observation. */
  readonly color?: ColorValue;
  readonly testID?: string;
}

export interface FontProviderProps {
  children: ReactNode;
  fontsLoaded: boolean;
  activeFontId?: null | string;
  registerRuntimeFont?: RuntimeFontRegistration;
  onActiveFontChange?: (id: string) => void;
}
