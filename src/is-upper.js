export function isUpper(text) {
  return /\p{L}/u.test(text) && text === text.toUpperCase();
}
