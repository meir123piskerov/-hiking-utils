import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import app from "../app.js";
let server;
before(() => {
  server = app.listen(3000);
});

after(() => {
  server.close();
});

test("test on check endpoint", async () => {
  assert.deepEqual(
    await fetch("http://localhost:3000/check", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        temperature: 23,
        windSpeed: 45,
      }),
    }).then((data) => data.json()),
    {
      safe: true,
      message: "All conditions are good for hiking!",
    }
  );
});
