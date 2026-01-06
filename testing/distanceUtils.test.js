import kmToMeters from "../funcions/distanceUtils.js";
import test from "node:test";
import assert from "node:assert/strict";

test("numbers: sub function test", () => {
  assert.equal(kmToMeters(1), 1000);
});

test("cant be negative", () => {
  assert.throws(() => {
    kmToMeters(-1);
  });
});

test("cant be string", () => {
  assert.throws(() => {
    kmToMeters("1");
  });
});
