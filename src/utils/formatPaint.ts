import type { HexColor } from '@ankhorage/color-theory';

/*** Serialize one swatch color and alpha, avoiding eight-digit hex rounding and exponent notation. */
export function formatPaint(hex: HexColor, alpha: number): string {
  if (alpha === 1) return hex;
  const channels = [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16));
  const serialized = String(alpha);
  const opacity = serialized.includes('e') ? alpha.toFixed(20) : serialized;
  return `rgba(${channels.join(', ')}, ${opacity})`;
}
