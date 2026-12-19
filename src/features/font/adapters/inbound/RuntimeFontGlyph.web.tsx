import type { RuntimeFontGlyphProps } from '../../../../types/font.js';

import { RuntimeFontGlyphContent } from './RuntimeFontGlyphContent.js';

const webFontRegistrations = new Map<string, Promise<void>>();

/*** Renders one selected glyph after the browser has loaded its verified Runtime font face. */
export function RuntimeFontGlyph(props: RuntimeFontGlyphProps) {
  return (
    <RuntimeFontGlyphContent props={props} registerRuntimeFontAsync={registerWebRuntimeFontAsync} />
  );
}

/*** Loads a verified Runtime URL through FontFace and deduplicates it by canonical font identity. */
function registerWebRuntimeFontAsync(
  font: RuntimeFontGlyphProps['font'],
  fontFamily: string,
): Promise<void> {
  const existing = webFontRegistrations.get(fontFamily);
  if (existing) return existing;

  const registration = loadWebRuntimeFontAsync(font.payload, fontFamily).catch((error) => {
    webFontRegistrations.delete(fontFamily);
    throw error;
  });
  webFontRegistrations.set(fontFamily, registration);
  return registration;
}

/*** Adds one canonical Runtime font URL to the browser document's FontFaceSet. */
function loadWebRuntimeFontAsync(
  payload: RuntimeFontGlyphProps['font']['payload'],
  fontFamily: string,
) {
  if (
    typeof document === 'undefined' ||
    typeof FontFace === 'undefined' ||
    typeof payload !== 'string'
  ) {
    return Promise.reject(new Error('Runtime font payload is unavailable for browser loading.'));
  }

  const fontFace = new FontFace(fontFamily, `url(${JSON.stringify(payload)})`);
  return fontFace.load().then((loadedFontFace) => {
    document.fonts.add(loadedFontFace);
  });
}
