import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it, vi } from "vitest";
import ContactPage from "../pages/ContactPage";

const renderPage = (contactStatus = 200) => {
  const fetchMock = vi.fn(async (_url: string, _options?: RequestInit) => new Response("{}", { status: contactStatus }));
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

it("sends the message and clears the form", async () => {
  const fetchMock = renderPage();
  await fillForm();
  expect(await screen.findByText(/has been sent/)).toBeTruthy();
  const sent = fetchMock.mock.calls.find(([url]) => url.endsWith("/personaldata"));
  expect(JSON.parse(String(sent?.[1]?.body))).toMatchObject({ name: "Ann", message: "Hello", phone: "" });
  expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("");
});

it("keeps the message when sending fails", async () => {
  renderPage(500);
  await fillForm();
  expect(await screen.findByText(/could not be sent/)).toBeTruthy();
  expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("Hello");
});
