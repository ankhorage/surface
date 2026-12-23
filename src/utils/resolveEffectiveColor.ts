import { composeSourceOver, type HexColor, parseHexColorOrThrow } from '@ankhorage/color-theory';

import { isTranslucentPaint } from './isTranslucentPaint.js';

/*** Resolve the opaque color one paint shows over its backdrop, composed by Color Theory. */
export function resolveEffectiveColor(paint: string, backdrop: HexColor): HexColor {
  if (!isTranslucentPaint(paint)) return parseHexColorOrThrow(paint);
  const [red = 0, green = 0, blue = 0, alpha = 0] = paint.slice(5, -1).split(',').map(Number);
  const channels = [red, green, blue].map((channel) => channel.toString(16).padStart(2, '0'));
  return composeSourceOver(parseHexColorOrThrow(`#${channels.join('')}`), alpha, backdrop);
}
