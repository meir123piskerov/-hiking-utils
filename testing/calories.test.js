import caloriesBurned from "../funcions/calories.js";
import test from "node:test";
import assert from "node:assert/strict";
test("numbers: sub function test", () => {
  assert.equal(caloriesBurned(70, 5), 362.6);
});

test("cant be negative", () => {
  assert.throws(() => {
    caloriesBurned(-1, 0);
  });
});

test("cant be string", () => {
  assert.throws(() => {
    caloriesBurned("1", 0);
  });
});
