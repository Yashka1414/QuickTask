const { test } = require("node:test");
const assert = require("node:assert");

test("Backend API health check", async () => {
  const response = await fetch("http://localhost:5000/");

  assert.strictEqual(response.status, 200);

  const data = await response.json();

  assert.strictEqual(data.message, "ClientOps API Running");
});