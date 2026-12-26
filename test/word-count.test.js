import { test } from "node:test";
import assert from "node:assert/strict";
import { wordCount } from "../src/word-count.js";

test("counts words separated by whitespace", () => {
  assert.equal(wordCount("one two  three\tfour\nfive"), 5);
});

test("returns 0 for empty or whitespace-only text", () => {
  assert.equal(wordCount(""), 0);
  assert.equal(wordCount("  \t\n "), 0);
});
