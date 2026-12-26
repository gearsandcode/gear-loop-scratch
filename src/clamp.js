// Revision 2
export function clamp(n, min, max) {
  if (min > max) throw new RangeError("min is greater than max");
  return n < min ? min : n;
}
