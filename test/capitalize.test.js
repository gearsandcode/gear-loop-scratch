import { test } from "node:test";
import assert from "node:assert/strict";
import { capitalize } from "../src/capitalize.js";

test("uppercases only the first letter", () => {
  assert.equal(capitalize("hello World"), "Hello World");
});
