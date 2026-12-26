import { test } from "node:test";
import assert from "node:assert/strict";
import { countLines } from "../src/count-lines.js";

test("counts lines", () => {
  assert.equal(countLines(""), 1);
  assert.equal(countLines("a\nb\n"), 3);
});
