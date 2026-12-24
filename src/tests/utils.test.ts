import { describe, expect, it } from "vitest";
import { ALL_ROUTES, findRouteMeta, NOT_FOUND } from "../config/routes";
import { formatPhone } from "../utils/formatPhone";
import { pickRandom } from "../utils/pickRandom";
import { getStoreStatus } from "../utils/storeHours";

describe("getStoreStatus", () => {
  it.each([
    ["Thu 9:59am", "2026-12-24T15:59:00Z", true, false],
    ["Thu 10:00am", "2026-12-24T16:00:00Z", true, true],
    ["Thu 6:00pm", "2026-12-25T00:00:00Z", true, false],
    ["Sun noon", "2026-12-27T18:00:00Z", false, false],
    ["summer Tue 10:00am", "2026-07-07T15:00:00Z", true, true],
  ])("%s", (_label, time, isOpenDay, isOpenNow) => {
    expect(getStoreStatus(new Date(time))).toEqual({ isOpenDay, isOpenNow });
  });
});

it("formats complete phone numbers only", () => {
  expect(formatPhone("5043054430")).toBe("(504) 305-4430");
  expect(formatPhone("504-30a")).toBe("504-30");
});

it("picks across the whole list", () => {
  expect(pickRandom(["a", "b"], 0)).toBe("a");
  expect(pickRandom(["a", "b"], 0.999)).toBe("b");
});

it("finds page metadata, ignoring a trailing slash", () => {
  expect(findRouteMeta("/about/").path).toBe("/about");
  expect(findRouteMeta("/nope")).toBe(NOT_FOUND);
  expect(new Set(ALL_ROUTES.map((route) => route.title)).size).toBe(ALL_ROUTES.length);
});
