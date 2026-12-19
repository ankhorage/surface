import React from 'react';
import { Text } from 'react-native';

import type { RuntimeFontGlyphProps } from '../../../../types/font.js';
import { getRuntimeFontGlyphPresentation } from '../../utils/getRuntimeFontGlyphPresentation.js';
import { getRuntimeFontIdentity } from '../../utils/getRuntimeFontIdentity.js';

import { useFontRuntime } from './useFontRuntime.js';

const nativeFontRegistrations = new Map<string, Promise<void>>();

/*** Renders one selected glyph after the native host has registered its verified Runtime font. */
export function RuntimeFontGlyph(props: RuntimeFontGlyphProps) {
  const { registerRuntimeFont } = useFontRuntime();
  const fontFamily = getRuntimeFontIdentity(props.font);
  const presentation = getRuntimeFontGlyphPresentation(props);
  const [loadedFontFamily, setLoadedFontFamily] = React.useState<null | string>(null);

  React.useEffect(() => {
    if (fontFamily === null || registerRuntimeFont === undefined) return;

    let active = true;
    void registerNativeRuntimeFontAsync(props.font, fontFamily, registerRuntimeFont).then(
      () => {
        if (active) setLoadedFontFamily(fontFamily);
      },
      () => undefined,
    );

    return () => {
      active = false;
    };
  }, [fontFamily, props.font, registerRuntimeFont]);

  if (loadedFontFamily !== fontFamily || presentation === null) return null;

  return (
    <Text
      style={{
        color: presentation.color,
        fontFamily: presentation.fontFamily,
        fontSize: presentation.fontSize,
        fontStyle: presentation.fontStyle,
        fontWeight: presentation.fontWeight,
      }}
      testID={props.testID}
    >
      {presentation.glyph}
    </Text>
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
