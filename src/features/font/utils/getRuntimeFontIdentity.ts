import type { RuntimeResolvedMediaAsset } from '@ankhorage/runtime';

/*** Derives the one stable registered family name for a verified Runtime font asset. */
export function getRuntimeFontIdentity(font: RuntimeResolvedMediaAsset): null | string {
  if (
    font.kind !== 'font' ||
    font.asset.kind !== 'font' ||
    font.asset.id !== font.reference.mediaId
  ) {
    return null;
  }

  return `surface-runtime-font-${encodeURIComponent(font.reference.mediaId)}`;
}
