import { createHash } from "node:crypto";
import type { GraphClient } from "./graph.js";
import type { Store } from "./store.js";
import type { FacebookFeed, FeedState, SavedToken } from "./types.js";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
/** Tokens last 60 days. Renewing at 30 leaves a month of daily retries if something fails. */
const RENEW_WITHIN = 30 * DAY;
/** Facebook's image links expire, so an old copy is hidden rather than shown with broken pictures. */
const MAX_FEED_AGE = 7 * DAY;

export const hashToken = (token: string): string => createHash("sha256").update(token).digest("hex");

export const needsRenewal = (expiresAt: number | null, now: number): boolean =>
  expiresAt !== null && expiresAt - now < RENEW_WITHIN;

export const isRefreshDue = (state: FeedState | null, source: string, now: number): boolean =>
  !state || state.source !== source || now - state.lastAttemptAt >= DAY;

interface Dependencies {
  initialToken: string;
  graph: GraphClient;
  tokenStore: Store<SavedToken>;
  feedStore: Store<FeedState>;
  sendAlert: (message: string) => Promise<void>;
  now?: () => number;
}

const messageOf = (error: unknown): string => (error instanceof Error ? error.message : String(error));

export const createFacebookService = ({
  initialToken,
  graph,
  tokenStore,
  feedStore,
  sendAlert,
  now = Date.now,
}: Dependencies) => {
  const source = hashToken(initialToken);

  const alert = async (message: string): Promise<void> => {
    console.error("Facebook token:", message);
    await sendAlert(message).catch((error: unknown) => console.error("Alert email failed:", messageOf(error)));
  };

  const loadToken = async (): Promise<string> => {
    const saved = await tokenStore.read();
    return saved?.source === source ? saved.token : initialToken;
  };

  /** Asks Meta for the real expiry date, and renews the token when that date is getting close. */
  const getWorkingToken = async (): Promise<string> => {
    const token = await loadToken();
    const expiresAt = await graph.getTokenExpiry(token);
    if (!needsRenewal(expiresAt, now())) {
      await tokenStore.write({ token, expiresAt, source });
      return token;
    }
    try {
      const renewed = await graph.renewToken(token);
      await tokenStore.write({ token: renewed, expiresAt: await graph.getTokenExpiry(renewed), source });
      return renewed;
    } catch (error) {
      const expiry = expiresAt === null ? "" : ` The current token expires ${new Date(expiresAt).toUTCString()}.`;
      await alert(`Renewal failed: ${messageOf(error)}.${expiry}`);
      return token; // Still valid for now, so today's posts can load.
    }
  };

  const refresh = async (): Promise<void> => {
    const previous = await feedStore.read();
    // Saved first, so a crash or restart can't cause extra calls.
    await feedStore.write({ lastAttemptAt: now(), source, feed: previous?.feed ?? null });

    let token: string;
    try {
      token = await getWorkingToken();
    } catch (error) {
      await alert(messageOf(error));
      return;
    }
    try {
      await feedStore.write({ lastAttemptAt: now(), source, feed: await graph.fetchFeed(token, now()) });
    } catch (error) {
      console.error("Facebook feed refresh failed:", messageOf(error));
    }
  };

  const refreshIfDue = async (): Promise<void> => {
    if (isRefreshDue(await feedStore.read(), source, now())) await refresh();
  };

  const getFeed = async (): Promise<FacebookFeed | null> => {
    const feed = (await feedStore.read())?.feed ?? null;
    return feed && now() - Date.parse(feed.fetchedAt) < MAX_FEED_AGE ? feed : null;
  };

  /** Checks hourly whether a day has passed, so restarts don't disturb the schedule. */
  const start = (): void => {
    const run = () =>
      void refreshIfDue().catch((error: unknown) => console.error("Facebook refresh error:", messageOf(error)));
    run();
    setInterval(run, HOUR).unref();
  };

  return { getFeed, refreshIfDue, start };
};
