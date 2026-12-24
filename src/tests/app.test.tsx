import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it } from "vitest";
import { App } from "../App";

afterEach(cleanup);

it("sends an unknown address to the homepage", async () => {
  render(<MemoryRouter initialEntries={["/nope"]}><App /></MemoryRouter>);
  expect(await screen.findByRole("heading", { level: 1, name: /Name Brand Mattresses/ })).toBeTruthy();
});
