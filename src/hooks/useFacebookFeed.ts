import { useEffect, useState } from "react";
import { fetchFacebookFeed, type FacebookFeed } from "../utils/api";

/** Stays null on any failure, so the widget simply doesn't appear. */
export const useFacebookFeed = (): FacebookFeed | null => {
  const [feed, setFeed] = useState<FacebookFeed | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetchFacebookFeed(controller.signal)
      .then(setFeed)
      .catch(() => undefined);
    return () => controller.abort();
  }, []);
  return feed;
};
