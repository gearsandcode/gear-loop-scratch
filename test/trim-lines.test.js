import { test } from "node:test";
import assert from "node:assert/strict";
import { trimLines } from "../src/trim-lines.js";

test("removes trailing spaces from every line", () => {
  assert.equal(trimLines("a  \nb \nc"), "a\nb\nc");
});

test("preserves empty lines and a trailing newline", () => {
  assert.equal(trimLines("a \n\n  \n"), "a\n\n\n");
});

test("leaves leading and inner spaces unchanged", () => {
  assert.equal(trimLines("  a b  "), "  a b");
});

test("returns an empty string unchanged", () => {
  assert.equal(trimLines(""), "");
});

test("keeps spaces before characters other than a newline", () => {
  assert.equal(trimLines("a \rb"), "a \rb");
  assert.equal(trimLines("a\t \r\n b"), "a\t \r\n b");
  assert.equal(trimLines("a  \u2028b"), "a  \u2028b");
});
