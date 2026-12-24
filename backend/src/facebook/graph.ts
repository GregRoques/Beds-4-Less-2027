import { createHmac } from "node:crypto";
import type { FacebookConfig, FacebookFeed, FacebookPost } from "./types.js";

const POSTS_TO_SHOW = 2;

interface GraphPost {
  id: string;
  message?: string;
  full_picture?: string;
  permalink_url: string;
  created_time: string;
  likes?: { summary?: { total_count?: number } };
  comments?: { summary?: { total_count?: number } };
}

interface GraphPage {
  name: string;
  link: string;
  access_token?: string;
  followers_count?: number;
  picture?: { data?: { url?: string } };
}

export interface GraphClient {
  /** Expiry in milliseconds, or null if the token never expires. Throws if it is no longer valid. */
  getTokenExpiry: (token: string) => Promise<number | null>;
  renewToken: (token: string) => Promise<string>;
  fetchFeed: (token: string, now: number) => Promise<FacebookFeed>;
}

export const toPost = (post: GraphPost): FacebookPost => ({
  id: post.id,
  message: post.message ?? "",
  imageUrl: post.full_picture ?? null,
  permalink: post.permalink_url,
  createdAt: post.created_time,
  likes: post.likes?.summary?.total_count ?? 0,
  comments: post.comments?.summary?.total_count ?? 0,
});

export const createGraphClient = (config: FacebookConfig, fetcher: typeof fetch = fetch): GraphClient => {
  // Errors carry Meta's message only. The request URL holds secrets and must not be logged or emailed.
  const get = async <T>(path: string, params: Record<string, string>): Promise<T> => {
    const url = `https://graph.facebook.com/${config.graphVersion}/${path}?${new URLSearchParams(params)}`;
    const response = await fetcher(url, { signal: AbortSignal.timeout(15_000) });
    const body = (await response.json().catch(() => null)) as (T & { error?: { message?: string } }) | null;
    if (!response.ok || !body || body.error) {
      throw new Error(`Meta API (${path}) returned ${response.status}: ${body?.error?.message ?? "no details"}`);
    }
    return body;
  };

  const authorize = (token: string) => ({
    access_token: token,
    appsecret_proof: createHmac("sha256", config.appSecret).update(token).digest("hex"),
  });

  return {
    getTokenExpiry: async (token) => {
      const { data } = await get<{ data: { is_valid: boolean; expires_at?: number; error?: { message?: string } } }>(
        "debug_token",
        { input_token: token, access_token: `${config.appId}|${config.appSecret}` },
      );
      if (!data.is_valid) throw new Error(`Meta access token is not valid: ${data.error?.message ?? "no details"}`);
      return data.expires_at ? data.expires_at * 1000 : null;
    },

    renewToken: async (token) => {
      const { access_token } = await get<{ access_token?: string }>("oauth/access_token", {
        grant_type: "fb_exchange_token",
        client_id: config.appId,
        client_secret: config.appSecret,
        set_token_expires_in_60_days: "true",
        fb_exchange_token: token,
      });
      if (!access_token) throw new Error("Meta did not return a new access token.");
      return access_token;
    },

    fetchFeed: async (token, now) => {
      const page = await get<GraphPage>(config.pageId, {
        fields: "name,link,access_token,followers_count,picture{url}",
        ...authorize(token),
      });
      if (!page.access_token) throw new Error("Meta did not return a Page token. Check the system user's Page access.");
      const { data } = await get<{ data: GraphPost[] }>(`${config.pageId}/posts`, {
        fields:
          "id,message,full_picture,permalink_url,created_time,likes.limit(0).summary(true),comments.limit(0).summary(true)",
        limit: "10",
        ...authorize(page.access_token),
      });
      return {
        page: {
          name: page.name,
          url: page.link,
          pictureUrl: page.picture?.data?.url ?? null,
          followers: page.followers_count ?? null,
        },
        posts: data.filter((post) => post.message || post.full_picture).slice(0, POSTS_TO_SHOW).map(toPost),
        fetchedAt: new Date(now).toISOString(),
      };
    },
  };
};
