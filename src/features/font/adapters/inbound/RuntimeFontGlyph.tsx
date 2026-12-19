import { useCallback } from 'react';

import type { RuntimeFontGlyphProps } from '../../../../types/font.js';

import { RuntimeFontGlyphContent } from './RuntimeFontGlyphContent.js';
import { useFontRuntime } from './useFontRuntime.js';

const nativeFontRegistrations = new Map<string, Promise<void>>();

/*** Renders one selected glyph after the native host has registered its verified Runtime font. */
export function RuntimeFontGlyph(props: RuntimeFontGlyphProps) {
  const { registerRuntimeFont } = useFontRuntime();
  const registerRuntimeFontAsync = useCallback(
    (font: RuntimeFontGlyphProps['font'], fontFamily: string) => {
      if (registerRuntimeFont === undefined) {
        return Promise.reject(new Error('Runtime font registration is unavailable.'));
      }

      return registerNativeRuntimeFontAsync(font, fontFamily, registerRuntimeFont);
    },
    [registerRuntimeFont],
  );

  return (
    <RuntimeFontGlyphContent
      props={props}
      registerRuntimeFontAsync={
        registerRuntimeFont === undefined ? undefined : registerRuntimeFontAsync
      }
    />
  );
}

/*** Deduplicates native host registration by the canonical Runtime media identity. */
function registerNativeRuntimeFontAsync(
  font: RuntimeFontGlyphProps['font'],
  fontFamily: string,
  registerRuntimeFont: NonNullable<ReturnType<typeof useFontRuntime>['registerRuntimeFont']>,
): Promise<void> {
  const existing = nativeFontRegistrations.get(fontFamily);
  if (existing) return existing;

  const registration = Promise.resolve(registerRuntimeFont({ font, fontFamily })).catch((error) => {
    nativeFontRegistrations.delete(fontFamily);
    throw error;
  });
  nativeFontRegistrations.set(fontFamily, registration);
  return registration;
}
