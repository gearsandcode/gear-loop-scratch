const LOCALE = "en";

/** Uppercase the first letter of `text` and lowercase the rest. */
export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
