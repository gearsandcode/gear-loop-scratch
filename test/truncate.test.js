import { test } from "node:test";
import assert from "node:assert/strict";
import { truncate } from "../src/truncate.js";

test("returns text that already fits", () => {
  assert.equal(truncate("short", 5), "short");
});

test("cuts longer text to exactly max characters", () => {
  assert.equal(truncate("abcdefghij", 5), "abcd…");
});

test("defaults to 60 characters", () => {
  assert.equal(truncate("a".repeat(60)).length, 60);
  assert.equal(truncate("a".repeat(61)), "a".repeat(59) + "…");
});
