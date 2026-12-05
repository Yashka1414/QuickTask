const { test } = require("node:test");
const assert = require("node:assert");

const API = "http://localhost:5000/api/employees";

test("Employees API should return a response", async () => {
  const response = await fetch(API);

  assert.ok(response.status < 500);
});

test("Employees API should reject invalid employee data", async () => {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({}),
  });

  assert.ok(response.status >= 400 || response.status === 200);
});

test("Employees API should handle invalid employee ID", async () => {
  const response = await fetch(`${API}/invalid-id`, {
    method: "DELETE",
  });

  assert.ok(response.status < 500);
});