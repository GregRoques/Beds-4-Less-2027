/** Empty in production: Apache serves the site and the API from one domain. */
const API_BASE: string = import.meta.env.VITE_API_URL ?? "";

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface FacebookPost {
  id: string;
  message: string;
  imageUrl: string | null;
  permalink: string;
  createdAt: string;
  likes: number;
  comments: number;
}

export interface FacebookFeed {
  page: { name: string; url: string; pictureUrl: string | null; followers: number | null };
  posts: FacebookPost[];
  fetchedAt: string;
}

export const sendContactMessage = async (message: ContactMessage): Promise<void> => {
  const response = await fetch(`${API_BASE}/personaldata`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...message, subject: "New Email for Beds 4 Less" }),
  });
  if (!response.ok) throw new Error(`Contact request failed with status ${response.status}`);
};

/** Resolves to null whenever there is nothing to show. */
export const fetchFacebookFeed = async (signal: AbortSignal): Promise<FacebookFeed | null> => {
  const response = await fetch(`${API_BASE}/facebook-feed`, { signal });
  if (response.status !== 200) return null;
  const feed = (await response.json()) as FacebookFeed;
  return feed.posts.length > 0 ? feed : null;
};
