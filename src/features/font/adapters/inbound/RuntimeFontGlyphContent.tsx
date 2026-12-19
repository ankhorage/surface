import React from 'react';
import { Text } from 'react-native';

import type { RuntimeFontGlyphProps } from '../../../../types/font.js';
import { getRuntimeFontGlyphPresentation } from '../../utils/getRuntimeFontGlyphPresentation.js';
import { getRuntimeFontIdentity } from '../../utils/getRuntimeFontIdentity.js';

interface RuntimeFontGlyphContentProps {
  readonly props: RuntimeFontGlyphProps;
  readonly registerRuntimeFontAsync?: RuntimeFontGlyphRegistration;
}

type RuntimeFontGlyphRegistration = (
  font: RuntimeFontGlyphProps['font'],
  fontFamily: string,
) => Promise<void>;

/*** Renders a glyph after the platform-specific Runtime font registration succeeds. */
export function RuntimeFontGlyphContent({
  props,
  registerRuntimeFontAsync,
}: RuntimeFontGlyphContentProps) {
  const fontFamily = getRuntimeFontIdentity(props.font);
  const presentation = getRuntimeFontGlyphPresentation(props);
  const [loadedFontFamily, setLoadedFontFamily] = React.useState<null | string>(null);

  React.useEffect(() => {
    if (fontFamily === null || registerRuntimeFontAsync === undefined) return;

    let active = true;
    void registerRuntimeFontAsync(props.font, fontFamily).then(
      () => {
        if (active) setLoadedFontFamily(fontFamily);
      },
      () => undefined,
    );

    return () => {
      active = false;
    };
  }, [fontFamily, props.font, registerRuntimeFontAsync]);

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
