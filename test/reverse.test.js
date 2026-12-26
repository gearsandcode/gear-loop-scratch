import { test } from "node:test";
import assert from "node:assert/strict";
import { reverse } from "../src/reverse.js";

test("reverses a plain word", () => {
  assert.equal(reverse("hello"), "olleh");
});

test("reverses text with spaces and punctuation", () => {
  assert.equal(reverse("Hello, World!"), "!dlroW ,olleH");
});

test("returns an empty string unchanged", () => {
  assert.equal(reverse(""), "");
});
