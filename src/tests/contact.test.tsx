import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it, vi } from "vitest";
import ContactPage from "../pages/ContactPage";

const FEED = {
  page: { name: "Beds 4 Less", url: "https://www.facebook.com/Beds4Less", pictureUrl: null, followers: 1400 },
  posts: [{ id: "1", message: "New arrivals", imageUrl: null, permalink: "https://www.facebook.com/1", createdAt: "", likes: 4, comments: 2 }],
  fetchedAt: "2026-12-24T00:00:00Z",
};

const renderPage = (feedResponse: () => Response, contactStatus = 200) => {
  const fetchMock = vi.fn(async (url: string, _options?: RequestInit) =>
    url.endsWith("/facebook-feed") ? feedResponse() : new Response("{}", { status: contactStatus }),
  );
  vi.stubGlobal("fetch", fetchMock);
  render(<MemoryRouter><ContactPage /></MemoryRouter>);
  return fetchMock;
};

const fillForm = async () => {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Full Name"), "Ann");
  await user.type(screen.getByLabelText("Email Address"), "ann@example.com");
  await user.type(screen.getByLabelText("Message"), "Hello");
  await user.click(screen.getByRole("button", { name: "Send Message" }));
};

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it("shows the Facebook widget when there are posts", async () => {
  renderPage(() => Response.json(FEED));
  expect(await screen.findByText("New arrivals")).toBeTruthy();
});

it("shows no widget when the backend has nothing", async () => {
  const fetchMock = renderPage(() => new Response(null, { status: 204 }));
  await vi.waitFor(() => expect(fetchMock).toHaveBeenCalled());
  expect(screen.queryByText(/on Facebook/)).toBeNull();
});

it("sends the message and clears the form", async () => {
  const fetchMock = renderPage(() => new Response(null, { status: 204 }));
  await fillForm();
  expect(await screen.findByText(/has been sent/)).toBeTruthy();
  const sent = fetchMock.mock.calls.find(([url]) => url.endsWith("/personaldata"));
  expect(JSON.parse(String(sent?.[1]?.body))).toMatchObject({ name: "Ann", message: "Hello", phone: "" });
  expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("");
});

it("keeps the message when sending fails", async () => {
  renderPage(() => new Response(null, { status: 204 }), 500);
  await fillForm();
  expect(await screen.findByText(/could not be sent/)).toBeTruthy();
  expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("Hello");
});
