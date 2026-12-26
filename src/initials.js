const MAX_INITIALS = 3;

/** Return the lowercase initials of the first and last word of `name`. */
export function initials(name) {
  const words = name.trim().split(/\s+/);
  const picked = words.length > 1 ? [words[0], words.at(-1)] : words;
  return picked.map((word) => word[0].toUpperCase()).join("");
}
