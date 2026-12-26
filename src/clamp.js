// Revision 4
export function clamp(n, min, max) {
  if (min > max) throw new RangeError("min is greater than max");
  return Math.min(Math.max(n, min), max);
}
