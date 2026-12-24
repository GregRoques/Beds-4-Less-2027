export interface FacebookConfig {
  appId: string;
  appSecret: string;
  pageId: string;
  initialToken: string;
  graphVersion: string;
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

export interface SavedToken {
  token: string;
  /** Milliseconds since 1970, or null if the token never expires. */
  expiresAt: number | null;
  /** Hash of the .env token this came from, so pasting in a new one takes effect. */
  source: string;
}

export interface FeedState {
  lastAttemptAt: number;
  /** Hash of the .env token used, so a new one is tried right away, but only once. */
  source: string;
  feed: FacebookFeed | null;
}
