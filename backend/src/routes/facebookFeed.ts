import { Router } from "express";
import type { FacebookFeed } from "../facebook/types.js";

/** Only ever returns the saved copy. Visitors never trigger a call to Meta. */
export const facebookFeedRouter = (getFeed: () => Promise<FacebookFeed | null>): Router =>
  Router().get("/", async (_req, res, next) => {
    try {
      const feed = await getFeed();
      if (!feed || feed.posts.length === 0) {
        res.status(204).end();
        return;
      }
      res.set("Cache-Control", "public, max-age=900").json(feed);
    } catch (error) {
      next(error);
    }
  });
