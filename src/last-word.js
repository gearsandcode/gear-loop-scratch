export function lastWord(text) {
  return text.trim().split(/\s+/).at(-1);
}
