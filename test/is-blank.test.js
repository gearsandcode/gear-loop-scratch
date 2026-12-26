import { test } from "node:test";
import assert from "node:assert/strict";
import { isBlank } from "../src/is-blank.js";

test("is true for empty and whitespace-only text", () => {
  assert.equal(isBlank(""), true);
  assert.equal(isBlank(" \t\n"), true);
});

test("is false for other text", () => {
  assert.equal(isBlank(" a "), false);
});
