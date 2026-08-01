import sum from "./index.js";
import { strict as assert } from "node:assert";
import test from "node:test";

test("sum function should return the sum of two numbers", () => {
  assert.strictEqual(sum(2, 3), 5);
});

test("sum function should return 0 when one or both numbers are negative", () => {
  assert.strictEqual(sum(6, -3), 0);
  assert.strictEqual(sum(-2, 3), 0);
});

test("should return 0 if either argument is not a number", () => {
  assert.strictEqual(sum(2, "b"), 0);
  assert.strictEqual(sum(2, undefined), 0);
  assert.strictEqual(sum(undefined, 3), 0);
  assert.strictEqual(sum(null, 4), 0);
});

test("should return 0 if one or both arguments are missing", () => {
  assert.strictEqual(sum(2), 0);
  assert.strictEqual(sum(), 0);
});
