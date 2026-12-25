import React from 'react';

import type { ImageBackgroundLayer } from '../../../../types/background.js';
import { Image } from '../../../image/public.js';
import { normalizeSource } from '../../../image/utils/normalizeSource.js';
import { resolveIntrinsicImageStyle } from '../../utils/resolveIntrinsicImageStyle.js';

import { useIntrinsicImageSize } from './useIntrinsicImageSize.js';

/*** Paints one unscaled, unrepeated image at its position once its intrinsic size is known. */
export function IntrinsicImageLayer({ layer }: { layer: ImageBackgroundLayer }) {
  const size = useIntrinsicImageSize(normalizeSource(layer.source));
  if (size === null) return null;

  return (
    <Image
      alt=""
      fit="stretch"
      height={size.height}
      source={layer.source}
      style={resolveIntrinsicImageStyle(layer.position)}
      width={size.width}
    />
  );
}
