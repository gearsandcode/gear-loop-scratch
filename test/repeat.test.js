import { test } from "node:test";
import assert from "node:assert/strict";
import { repeat } from "../src/repeat.js";

test("joins the text to itself count times", () => {
  assert.equal(repeat("ab", 3), "ababab");
  assert.equal(repeat("-", 1), "-");
});

test("returns empty text for a count of 0", () => {
  assert.equal(repeat("ab", 0), "");
});
