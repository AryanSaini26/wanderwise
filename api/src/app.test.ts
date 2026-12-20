import { once } from "node:events";
import assert from "node:assert/strict";
import { test, before, after } from "node:test";
import { app } from "./app.js";

const server = app.listen(0, "127.0.0.1");
let url = "";
before(async () => {
  if (!server.listening) await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  url = `http://127.0.0.1:${address.port}`;
});
after(async () => {
  await new Promise<void>((resolve, reject) =>
    server.close((error) => error ? reject(error) : resolve()),
  );
});

test("GET /health returns healthy JSON", async () => {
  const response = await fetch(`${url}/health`);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.status, "UP");
  assert.ok(!Number.isNaN(Date.parse(body.timestamp)));
});

test("GET /api/version returns service metadata", async () => {
  const response = await fetch(`${url}/api/version`);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.name, "wanderwise-api");
  assert.equal(body.version, "1.0.0");
  assert.ok(!Number.isNaN(Date.parse(body.lastUpdated)));
});
