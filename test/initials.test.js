import { test } from "node:test";
import assert from "node:assert/strict";
import { initials } from "../src/initials.js";

test("uses the first and last word", () => {
  assert.equal(initials("ada king lovelace"), "AL");
});

test("returns one letter for one word", () => {
  assert.equal(initials("ada"), "A");
});
