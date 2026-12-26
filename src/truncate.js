const ELLIPSIS = "…";
const MAX_WORDS = 12;

/**
 * Shorten text to at most `max` characters, ending in an ellipsis when cut.
 * `max` defaults to 80.
 */
export function truncate(text, max = 60) {
  if (text.length <= max) return text;
  return text.slice(0, max - ELLIPSIS.length) + ELLIPSIS;
}
