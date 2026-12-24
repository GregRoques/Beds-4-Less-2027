import assert from "node:assert/strict";
import { test } from "node:test";
import { createGraphClient, type GraphClient } from "./graph.js";
import { createFacebookService, hashToken } from "./service.js";
import type { Store } from "./store.js";
import type { FacebookFeed, FeedState, SavedToken } from "./types.js";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2027, 0, 1);

const memoryStore = <T>(initial: T | null = null): Store<T> & { value: T | null } => ({
  value: initial,
  async read() { return this.value; },
  async write(next) { this.value = next; },
});

const feedAt = (time: number): FacebookFeed => ({
  page: { name: "Beds 4 Less", url: "https://facebook.com/Beds4Less", pictureUrl: null, followers: 1 },
  posts: [{ id: "1", message: "Hi", imageUrl: null, permalink: "https://facebook.com/1", createdAt: "", likes: 0, comments: 0 }],
  fetchedAt: new Date(time).toISOString(),
});

const setup = (graph: Partial<GraphClient> = {}, saved: SavedToken | null = null) => {
  const calls = { feed: [] as string[], renew: 0, alerts: [] as string[] };
  const clock = { now: NOW };
  const tokenStore = memoryStore<SavedToken>(saved);
  const feedStore = memoryStore<FeedState>();
  const service = createFacebookService({
    initialToken: "first",
    tokenStore,
    feedStore,
    now: () => clock.now,
    sendAlert: async (message) => { calls.alerts.push(message); },
    graph: {
      getTokenExpiry: async () => clock.now + 60 * DAY,
      renewToken: async () => { calls.renew += 1; return "renewed"; },
      fetchFeed: async (token, now) => { calls.feed.push(token); return feedAt(now); },
      ...graph,
    },
  });
  return { service, calls, clock, tokenStore, feedStore };
};

test("calls Meta once a day however often it is checked", async () => {
  const { service, calls, clock } = setup();
  await service.refreshIfDue();
  await service.refreshIfDue();
  await service.getFeed();
  assert.equal(calls.feed.length, 1);
  clock.now += DAY;
  await service.refreshIfDue();
  assert.equal(calls.feed.length, 2);
});

test("renews a token close to expiry, saves it and uses it", async () => {
  const { service, calls, tokenStore } = setup({
    getTokenExpiry: async (token) => NOW + (token === "renewed" ? 60 : 20) * DAY,
  });
  await service.refreshIfDue();
  assert.equal(tokenStore.value?.token, "renewed");
  assert.deepEqual(calls.feed, ["renewed"]);
  assert.deepEqual(calls.alerts, []);
});

test("emails when renewal fails but keeps using the current token", async () => {
  const { service, calls } = setup({
    getTokenExpiry: async () => NOW + 20 * DAY,
    renewToken: async () => { throw new Error("Session has expired"); },
  });
  await service.refreshIfDue();
  assert.equal(calls.alerts.length, 1);
  assert.match(calls.alerts[0] ?? "", /Session has expired/);
  assert.deepEqual(calls.feed, ["first"]);
});

test("emails when the token is no longer valid", async () => {
  const { service, calls } = setup({ getTokenExpiry: async () => { throw new Error("not valid"); } });
  await service.refreshIfDue();
  await service.refreshIfDue();
  assert.equal(calls.alerts.length, 1, "one email a day, not one per hourly check");
  assert.equal(await service.getFeed(), null);
});

test("a new token in .env replaces the saved one straight away", async () => {
  const { service, calls, feedStore } = setup({}, { token: "old", expiresAt: null, source: hashToken("other") });
  feedStore.value = { lastAttemptAt: NOW, source: hashToken("other"), feed: null };
  await service.refreshIfDue();
  assert.deepEqual(calls.feed, ["first"]);
});

test("keeps the last posts through a failure, then hides them after a week", async () => {
  const { service, clock, feedStore } = setup({ fetchFeed: async () => { throw new Error("down"); } });
  feedStore.value = { lastAttemptAt: NOW - DAY, source: hashToken("first"), feed: feedAt(NOW - DAY) };
  await service.refreshIfDue();
  assert.ok(await service.getFeed());
  clock.now += 7 * DAY;
  assert.equal(await service.getFeed(), null);
});

test("Meta errors never include credentials", async () => {
  const graph = createGraphClient(
    { appId: "app", appSecret: "s3cret", pageId: "page", initialToken: "tok3n", graphVersion: "v27.0" },
    async () => new Response(JSON.stringify({ error: { message: "Bad request" } }), { status: 400 }),
  );
  await assert.rejects(graph.renewToken("tok3n"), (error: Error) => {
    assert.match(error.message, /Bad request/);
    assert.doesNotMatch(error.message, /s3cret|tok3n/);
    return true;
  });
});
