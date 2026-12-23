/*** Recognize a paint that formatPaint serialized with transparency. */
export function isTranslucentPaint(paint: string): boolean {
  return paint.startsWith('rgba(');
}
