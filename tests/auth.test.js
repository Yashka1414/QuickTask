const { test } = require("node:test");
const assert = require("node:assert");

const API = "http://localhost:5000/api/auth";

test("Login API should reject empty credentials", async () => {
  const response = await fetch(`${API}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: "",
      password: "",
    }),
  });

  assert.ok(response.status >= 400);
});

test("Login API should reject invalid credentials", async () => {
  const response = await fetch(`${API}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: "invalid-test@example.com",
      password: "WrongPassword123",
    }),
  });

  assert.ok(response.status >= 400);
});