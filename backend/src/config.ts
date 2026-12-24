import "dotenv/config";
import type { FacebookConfig } from "./facebook/types.js";

const env = process.env;

export const config = {
  port: Number(env.PORT) || 2000,
  isProduction: env.NODE_ENV === "production",
  corsOrigin: env.CORS_ORIGIN || "http://localhost:3000",
  gmailUser: env.GMAIL_USER,
  gmailPassword: env.GMAIL_APP_PASSWORD,
  contactEmail: env.EMAIL_TO,
  alertEmail: env.ALERT_EMAIL || "greg@gregroques.com",
};

/** Null until every Meta credential is set, which keeps the feed switched off. */
export const readFacebookConfig = (source: NodeJS.ProcessEnv = env): FacebookConfig | null => {
  const { META_APP_ID, META_APP_SECRET, META_PAGE_ID, META_ACCESS_TOKEN, META_GRAPH_VERSION } = source;
  if (!META_APP_ID || !META_APP_SECRET || !META_PAGE_ID || !META_ACCESS_TOKEN) return null;
  return {
    appId: META_APP_ID,
    appSecret: META_APP_SECRET,
    pageId: META_PAGE_ID,
    initialToken: META_ACCESS_TOKEN,
    graphVersion: META_GRAPH_VERSION || "v27.0",
  };
};
