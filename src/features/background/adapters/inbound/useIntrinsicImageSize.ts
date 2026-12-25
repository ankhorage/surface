import React from 'react';
import { type ImageSourcePropType, Image as ReactNativeImage } from 'react-native';

/*** Resolves the intrinsic size of one image source, or null while it is unknown. */
export function useIntrinsicImageSize(
  source: ImageSourcePropType | undefined,
): IntrinsicImageSize | null {
  const declared = readDeclaredSize(source);
  const uri = declared === null ? readUri(source) : null;
  const [measured, setMeasured] = React.useState<(IntrinsicImageSize & { uri: string }) | null>(
    null,
  );

  React.useEffect(() => {
    if (uri === null) return undefined;
    const request = { active: true };
    ReactNativeImage.getSize(
      uri,
      (width, height) => {
        if (request.active) setMeasured({ height, uri, width });
      },
      // An image that cannot be measured cannot be painted either; the layer stays empty.
      () => undefined,
    );
    return () => {
      request.active = false;
    };
  }, [uri]);

  if (declared !== null) return declared;
  return measured !== null && measured.uri === uri
    ? { height: measured.height, width: measured.width }
    : null;
}

interface IntrinsicImageSize {
  height: number;
  width: number;
}

/*** Reads the size a bundled asset or an explicit source object already states. */
function readDeclaredSize(source: ImageSourcePropType | undefined): IntrinsicImageSize | null {
  // Only native bundled assets are numeric; web bundlers hand over source objects.
  const resolved =
    typeof source === 'number' ? ReactNativeImage.resolveAssetSource(source) : source;
  if (resolved === undefined || !('uri' in resolved)) return null;
  const { height, width } = resolved;
  return height !== undefined && width !== undefined ? { height, width } : null;
}

/*** Reads the address of a single remote or local URI source. */
function readUri(source: ImageSourcePropType | undefined): null | string {
  if (typeof source !== 'object' || !('uri' in source)) return null;
  return source.uri ?? null;
}
