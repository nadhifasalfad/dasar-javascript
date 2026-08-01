import { test } from "node:test";
import assert from "node:assert";
import { sum } from "./index.js";

test("should return correct sum", () => {
  assert.strictEqual(sum(5, 3), 8);
  assert.strictEqual(sum(-1, 3), 2);
  assert.strictEqual(sum(0, 0), 0);
  assert.strictEqual(sum(-10, 5), -5);
});
