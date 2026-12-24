import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";
import { createApp } from "./app.js";

const server = createApp().listen(0);
const url = (path: string): string => `http://localhost:${(server.address() as AddressInfo).port}${path}`;

before(() => server.listening || new Promise((resolve) => server.once("listening", resolve)));
after(() => server.close());

test("reports that it is running", async () => {
  assert.deepEqual(await (await fetch(url("/health"))).json(), { status: "ok" });
});

test("rejects an incomplete contact message", async () => {
  const response = await fetch(url("/personaldata"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "", email: "bad", phone: "", message: "", subject: "" }),
  });
  assert.equal(response.status, 400);
});
