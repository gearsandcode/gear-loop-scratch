/** Remove trailing space characters from every line of the text. */
export function trimLines(text) {
  return text.replace(/ +(?=\n|$)/g, "");
}
